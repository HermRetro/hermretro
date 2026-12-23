"""Rehearse a catalog update between two public SDK commits, without publishing a listing.

Only the published catalog response is synthetic. Hermes resolves the name, fetches
both commits from GitHub, scans, installs, toggles and updates the real packages.
"""

from __future__ import annotations

import argparse
import contextlib
import json
import os
import runpy
import subprocess
import sys
import tempfile
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
REPO = "https://github.com/HermRetro/hermretro"
MISSING = "deadcafe" * 5


def require(condition, message):
    if not condition:
        raise SystemExit(f"FIX: {message}")


def cli(root, pin):
    import httpx

    entry = {"name": "hermretro", "repo": REPO, "sha": pin, "tier": "community", "category": "tools"}
    payload = json.dumps({"entries": [entry], "removed": []}).encode()
    cache = root / "cache/plugin-catalog.json"
    cache.parent.mkdir(exist_ok=True)
    cache.write_bytes(payload)
    stream = httpx.stream

    def published(method, url, **kwargs):
        if method == "GET" and str(url).endswith("/plugin-catalog.json"):
            return contextlib.closing(
                httpx.Response(200, stream=httpx.ByteStream(payload), request=httpx.Request(method, url))
            )
        return stream(method, url, **kwargs)

    with patch.object(httpx, "stream", published):
        runpy.run_module("hermes_cli.main", run_name="__main__")


def exercise(root, action):
    sys.path.insert(0, str(Path(__file__).parent))
    from update_inside import module, rpc

    if action == "disabled":
        from hermes_cli.plugin_rpc import plugin_rpc_handler

        require(plugin_rpc_handler("plugin.hermretro.status") is None, "disabled package still serves RPCs")
        return
    status = rpc("status")
    plugin = root / "plugins/hermretro"
    if action == "setup":
        rpc("studio_profile", {"create": True})
        return
    if action == "root":
        require(status["profile"]["name"] == "default", "installer did not resume")
        require((root / "profiles/hermretro/plugins/hermretro").resolve() == plugin / "skills", "studio link lost")
        return
    require(status["profile"]["name"] == "hermretro", "studio routing lost")
    project = root / "hermretro/games/catalog-game"
    progress = project / "catalog-game.gbsproj"
    content = b'{"name":"Catalog Game","scenes":[{"name":"Second level"}]}'
    marker = root.parent / "game-id"
    if action == "seed":
        rpc("plugin_setting", {"key": "live_player", "value": False})
        project.mkdir(parents=True)
        progress.write_bytes(content)
        game = module("host").registry().upsert(str(project))
        marker.write_text(game["id"])
        rpc("build", {"action": "start", "stored": "catalog-chat", "name": "New Game"})
    require(rpc("status")["live_player"] is False, "studio preference lost")
    require(progress.read_bytes() == content, "game progress changed")
    shelf = rpc("games")
    require(marker.read_text() in {g["id"] for g in shelf["games"]}, "library game missing")
    require("catalog-chat" in {g.get("storedId") for g in shelf["pending"]}, "pending build lost")


def worker():
    tmp = Path.cwd()
    root = tmp / "hermes-home"
    require(tmp.name.startswith("hermretro-clean-install-") and Path.home() == tmp / "home", "use a disposable home")
    require(Path(os.environ["HERMES_HOME"]) in (root, root / "profiles/hermretro"), "unexpected profile")
    action, pin = sys.argv[2:4]
    del sys.argv[1:4]
    if action == "cli":
        cli(root, pin)
    else:
        exercise(root, action)


def rehearse(tmp, old, new):
    root = tmp / "hermes-home"
    studio = root / "profiles/hermretro"
    (tmp / "home").mkdir()
    root.mkdir()
    (root / "config.yaml").write_text("plugins: {isolation: in_process}\n")

    def run(action, pin, *args):
        home = studio if action in ("seed", "verify") else root
        print(action, *args, pin[:10], flush=True)
        done = subprocess.run(
            [sys.executable, "-I", "-B", __file__, "--worker", action, pin, *args],
            cwd=tmp,
            env=dict(
                PATH=os.environ["PATH"],
                HOME=str(tmp / "home"),
                HERMES_HOME=str(home),
                TMPDIR=str(tmp),
                HERMES_DISABLE_LAZY_INSTALLS="1",
                GIT_TERMINAL_PROMPT="0",
            ),
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=420,
        )
        output = done.stdout + done.stderr
        if pin == MISSING:
            require(done.returncode != 0 and pin[:8] in output, f"expected a failed fetch of {pin}: {output}")
        else:
            require(done.returncode == 0, output)

    def check(pin):
        plugin = root / "plugins/hermretro"
        block = json.loads((plugin.parent / ".install-metadata.json").read_text())["hermretro"]["catalog"]
        require(block["name"] == "hermretro" and block["pin"] == block["sha"] == pin, f"wrong provenance {block}")
        require(revision(plugin, "HEAD") == pin, "checkout differs from its catalog pin")
        run("root", pin)
        run("verify", pin)

    run("cli", old, "plugins", "install", "hermretro", "--enable", "--yes-deps")
    run("setup", old)
    run("seed", old)
    run("cli", old, "plugins", "disable", "hermretro")
    run("disabled", old)
    run("cli", old, "plugins", "enable", "hermretro")
    check(old)
    run("cli", MISSING, "plugins", "update", "hermretro")
    check(old)
    run("cli", new, "plugins", "update", "hermretro")
    check(new)
    print("ok: catalog install, disable, enable, unavailable pin, retry, studio settings, game and pending build")


def revision(folder, ref):
    return subprocess.check_output(
        ["git", "rev-parse", "--verify", "--end-of-options", f"{ref}^{{commit}}"], cwd=folder, text=True, timeout=15
    ).strip()


def main():
    sys.path.insert(0, str(ROOT / "tools/ci"))
    from clean_install_check import PREFIX, work_parent

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--update-from", required=True)
    parser.add_argument("--to", default="HEAD")
    args = parser.parse_args()
    old, new = (revision(ROOT, ref) for ref in (args.update_from, args.to))
    require(old != new, "choose two distinct GitHub commits")
    with tempfile.TemporaryDirectory(prefix=PREFIX, dir=work_parent(os.environ, Path.home() / ".hermes")) as folder:
        rehearse(Path(folder).resolve(), old, new)


if __name__ == "__main__":
    if sys.argv[1:2] == ["--worker"]:
        worker()
    else:
        main()
