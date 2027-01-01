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


def invoke(broker, release, role):
    op = next(o for o in release.operations if o.role == role)
    return broker.call(
        {
            "owner": OWNER,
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
            ["node", str(Path(__file__).with_name("smoke.mjs"))], input=page["url"], text=True, check=True, timeout=40
        )
    finally:
        srv.close()


def _exercise(release, home, browser):
    node = shutil.which("node")
    if not node:
        raise ValueError("Install Node.js 22 or newer.")
    broker = Broker(home, node)
    try:
        broker.games.build_start(OWNER["conversation_id"], OWNER["profile"], engine_release=release.pin())
        invoke(broker, release, "create")
        invoke(broker, release, "inspect")
        if any(op.role == "edit" for op in release.operations):
            invoke(broker, release, "edit")
        invoke(broker, release, "build")
        kind, entry = broker.games.binding_for(OWNER["profile"], [OWNER["conversation_id"]])
        if kind != "game":
            raise ValueError("The engine did not create a game.")
        root = Path(entry["projectRoot"])
        build = portable_build.playback(root, entry["lastBuild"])
        if not build:
            raise ValueError("No verified player for the build.")
        portable.document(build)
        print(f"Built {build.sha[:12]} for {build.player.name}")
        if browser:
            _browser(root, entry, build)
    except (Denied, EngineError) as error:
        raise ValueError(str(error)) from error
    finally:
        broker.close_trace()


def _dependencies(package, release):
    """Copy only the referenced players into the temporary test studio."""
    included = {item.sha for item in package.components}
    index = extensions.installed()
    for target in release.targets:
        sha = target.player.sha256
        if sha in included:
            continue
        component = index.components.get(sha)
        if not component:
            raise ValueError("The required player is no longer installed.")
        files = extensions.payload(sha)
        blobs = {digest: files[name] for name, digest in component.metadata["files"].items()}
        yield extensions.Package((component,), blobs)
        included.add(sha)


def exercise(package, home, *, browser=False):
    engine = next((c.release for c in package.components if isinstance(c.release, engine_api.Manifest)), None)
    if not engine:
        raise ValueError("Test a player with a matching engine or combined package.")
    dependencies = list(_dependencies(package, engine))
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
        _exercise(engine, home, browser)
