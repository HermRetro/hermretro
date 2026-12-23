"""Drive one installed studio through setup, build, play, rebuild and a new gateway in its disposable home."""

from __future__ import annotations

import hashlib
import json
import os
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tests/integration/hermes"))
from update_inside import module, rpc

WORK = Path.cwd()
HOME = WORK / ".hermes"
PROFILE = HOME / "profiles/hermretro"
AGENT = HOME / "plugins/hermretro"


def setup():
    welcome = json.loads(Path("welcome.json").read_text())
    started = rpc("first_run", {"action": "begin", "snapshot": welcome["snapshot"], "session": welcome["session"]})
    session = started["session"]
    start = time.monotonic()
    created = rpc("first_run", {"action": "profile", "session": session})
    if created["profile_state"] != "owned" or not session:
        raise SystemExit("the installed plugin did not create its studio")
    published = time.monotonic()
    if created["studio_route"]:
        raise SystemExit("expected to install from the original profile")
    params = {"session": session, "snapshot": created["snapshot"]}
    operation = created["operation"]
    download = rpc("first_run", {**params, "action": "install", "operation": operation})
    if not operation or download["install"]["run_id"] != operation:
        raise SystemExit("setup started a different download")
    print(
        f"Studio published in {published - start:.2f}s, install acknowledged after another "
        f"{time.monotonic() - published:.2f}s on the original profile",
        flush=True,
    )
    finished = rpc("first_run", {**params, "action": "finish_models", "operation": created["operation"]})
    if finished["provider_decision"] == "pending" or finished["image_decision"] == "pending":
        raise SystemExit("clean setup still requires provider configuration")
    env = {**os.environ, "HERMES_HOME": str(PROFILE)}
    for action in ("play", "reopen"):
        subprocess.run([sys.executable, "-I", __file__, action, session], env=env, check=True)


def play():
    from unittest.mock import patch

    installed_host = module("host")
    sys.path.insert(0, str(AGENT))
    from backend.system import paths
    from tests.acceptance import golden_path
    from tests.acceptance.fixture import BrokerRun
    from installed_game import InstalledStudio

    if AGENT.resolve() != paths.PLUGIN_ROOT or not Path(golden_path.__file__).resolve().is_relative_to(AGENT.resolve()):
        raise SystemExit("the game checks must load the installed backend and acceptance suite")
    studio = InstalledStudio(golden_path.CHAT, rpc)
    suite = BrokerRun(WORK, "installed")
    root = HOME / "hermretro/games/golden"
    root.parent.mkdir(parents=True, exist_ok=True)
    started = time.monotonic()
    try:
        # Fixture-only broker calls and snapshot reads must use the same activated
        # profile as Hermes. The standalone acceptance imports have no SDK services.
        with patch.object(golden_path, "host", installed_host):
            golden_path.exercise_game(suite, studio, root)
        if not suite.checks or not all(item["passed"] for item in suite.checks) or suite.checks[-1]["id"] != "GP10":
            raise SystemExit(f"installed game failed: {[item for item in suite.checks if not item['passed']]}")
        print(f"Installed studio built, played and rebuilt in {time.monotonic() - started:.1f}s", flush=True)
    finally:
        studio.close()


def finish_install(status):
    from install_progress import wait_for_completion

    session, operation = status["session"], status["operation"]
    if not status["admitted"] or not operation:
        raise SystemExit("studio did not inherit the running download")

    def progress():
        result = rpc("install", {"action": "status"})
        current = result["install"]
        if current.get("run_id") != operation or current.get("state") not in ("running", "done"):
            raise SystemExit(f"unexpected first-run operation: {current}")
        if current.get("state") == "done" and (current.get("elsewhere") or current.get("worker_left")):
            raise SystemExit("installer still running after completion")
        return result

    if wait_for_completion(progress, module("paths").setup_root()):
        raise SystemExit("first-run installation did not finish")
    final = rpc("first_run")
    if not final["admitted"] or final["operation"] != operation or final["session"] != session:
        raise SystemExit("first-run installation was never admitted")


def lifecycle(action, session):
    status = rpc("first_run")
    if status["session"] != session or not status["studio_route"]:
        raise SystemExit("lost the new studio's session or loaded the wrong plugin")
    try:
        if action == "play":
            finish_install(status)
            status = rpc("first_run", {"action": "verify", "session": session, "snapshot": status["snapshot"]})
        if status["state"] != "ready" or not status["completed"]:
            raise SystemExit(f"setup did not stay ready: {status['state']}")
        if action == "play":
            play()
        saved = rpc("games")["games"]
        if len(saved) != 1:
            raise SystemExit("expected exactly one saved game")
        game = saved[0]["id"]
        entry = module("host").registry().get(game)
        rom = Path(entry["lastBuild"]["rom"])
        digest = hashlib.sha256(rom.read_bytes()).hexdigest()
        if entry["chat"]["conversationId"] != "golden-chat" or digest != entry["lastBuild"]["sha256"]:
            raise SystemExit("the chat or playable ROM did not survive")
        path = Path("saved.json")
        identity = [game, digest, status["installation"]]
        if action == "play":
            path.write_text(json.dumps(identity))
        elif json.loads(path.read_text()) != identity:
            raise SystemExit("the library changed after restarting")
        else:
            print("Reopened the saved game with the same chat, ROM digest and installation.", flush=True)
    finally:
        client, _ = module("client").try_connect(module("paths").runtime_dir())
        if client:
            with client:
                client.request({"op": "shutdown", "force": True})


if __name__ == "__main__":
    expected = PROFILE if len(sys.argv) > 1 else HOME
    if (
        WORK.parent not in {Path("/tmp").resolve(), Path("/var/tmp").resolve()}
        or not WORK.name.startswith("hermretro-desktop-")
        or Path.home() != WORK
        or os.environ.get("HERMES_HOME") != str(expected)
        or not AGENT.resolve().is_relative_to(WORK)
        or not PROFILE.resolve().is_relative_to(WORK)
    ):
        sys.exit("run through desktop_install_check.py --studio in a disposable home")
    if expected == PROFILE:
        lifecycle(*sys.argv[1:])
    else:
        setup()
