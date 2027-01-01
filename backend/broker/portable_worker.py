"""One sandbox per operation. Stage only verified modules and the host transport."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path
import tempfile

from ..system import engine_api, engines, extensions, paths, safe_io
from .engine import EngineProcess
from .lane import Denied


def package(release: engine_api.Manifest) -> Path:
    return paths.deps_root() / "engine-packages" / release.sha256 / "worker.mjs"


def _stage(folder, release):
    folder.mkdir()
    launcher = folder / "start-mcp.mjs"
    if not release.sdk_worker:
        # Original experimental single-file workers already speak MCP.
        raw, _ = safe_io.read_nofollow(package(release), max_bytes=8 << 20)
        if hashlib.sha256(raw).hexdigest() != release.sha256:
            raise Denied("ENGINE_PIN_MISMATCH", engines.RECOVERY)
        launcher.write_bytes(raw)
        return
    files = extensions.payload(release.sha256)
    for name, data in files.items():
        file = folder / name
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_bytes(data)
    launcher.write_bytes((paths.PLUGIN_ROOT / "sdk/runtime/worker.mjs").read_bytes())
    (folder / "contract.json").write_text(json.dumps([op.schema() for op in release.operations]))


def _call(worker, name, inputs):
    result = worker.call_tool(name, inputs, timeout=30)
    data = result.get("structuredContent")
    if result.get("isError") or not isinstance(data, dict) or data.get("success") is not True:
        raise Denied("ENGINE_OPERATION_FAILED", "The engine did not confirm the operation.")
    return data


def run(node, release, folder, op, inputs):
    with tempfile.TemporaryDirectory(prefix="hermretro-worker-") as temp:
        root = Path(temp).resolve()
        _stage(root / "scripts", release)
        scratch = root / "scratch"
        scratch.mkdir()
        with EngineProcess(root, node=node, sandbox=(folder, scratch), env={}) as worker:
            live = worker.request("tools/list", {}, timeout=15)
            if live.get("nextCursor") or engine_api.contract_digest(live.get("tools")) != release.contract:
                raise Denied("ENGINE_PIN_MISMATCH", engines.RECOVERY)
            if op.role != "create":
                reopen = next(o for o in release.operations if o.role == "open")
                _call(worker, reopen.name, {})
            return _call(worker, op.name, inputs)
