"""Run a real, disposable build through the broker and optionally exercise its player."""

from __future__ import annotations

import os
from pathlib import Path
import shutil
import subprocess
from unittest.mock import patch

from backend.broker.broker import Broker, Denied
from backend.broker.engine import EngineError
from backend.game import portable_build
from backend.player import portable, server
from backend.system import engine_api, extensions

OWNER = {"profile": "sdk", "conversation_id": "sdk-smoke"}


def _inputs(op):
    return {k: {"string": "Trial", "integer": 2, "boolean": True}[kind] for k, kind in op.fields}


def invoke(broker, release, role, owner):
    op = next(o for o in release.operations if o.role == role)
    return broker.call(
        {
            "owner": owner,
            "origin": {"studio": True},
            "tool": "engine_call",
            "arguments": {"operation": op.name, "inputs": _inputs(op)},
        }
    )["result"]["structuredContent"]


def _browser(root, entry, build):
    srv = server.PlayerServer(lambda key: root if key == entry["id"] else None, lambda _: entry["lastBuild"])
    try:
        page = portable.response(srv, entry["id"], "Trial", build)
        subprocess.run(
            ["node", str(Path(__file__).with_name("smoke.mjs"))],
            input=page["url"],
            text=True,
            check=True,
            timeout=40,
            env={**os.environ, "TMPDIR": "/tmp"},
        )
    finally:
        srv.close()


def _exercise(release, home, browser, owner, *, reopen=None):
    node = shutil.which("node")
    if not node:
        raise ValueError("Install Node.js 22 or newer.")
    broker = Broker(home, node)
    try:
        if reopen is None:
            broker.games.build_start(owner["conversation_id"], owner["profile"], engine_release=release.pin())
            invoke(broker, release, "create", owner)
        invoke(broker, release, "inspect", owner)
        if reopen is None and any(op.role == "edit" for op in release.operations):
            invoke(broker, release, "edit", owner)
        invoke(broker, release, "build", owner)
        kind, entry = broker.games.binding_for(owner["profile"], [owner["conversation_id"]])
        if kind != "game":
            raise ValueError("The engine did not create a game.")
        if entry.get("engineRelease") != release.pin() or (reopen and entry["id"] != reopen):
            raise ValueError("The original project or its engine pin changed.")
        root = Path(entry["projectRoot"])
        build = portable_build.playback(root, entry["lastBuild"])
        if not build:
            raise ValueError("No verified player for the build.")
        portable.document(build)
        print(f"Built {build.sha[:12]} for {build.player.name}")
        if browser:
            _browser(root, entry, build)
        return entry["id"]
    except (Denied, EngineError) as error:
        raise ValueError(str(error)) from error
    finally:
        broker.close_trace()


def _release(package):
    engine = next((c.release for c in package.components if isinstance(c.release, engine_api.Manifest)), None)
    if not engine:
        raise ValueError("Test a player with a matching engine or combined package.")
    return engine


def exercise(package, home, *, browser=False, upgrade=None):
    engine = _release(package)
    dependencies = extensions.dependencies(package)
    if upgrade:
        newer = _release(upgrade)
        if engine.id != newer.id or engine.version == newer.version:
            raise ValueError("Choose a different version of the same engine for --upgrade.")
        dependencies = [*dependencies, *extensions.dependencies(upgrade)]
    with patch.dict(
        os.environ,
        HERMRETRO_HOME=str(home),
        HERMES_HOME=str(home),
        HERMRETRO_GAMES_DIR=str(home / "games"),
        HERMRETRO_LIBRARY_DIR=str(home / "library"),
        HERMRETRO_DEPS_ROOT=str(home / "deps"),
        HERMRETRO_RUNTIME_DIR=str(home / "run"),
    ):
        for dependency in dependencies:
            extensions.install(dependency.encode())
        extensions.install(package.encode())
        first = _exercise(engine, home, browser, OWNER)
        if upgrade:
            extensions.install(upgrade.encode())
            other = {**OWNER, "conversation_id": "sdk-upgrade"}
            _exercise(newer, home, browser, other)
            _exercise(engine, home, browser, OWNER, reopen=first)
            print(f"Verified {engine.id} {engine.version} after installing {newer.version}")
