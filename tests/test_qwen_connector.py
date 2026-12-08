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
