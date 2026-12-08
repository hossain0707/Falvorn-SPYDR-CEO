#!/usr/bin/env python3
"""SPYDR Nexus 2 outbound connector. Python 3.10+, standard library only.
Keep the existing Kaggle API bridge running. No inbound port is opened.
Set SPYDR_LOCAL_WORKER_TOKEN in the environment (or enter it at the prompt).
"""
import getpass
import json
import os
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
POLL_SECONDS = 5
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
    # The cloud job controls the generation budget. Leave model reasoning intact.
    max_tokens = max(1, min(6144, int(q.get('max_tokens', 2048))))
    body = {'model': MODEL, 'messages': messages, 'temperature': 0.2,
            'max_tokens': max_tokens, 'stream': False}
    if q.get('json'):
        body['response_format'] = {'type': 'json_object'}
    return body


def compact_result(result):
    # Never forward private reasoning, raw provider metadata or server internals.
    choice = result['choices'][0]
    message = choice.get('message') or {}
    usage = result.get('usage') or {}
    return {'choices': [{'finish_reason': choice.get('finish_reason'),
                         'message': {'content': message.get('content')}}],
            'usage': {k: usage[k] for k in ('prompt_tokens', 'completion_tokens')
                      if isinstance(usage.get(k), int) and usage[k] >= 0}}


def run_job(token, job):
    keys = {'mission': job['mission'], 'job': job['id'], 'lease': job['lease']}
    done, lost = threading.Event(), threading.Event()
    deadline = float(job['deadline']) / 1000.0
    def heartbeat():
        while not done.wait(HEARTBEAT_SECONDS):
            try:
                command(token, 'heartbeat', **keys)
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
    try:
        timeout = max(1, min(1800, deadline - time.time() - 5))
        if timeout <= 1:
            raise ConnectorError(408)
        body = make_payload(job)
        result = compact_result(http_json(LOCAL + '/chat/completions', body, timeout=timeout))
    except (ConnectorError, KeyError, IndexError, TypeError, ValueError):
        failed = True
    # Retain heartbeat while retrying submission; do not claim another job until resolved.
    try:
        for attempt in range(5):
            if lost.is_set() or time.time() >= deadline:
                print('Job lease ended; result will not overwrite newer work.', flush=True)
                return
            try:
                if failed:
                    command(token, 'fail', **keys)
                    print('Local inference failed; SPYDR may use Groq fallback.', flush=True)
                else:
                    ack = command(token, 'result', **keys, result=result)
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
    print(f'SPYDR Qwen connector ready. Context: {current.get("max_model_len", "unknown")} tokens.', flush=True)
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
