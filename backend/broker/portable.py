"""Portable project operations. The host owns the card, descriptor, lifecycle and output receipts."""

from __future__ import annotations

import os
from pathlib import Path
import stat
import tempfile
import time
import uuid

from ..system import engine_api, engines, paths, safe_io
from . import portable_worker
from .lane import Denied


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
    _check_data(folder)
    result = portable_worker.run(node, release, folder, op, inputs)
    _check_data(folder)
    return result


def _playable(registry, root, release):
    from ..game import portable_build

    build = (registry.entry_for(str(root)) or {}).get("lastBuild")
    if isinstance(build, dict) and build.get("ok") is True and build.get("engineRelease") == release.pin():
        # A secondary output must never authorize a changed primary game.
        records = build.get("artifacts")
        try:
            names = [Path(record["path"]).name for record in records]
            if portable_build.outputs(root, release, {"outputs": names}) == records:
                return
        except (KeyError, TypeError, OSError, ValueError):
            pass
    raise Denied("BUILD_REQUIRED", "Build this game before playing.")


def _execute(broker, lane, access, root, arguments):
    from ..game import game_card, portable_build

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
        # The worker may change files and then fail. An edit needs a new build, it hasn't failed one.
        if op.role == "edit":
            broker.games.forget_builds(str(root))
        elif op.role == "build":
            broker.games.upsert(str(root), build={"ok": False, "t": time.time(), "engineRelease": release.pin()})
        data = _run(broker.node, release, folder, op, inputs)
    if op.role == "build":
        outputs = portable_build.outputs(root, release, data)
        build = {"ok": True, "t": time.time(), "engineRelease": release.pin(), "artifacts": outputs}
        broker.games.upsert(str(root), build=build)
        data["artifacts"] = outputs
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
