"""Experimental single-file engines. The host owns the card, descriptor, lifecycle and output receipts."""

from __future__ import annotations

import hashlib
import os
from pathlib import Path
import stat
import tempfile
import time
import uuid

from ..system import engine_api, engines, paths, safe_io
from .engine import EngineProcess
from .lane import Denied


def package(release: engine_api.Manifest) -> Path:
    return paths.deps_root() / "engine-packages" / release.sha256 / "worker.mjs"


def _check_data(folder: Path):
    if folder.resolve(strict=True) != folder or not folder.is_dir():
        raise ValueError("Invalid project folder")

    def fail(error):
        raise error

    for parent, dirs, files in os.walk(folder, onerror=fail):
        for name in dirs + files:
            info = (Path(parent) / name).lstat()
            if not (stat.S_ISDIR(info.st_mode) or (stat.S_ISREG(info.st_mode) and info.st_nlink == 1)):
                raise ValueError("Invalid project data")


def _run(node, release, folder, op, inputs):
    raw, _ = safe_io.read_nofollow(package(release), max_bytes=8 << 20)
    if hashlib.sha256(raw).hexdigest() != release.sha256:
        raise Denied("ENGINE_PIN_MISMATCH", engines.RECOVERY)
    _check_data(folder)
    # Stage exactly the bytes checked above. Never load dependencies or a launcher from the project.
    with tempfile.TemporaryDirectory(prefix="hermretro-worker-") as temp:
        root = Path(temp).resolve()
        (root / "scripts").mkdir()
        (root / "scripts/start-mcp.mjs").write_bytes(raw)
        scratch = root / "scratch"
        scratch.mkdir()
        with EngineProcess(root, node=node, sandbox=(folder, scratch), env={}) as worker:
            live = worker.request("tools/list", {}, timeout=15)
            if live.get("nextCursor") or engine_api.contract_digest(live.get("tools")) != release.contract:
                raise Denied("ENGINE_PIN_MISMATCH", engines.RECOVERY)
            if op.role != "create":
                reopen = next(o for o in release.operations if o.role == "open")
                _call(worker, reopen.name, {})
            result = _call(worker, op.name, inputs)
    _check_data(folder)
    return result


def _call(worker, name, inputs):
    result = worker.call_tool(name, inputs, timeout=30)
    data = result.get("structuredContent")
    if result.get("isError") or not isinstance(data, dict) or data.get("success") is not True:
        raise Denied("ENGINE_OPERATION_FAILED", "The engine did not confirm the operation.")
    return data


def _playable(registry, root, release):
    from ..game import platforms

    build = (registry.entry_for(str(root)) or {}).get("lastBuild", {})
    if build.get("ok") and build.get("engineRelease") == release.pin():
        for record in build.get("artifacts", []):
            if platforms.portable_artifact(root, release, Path(record["path"]).name) == record:
                return
    raise Denied("BUILD_REQUIRED", "Build this game before playing.")


def _execute(broker, lane, access, root, arguments):
    from ..game import game_card, platforms

    release = access.release
    op = release.operation(arguments)
    if op.role in ("play", "step"):
        _playable(broker.games, root, release)
    folder = root / "data"
    inputs = arguments.get("inputs", {})
    if op.role == "create":
        with tempfile.TemporaryDirectory(dir=root.parent, prefix=".new-game-") as temp:
            stage = Path(temp) / "project"
            (stage / "data").mkdir(parents=True)
            data = _run(broker.node, release, stage / "data", op, inputs)
            title = data.get("title")
            if not isinstance(title, str) or not title.strip():
                raise ValueError("Missing project title")
            safe_io.atomic_write_json(stage / release.descriptor, {"name": title[:200]})
            game_card.scaffold(stage, title)
            game_card.set_fields(stage, {"kind": release.project, "engineRelease": release.pin()})
            stage.rename(root)
        claim = (*lane.owner, tuple(lane.sessions_seen), release.project)
        entry = broker.games.upsert(str(root), claim=claim)
        if not entry or entry.get("engineRelease") != release.pin():
            raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    else:
        data = _run(broker.node, release, folder, op, inputs)
    if op.role == "build":
        output = platforms.portable_artifact(root, release, data.get("output"))
        build = {"ok": True, "t": time.time(), "engineRelease": release.pin(), "artifacts": [output]}
        broker.games.upsert(str(root), build=build)
        data["artifacts"] = [output]
    elif op.role == "edit":
        broker.games.upsert(str(root), build={"ok": False, "t": time.time()})
    return {"structuredContent": data}


def dispatch(broker, lane, arguments, origin):
    from .. import install, library

    profile, chat = lane.owner
    access = library.engine_access(broker.games, profile, [chat, *lane.sessions_seen])
    release = access.release
    if (
        not origin.get("studio")
        or origin.get("delegated")
        or not release
        or release.adapter != engine_api.PORTABLE
        or not access.visible("chromatic_engine_call")
        or not access.permits("engine_call", arguments)
        or lane.release not in (None, release)
        or lane.engine is not None
        or engine_api.resolve(release.pin()) != release
    ):
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    root = access.root or paths.games_dir(create=True).resolve() / ("Game-" + uuid.uuid4().hex)
    descriptor = root / release.descriptor
    if lane.selected_root and lane.selected_root != str(root):
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    if access.root and (not descriptor.is_file() or not install.install_build.allowed(root)):
        raise Denied("PROJECT_PATH", engines.REFUSAL)
    broker.holds.refuse_held(lane, str(root))
    lane.release = release
    broker.lanes.apply_selection(lane, {"projectRoot": str(root), "projectPath": str(descriptor)})
    with broker.lanes.lock:
        broker.lanes.acquire_writer(lane)
        lane.inflight_writes += 1
    try:
        result = _execute(broker, lane, access, root, arguments)
        return {
            "ok": True,
            "dispatched": True,
            "engine": access.engine,
            "engineRelease": release.pin(),
            "result": result,
            "lane": broker.lanes.lane_info(lane),
        }
    except library.BindingError as error:
        raise Denied(error.code, error.message) from error
    except (OSError, ValueError) as error:
        raise Denied("ENGINE_UNAVAILABLE", "Check the installed engine, sandbox and game data.") from error
    finally:
        with broker.lanes.lock:
            lane.inflight_writes -= 1
            lane.last_write = time.monotonic()
        if not access.root and not broker.games.entry_for(str(root)):
            broker.lanes.forget_selection(lane)
