"""Check the studio's privileged engine contracts. Worker builds run in their own repositories."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

from check.common import ROOT


def inventory(entries: list[dict]) -> str:
    seen = set()
    for item in entries:
        name = item["path"]
        path = Path(name)
        if path.is_absolute() or ".." in path.parts or path.as_posix() != name or name in seen:
            raise ValueError("Invalid engine inventory path")
        if item["type"] != "file" or len(bytes.fromhex(item["sha256"])) != 32:
            raise ValueError("Invalid engine inventory item")
        seen.add(name)
    return hashlib.sha256(json.dumps(entries, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def check_engine(args) -> str:
    records = ROOT / "backend/system/gb-contract"
    manifest = json.loads((records / "manifest.json").read_text())
    tools = json.loads((records / "tools.json").read_text())["tools"]
    if (ROOT / "engine").exists():
        raise AssertionError("FIX: keep engine sources in their own repositories")
    if inventory(manifest["entries"]) != manifest["aggregate_sha256"]:
        raise AssertionError("FIX: restore the exact reviewed package inventory")
    if not tools or len({tool["name"] for tool in tools}) != len(tools):
        raise AssertionError("FIX: restore unique tool names in the reviewed contract")
    return f"HermRetro Engine {manifest['version']}, {len(tools)} tools, {len(manifest['entries'])} verified inventory entries"
