"""Rehearse a catalog update between two public SDK commits, without publishing a listing.

The published catalog response is synthetic. Hermes resolves the name, fetches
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
sys.path.insert(0, str(ROOT / "tools/ci"))
import marketplace

MISSING = "deadcafe" * 5


def require(condition, message):
    if not condition:
        raise SystemExit(f"FIX: {message}")


def interrupt_staging(root):
    """Inject Ctrl-C after Git has placed the new checkout and before Hermes publishes it."""

    def on_open(event, args):
        if event != "open" or not isinstance(args[0], str):
            return
        path = Path(args[0])
        if (
            path.name == ".hermes-catalog.json"
            and path.parent.name == "plugin"
            and path.parents[1].name.startswith(".update-")
            and path.parents[2] == root / "plugins"
        ):
            (root.parent / "interrupted").write_text("staged")
            raise KeyboardInterrupt

    sys.addaudithook(on_open)


def cli(root, pin):
    import httpx

    entry = json.loads((root.parent / "listings.json").read_text())[pin]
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


def exercise(root, action, mode):
    sys.path.insert(0, str(Path(__file__).parent))
    from update_inside import rpc, rpc_handler

    if action == "disabled":
        require(rpc_handler("status") is None, "disabled package still serves RPCs")
        return
    status = rpc("status")
    require((status["process"] != os.getpid()) == (mode == "host"), f"expected {mode} isolation")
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
        # Populate the fixture through the installed registry. A hosted RPC
        # lives in another process and does not expose its modules here.
        sys.path.insert(0, str(plugin))
        from backend.library import Registry

        game = Registry(root / "hermretro/library").upsert(str(project))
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
    action, pin, mode = sys.argv[2:5]
    del sys.argv[1:5]
    if action == "interrupt":
        interrupt_staging(root)
    if action in ("cli", "interrupt"):
        cli(root, pin)
    else:
        exercise(root, action, mode)


def rehearse(tmp, old, new, mode):
    from ruamel.yaml import YAML

    listings = {}
    for pin in (old, new):
        entry = marketplace.listing(pin, *marketplace.manifests(pin))
        listings[pin] = YAML(typ="safe").load(marketplace.yaml_bytes(entry))
    listings[MISSING] = {**listings[new], "sha": MISSING}
    (tmp / "listings.json").write_text(json.dumps(listings))
    root = tmp / "hermes-home"
    studio = root / "profiles/hermretro"
    (tmp / "home").mkdir()
    root.mkdir()
    (root / "config.yaml").write_text(f"plugins: {{isolation: {mode}}}\n")

    def run(action, pin, *args):
        home = studio if action in ("seed", "verify") else root
        print(mode, action, *args, pin[:10], flush=True)
        done = subprocess.run(
            [sys.executable, "-I", "-B", __file__, "--worker", action, pin, mode, *args],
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
        if action == "interrupt":
            require(
                done.returncode != 0 and (tmp / "interrupted").is_file(), f"missed the staging interruption: {output}"
            )
        elif pin == MISSING:
            require(done.returncode != 0 and pin[:8] in output, f"expected a failed fetch of {pin}: {output}")
        else:
            require(done.returncode == 0, output)

    def check(pin):
        plugin = root / "plugins/hermretro"
        block = json.loads((plugin.parent / ".install-metadata.json").read_text())["hermretro"]["catalog"]
        require(block["name"] == "hermretro" and block["pin"] == block["sha"] == pin, f"wrong provenance {block}")
        require(
            subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=plugin, text=True, timeout=15).strip() == pin,
            "checkout differs from its catalog pin",
        )
        run("root", pin)
        run("verify", pin)

    run("cli", old, "plugins", "install", "hermretro", "--enable", "--yes-deps")
    run("setup", old)
    config = studio / "config.yaml"
    yaml = YAML()
    settings = yaml.load(config)
    settings.setdefault("plugins", {})["isolation"] = mode
    yaml.dump(settings, config)
    run("seed", old)
    run("cli", old, "plugins", "disable", "hermretro")
    run("disabled", old)
    run("cli", old, "plugins", "enable", "hermretro")
    check(old)
    run("cli", MISSING, "plugins", "update", "hermretro")
    check(old)
    run("interrupt", new, "plugins", "update", "hermretro")
    check(old)
    for pin in (new, old, new):
        run("cli", pin, "plugins", "update", "hermretro")
        check(pin)

    plugin = root / "plugins/hermretro"
    require(plugin.is_dir() and not plugin.is_symlink() and (plugin / "plugin.yaml").is_file(), "unexpected install")
    print("Removing disposable install", sorted(p.name for p in plugin.iterdir()), flush=True)
    run("cli", new, "plugins", "remove", "hermretro")
    require(not plugin.exists(), "uninstall left the package behind")
    run("disabled", new)
    run("cli", new, "plugins", "install", "hermretro", "--enable", "--yes-deps")
    check(new)
    print(f"ok: {mode} catalog install, toggle, unavailable pin, interruption, rollback, reinstall and saved state")


def main():
    from clean_install_check import PREFIX, work_parent

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--update-from", required=True)
    parser.add_argument("--to", default="HEAD")
    parser.add_argument("--isolation", choices=("in_process", "host"))
    args = parser.parse_args()
    old, new = (marketplace.revision(ref) for ref in (args.update_from, args.to))
    require(old != new, "choose two distinct GitHub commits")
    for mode in [args.isolation] if args.isolation else ["in_process", "host"]:
        with tempfile.TemporaryDirectory(prefix=PREFIX, dir=work_parent(os.environ, Path.home() / ".hermes")) as folder:
            rehearse(Path(folder).resolve(), old, new, mode)


if __name__ == "__main__":
    if sys.argv[1:2] == ["--worker"]:
        worker()
    else:
        main()
