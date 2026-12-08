#!/usr/bin/env python3
"""Verify the recorded production source snapshot; no network or credentials."""
import hashlib
import json
import pathlib
import shutil
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]
SOURCE = ROOT / "deploy" / "production"
MANIFEST = ROOT / "docs" / "releases" / "production-source-manifest.json"
def main():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    expected = {f["path"]: f for f in manifest["files"]}
    found = {p.relative_to(SOURCE).as_posix() for p in SOURCE.rglob("*") if p.is_file()}
    if found != set(expected):
        raise SystemExit(f"Source inventory differs: missing={set(expected)-found}, extra={found-set(expected)}")
    for name, item in expected.items():
        path = SOURCE / name
        b = path.read_bytes()
        assert hashlib.sha1(b).hexdigest() == item["sha1"], name
        assert hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest() == item["git_blob"], name
        if name.endswith(".js"):
            if not shutil.which("node"):
                raise SystemExit("Node.js required for JavaScript syntax checks")
            subprocess.run(["node", "--check", str(path)], check=True)
        elif name.endswith(".json"):
            json.loads(b)
    print(f"Verified {len(expected)} source files and JavaScript/JSON syntax.")
if __name__ == "__main__":
    main()
