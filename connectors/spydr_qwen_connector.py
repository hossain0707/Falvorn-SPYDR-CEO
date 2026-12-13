#!/usr/bin/env python3
"""SPYDR Nexus 2 outbound connector. Python 3.10+, standard library only.
Keep the existing Kaggle API bridge running. No inbound port is opened.
Set SPYDR_LOCAL_WORKER_TOKEN in the environment (or enter it at the prompt).
"""
import getpass
import json
import os
import re
import ssl
import sys
import threading
import time
import urllib.error
import urllib.request

CLOUD = 'https://falvorn-spydr-ceo.vercel.app/api/nexus2'
LOCAL = 'http://127.0.0.1:8000/v1'
MODEL = 'cyankiwi/Qwen3.8-27B-AWQ-INT4'
MAX_BYTES = 140_000
POLL_SECONDS = 3
PROGRESS_SECONDS = 2.0
HEARTBEAT_SECONDS = 20

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

class ConnectorError(Exception):
    def __init__(self, status):
        self.status = status
        super().__init__(f'HTTP {status}' if status else 'Connection unavailable')

# Use fixed destinations, verified TLS, no redirects, and no ambient HTTP proxy.
OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect(),
                                    urllib.request.HTTPSHandler(context=ssl.create_default_context()))

def http_json(url, payload=None, token=None, timeout=20):
    headers = {'Accept': 'application/json'}
    if token is not None:
        if url != CLOUD:
            raise ValueError('Worker credential is only for SPYDR.')
        headers['x-spydr-local-worker'] = token
    body = None
    if payload is not None:
        headers['Content-Type'] = 'application/json'
        body = json.dumps(payload, ensure_ascii=False).encode('utf-8')
        if len(body) > MAX_BYTES:
            raise ConnectorError(413)
    req = urllib.request.Request(url, data=body, headers=headers,
                                 method='GET' if body is None else 'POST')
    try:
        with OPENER.open(req, timeout=timeout) as response:
            raw = response.read(MAX_BYTES + 1)
            if len(raw) > MAX_BYTES:
                raise ConnectorError(413)
            if 'json' not in response.headers.get('Content-Type', '').lower():
                raise ConnectorError(502)
            return json.loads(raw)
    except urllib.error.HTTPError as e:
        raise ConnectorError(e.code) from None
    except (urllib.error.URLError, OSError, ValueError, json.JSONDecodeError):
        raise ConnectorError(None) from None


def command(token, action, **fields):
    return http_json(CLOUD, {'action': 'connector', 'command': {'action': action, **fields}}, token)


def make_payload(job):
    q = job['request']
    if job['model'] != MODEL:
        raise ValueError('Unexpected model identifier')
    messages = q['messages']
    if not isinstance(messages, list) or not messages or any(
        not isinstance(m, dict) or m.get('role') not in ('system', 'user', 'assistant')
        or not isinstance(m.get('content'), str) for m in messages
    ):
        raise ValueError('Invalid messages')
    # Explicit dialogue-only thinking policy; other engines retain previous defaults.
    max_tokens = max(1, min(6144, int(q.get('max_tokens', 2048))))
    body = {'model': MODEL, 'messages': messages, 'temperature': 0.2,
            'max_tokens': max_tokens, 'stream': False}
    if q.get('json'):
        body['response_format'] = {'type': 'json_object'}
    if isinstance(q.get('thinking'), bool):
        body['chat_template_kwargs'] = {'enable_thinking': q['thinking']}
    if q.get('stream_reply') is True and q.get('json') is True:
        body['stream'] = True
        body['stream_options'] = {'include_usage': True}
    return body


def compact_result(result):
    # Never forward private reasoning, raw provider metadata or server internals.
    choice = result['choices'][0]
    message = choice.get('message') or {}
    usage = result.get('usage') or {}
    out = {'choices': [{'finish_reason': choice.get('finish_reason'),
                         'message': {'content': message.get('content')}}],
           'usage': {k: usage[k] for k in ('prompt_tokens', 'completion_tokens')
                     if type(usage.get(k)) is int and usage[k] >= 0}}
    reasoning = (usage.get('completion_tokens_details') or {}).get('reasoning_tokens')
    if type(reasoning) is int and reasoning >= 0:
        out['usage']['completion_tokens_details'] = {'reasoning_tokens': reasoning}
    return out


