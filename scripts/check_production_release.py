#!/usr/bin/env python3
"""Check runtime syntax and PR change records without credentials or network."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "deploy" / "production"
required = ("index.html", "showcase.html", "workspace.html", "api/workspace.js", "api/nexus.js", "api/nexus2.js", "vercel.json")
for name in required:
    if not (SOURCE / name).is_file():
        sys.exit(f"Missing production entrypoint: {name}")

for path in sorted(SOURCE.rglob("*")):
    if path.is_file() and path.suffix == ".js":
        subprocess.run(["node", "--check", str(path)], check=True)
    elif path.is_file() and path.suffix == ".json":
        json.loads(path.read_text(encoding="utf-8"))

base = os.getenv("PR_BASE", "")
if base:
    if not re.fullmatch(r"[a-fA-F0-9]{40}", base):
        sys.exit("Invalid PR base SHA")
    changed = set(subprocess.check_output(
        ["git", "diff", "--name-only", base, "HEAD"], cwd=ROOT, text=True
    ).splitlines())
    runtime = any(p.startswith(("deploy/production/", "connectors/")) for p in changed)
    if runtime:
        if "CHANGELOG.md" not in changed or "PROJECT_STATUS.md" not in changed:
            sys.exit("Runtime changes require CHANGELOG.md and PROJECT_STATUS.md updates.")
        added = subprocess.check_output(
            ["git", "diff", "--name-only", "--diff-filter=A", base, "HEAD", "--", "docs/releases/"],
            cwd=ROOT, text=True
        ).splitlines()
        if not any(p.endswith(".md") for p in added):
            sys.exit("Runtime changes require a new append-only release note.")
print("Production runtime syntax and applicable PR release-note checks passed.")
