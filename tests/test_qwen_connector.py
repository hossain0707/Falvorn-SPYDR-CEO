"""Offline connector contract tests. No live API calls."""
import importlib.util
import pathlib
import unittest

path = pathlib.Path(__file__).resolve().parents[1] / "connectors" / "spydr_qwen_connector.py"
spec = importlib.util.spec_from_file_location("spydr_qwen_connector", path)
connector = importlib.util.module_from_spec(spec)
spec.loader.exec_module(connector)

class ConnectorTests(unittest.TestCase):
    def job(self, **kwargs):
        return {"model": connector.MODEL, "request": {"messages": [{"role": "user", "content": "fixture"}], "json": True, "max_tokens": 9000, **kwargs}}

    def test_model_and_json(self):
        p = connector.make_payload(self.job())
        self.assertEqual(p["model"], connector.MODEL)
        self.assertEqual(p["response_format"], {"type": "json_object"})
        self.assertEqual(p["max_tokens"], 6144)
        self.assertFalse(p["stream"])

    def test_adaptive_thinking_and_stream_payload(self):
        p = connector.make_payload(self.job(thinking=False, stream_reply=True))
        self.assertEqual(p['chat_template_kwargs'], {'enable_thinking': False})
        self.assertTrue(p['stream'])
        self.assertEqual(p['stream_options'], {'include_usage': True})
        self.assertEqual(connector.make_payload(self.job(thinking=True))['chat_template_kwargs'], {'enable_thinking': True})
        self.assertNotIn('chat_template_kwargs', connector.make_payload(self.job()))

    def test_safe_partial_reply(self):
        self.assertEqual(connector.partial_reply('{"reply":"Hello'), 'Hello')
        self.assertEqual(connector.partial_reply('{"reply":"Hi\\nworld","brief":null}'), 'Hi\nworld')
        self.assertEqual(connector.partial_reply('{"reply":"Hi\\u12'), 'Hi')
        self.assertEqual(connector.partial_reply('<think>private</think>{"reply":"Hi"}'), '')
        self.assertEqual(connector.partial_reply('{"reasoning":"private","reply":"Hi"}'), '')
        self.assertEqual(connector.partial_reply('{"reply":"<think>private"}'), '')
        self.assertEqual(connector.partial_reply('{"reply":"Hi\\uD83D'), '')

    def test_real_sse_ignores_reasoning_and_reports_usage(self):
        import io
        from unittest.mock import patch
        import threading
        class Response(io.BytesIO):
            headers = {'Content-Type': 'text/event-stream'}
        lines = [
            {'choices':[{'delta':{'reasoning_content':'private'},'finish_reason':None}]},
            {'choices':[{'delta':{'content':'{"reply":"Hello'},'finish_reason':None}]},
            {'choices':[{'delta':{'content':' world","brief":null}'},'finish_reason':'stop'}]},
            {'choices':[], 'usage':{'prompt_tokens':4,'completion_tokens':9,'completion_tokens_details':{'reasoning_tokens':2}}}
        ]
        import json
        data = b''.join(b'data: '+json.dumps(x).encode()+b'\n\n' for x in lines)+b'data: [DONE]\n\n'
        seen = []
        with patch.object(connector.OPENER,'open',return_value=Response(data)):
            r, transport=connector.stream_local(connector.make_payload(self.job(stream_reply=True)),10,lambda x: seen.append(x) or True,threading.Event())
        self.assertEqual(transport,'sse')
        self.assertEqual(seen,['Hello'])
        self.assertEqual(json.loads(r['choices'][0]['message']['content'])['reply'],'Hello world')
        self.assertEqual(r['usage']['completion_tokens_details']['reasoning_tokens'],2)
        self.assertNotIn('private',str(r)+str(seen))

    def test_invalid_model(self):
        with self.assertRaises(ValueError):
            connector.make_payload({**self.job(), "model": "other"})

    def test_invalid_role(self):
        with self.assertRaises(ValueError):
            connector.make_payload(self.job(messages=[{"role": "tool", "content": "bad"}]))

    def test_compact_result(self):
        r = connector.compact_result({"choices": [{"finish_reason": "stop", "message": {"content": "ok", "reasoning": "private"}}], "usage": {"prompt_tokens": 4, "completion_tokens": 5, "other": 9}, "metadata": "private"})
        self.assertEqual(r, {"choices": [{"finish_reason": "stop", "message": {"content": "ok"}}], "usage": {"prompt_tokens": 4, "completion_tokens": 5}})

    def test_worker_token_not_forwarded(self):
        with self.assertRaises(ValueError):
            connector.http_json(connector.LOCAL + "/models", token="fixture-only")

    def test_redirect_denied(self):
        self.assertIsNone(connector.NoRedirect().redirect_request(None, None, 302, "", {}, "https://example.com"))

if __name__ == "__main__":
    unittest.main()