def partial_reply(raw):
    """Decode only a leading JSON reply string. No raw JSON or reasoning fields."""
    m = re.match(r'^\s*\{\s*"reply"\s*:\s*"', raw)
    if not m:
        return ''
    tail = raw[m.end():]
    # Keep complete JSON escapes only; incomplete escape is withheld until next chunk.
    token = re.match(r'(?:[^"\\\x00-\x1f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*', tail).group(0)
    try:
        value = json.loads('"' + token + '"')
        # A split surrogate pair must not be sent as invalid UTF-8.
        value = value.encode('utf-16', 'surrogatepass').decode('utf-16')
    except (ValueError, UnicodeError):
        return ''
    if re.search(r'</?think(?:\s|>)', value, re.I):
        return ''
    return value[:4400]


def stream_local(body, timeout, on_reply, lost):
    """Read real SSE deltas from a compatible bridge, or a buffered JSON response."""
    req = urllib.request.Request(LOCAL + '/chat/completions',
                                 data=json.dumps(body).encode('utf-8'),
                                 headers={'Content-Type': 'application/json',
                                          'Accept': 'text/event-stream, application/json'})
    try:
        with OPENER.open(req, timeout=timeout) as response:
            typ = response.headers.get('Content-Type', '').lower()
            if 'application/json' in typ:
                raw = response.read(MAX_BYTES + 1)
                if len(raw) > MAX_BYTES:
                    raise ConnectorError(413)
                return compact_result(json.loads(raw)), 'buffered'
            if 'text/event-stream' not in typ:
                raise ConnectorError(502)
            content, finish, usage = '', None, {}
            sent, last_send, size = '', 0.0, 0
            # Only content deltas are collected. Ignore reasoning / reasoning_content.
            while not lost.is_set():
                line = response.readline(MAX_BYTES + 1)
                if not line:
                    break
                size += len(line)
                if size > 2_000_000 or len(line) > MAX_BYTES:
                    raise ConnectorError(413)
                if not line.startswith(b'data:'):
                    continue
                payload = line[5:].strip()
                if payload == b'[DONE]':
                    break
                item = json.loads(payload)
                if item.get('error'):
                    raise ConnectorError(502)
                if isinstance(item.get('usage'), dict):
                    usage = item['usage']
                for choice in item.get('choices') or []:
                    if choice.get('index', 0) != 0:
                        continue
                    delta = choice.get('delta') or {}
                    piece = delta.get('content')
                    if isinstance(piece, str):
                        content += piece
                    if choice.get('finish_reason') is not None:
                        finish = choice['finish_reason']
                if len(content.encode('utf-8')) > MAX_BYTES:
                    raise ConnectorError(413)
                text = partial_reply(content)
                now = time.monotonic()
                if text and text.startswith(sent) and text != sent and (not sent or now-last_send >= PROGRESS_SECONDS):
                    if on_reply(text):
                        sent, last_send = text, now
            if lost.is_set() or finish is None:
                raise ConnectorError(None)
            return compact_result({'choices': [{'finish_reason': finish, 'message': {'content': content}}], 'usage': usage}), 'sse'
    except urllib.error.HTTPError as exc:
        raise ConnectorError(exc.code) from None
    except (urllib.error.URLError, OSError, ValueError, UnicodeError):
        raise ConnectorError(None) from None


def infer_local(body, timeout, on_reply, lost):
    """Compatibility retry only for explicit HTTP request rejection, not a broken midstream."""
    started = time.monotonic()
    thinking = 'chat_template_kwargs' in body
    transport = 'buffered'
    try:
        if body.get('stream'):
            result, transport = stream_local(body, timeout, on_reply, lost)
        else:
            result = compact_result(http_json(LOCAL + '/chat/completions', body, timeout=timeout))
    except ConnectorError as exc:
        if exc.status not in (400, 415, 422, 501) or lost.is_set():
            raise
        body = {k: v for k, v in body.items() if k not in ('stream_options',)}
        body['stream'] = False
        remaining = max(1, timeout - (time.monotonic()-started))
        try:
            result = compact_result(http_json(LOCAL + '/chat/completions', body, timeout=remaining))
        except ConnectorError as second:
            if not thinking or second.status not in (400, 415, 422, 501) or lost.is_set():
                raise
            body.pop('chat_template_kwargs', None)
            thinking = False
            result = compact_result(http_json(LOCAL + '/chat/completions', body, timeout=max(1, timeout-(time.monotonic()-started))))
    result['metrics'] = {'providerMs': int((time.monotonic()-started)*1000),
                         'transport': transport, 'thinkingOptionAccepted': thinking}
    return result


def run_job(token, job):
    keys = {'mission': job['mission'], 'job': job['id'], 'lease': job['lease']}
    done, lost = threading.Event(), threading.Event()
    wire_lock = threading.Lock()
    def send(action, **fields):
        with wire_lock:
            return command(token, action, **keys, **fields)
    def progress(reply):
        try:
            send('progress', reply=reply)
            return True
        except ConnectorError as exc:
            if exc.status in (401, 403, 404, 409):
                lost.set()
            return False
    deadline = float(job['deadline']) / 1000.0
    def heartbeat():
        while not done.wait(HEARTBEAT_SECONDS):
            try:
                send('heartbeat')
            except ConnectorError as exc:
                if exc.status in (401, 403, 404, 409):
                    lost.set()
                    return
                print('Heartbeat temporarily unavailable; will retry.', flush=True)
    thread = threading.Thread(target=heartbeat, daemon=True)
    thread.start()
    started = time.monotonic()
    result = None
    failed = False
    failure_reason = 'local_inference_failed'
    try:
        timeout = max(1, min(1800, deadline - time.time() - 5))
        if timeout <= 1:
            raise ConnectorError(408)
        body = make_payload(job)
        result = infer_local(body, timeout, progress, lost)
    except (ConnectorError, KeyError, IndexError, TypeError, ValueError) as exc:
        failed = True
        if isinstance(exc, ConnectorError):
            failure_reason = f'local_http_{exc.status}' if exc.status else 'local_timeout_or_connection'
    # Retain heartbeat while retrying submission; do not claim another job until resolved.
    try:
        for attempt in range(5):
            if lost.is_set() or time.time() >= deadline:
                print('Job lease ended; result will not overwrite newer work.', flush=True)
                return
            try:
                if failed:
                    send('fail', reason=failure_reason)
                    print('Local inference failed; SPYDR may use Groq fallback.', flush=True)
                else:
                    ack = send('result', result=result)
                    if ack.get('fallbackPending'):
                        print('Local result rejected; Groq fallback pending.', flush=True)
                    else:
                        print(f'Job result accepted ({time.monotonic()-started:.1f}s).', flush=True)
                return
            except ConnectorError as exc:
                if exc.status in (401, 403, 404, 409):
                    print('Job no longer accepted; not resubmitting.', flush=True)
                    return
                if attempt < 4:
                    time.sleep(min(10, 2 ** attempt))
        print('Result submission unavailable; server lease recovery will handle the job.', flush=True)
    finally:
        done.set()
        thread.join(timeout=1)


def main():
    token = os.environ.get('SPYDR_LOCAL_WORKER_TOKEN') or getpass.getpass('SPYDR worker token (hidden): ')
    if len(token) < 32 or '\n' in token or '\r' in token:
        raise SystemExit('Use a dedicated random worker token of at least 32 characters.')
    try:
        models = http_json(LOCAL + '/models', timeout=15).get('data', [])
        current = next((m for m in models if m.get('id') == MODEL), None)
    except (ConnectorError, AttributeError):
        current = None
    if not current:
        raise SystemExit('Expected model not reachable. Start the existing Kaggle bridge first.')
    print(f'SPYDR Qwen connector v2 ready. Context: {current.get("max_model_len", "unknown")} tokens.', flush=True)
    print('Keep both terminals running. One inference job at a time. Ctrl+C stops connector.', flush=True)
    failures = 0
    try:
        while True:
            try:
                response = command(token, 'claim')
                failures = 0
                job = response.get('job')
                if job:
                    print('Claimed SPYDR inference job.', flush=True)
                    run_job(token, job)
                else:
                    time.sleep(POLL_SECONDS)
            except ConnectorError as exc:
                if exc.status in (401, 403):
                    raise SystemExit('Connector authentication rejected. Verify Vercel worker token and local-pull mode.')
                failures += 1
                print('SPYDR temporarily unavailable; retrying.', flush=True)
                time.sleep(min(30, 2 ** min(failures, 5)))
    except KeyboardInterrupt:
        print('\nConnector stopped. Pending leases recover on the server.', flush=True)


if __name__ == '__main__':
    main()
