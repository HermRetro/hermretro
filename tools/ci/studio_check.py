"""Drive one installed studio through setup, build, play, rebuild and a new gateway in its disposable home."""

from __future__ import annotations

import hashlib
import json
import os
import subprocess
import sys
import time
from contextlib import ExitStack, contextmanager, nullcontext
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tests/integration/hermes"))
from activation_trace import trace, trace_command
from studio_timings import measure
from update_inside import module, rpc

TRACE = os.environ.get("HERMRETRO_TEST_TRACE") == "1"
WORK = Path.cwd()
HOME = WORK / ".hermes"
PROFILE = HOME / "profiles/hermretro"
AGENT = HOME / "plugins/hermretro"


@contextmanager
def profile_timings():
    """Time the installed code without adding instrumentation to the plugin."""
    studio = module("studio_profile")

    def timer(label, call):
        def timed(*args, **kwargs):
            start = time.monotonic()
            try:
                return call(*args, **kwargs)
            finally:
                phase = args[1] if label == "run_hermes" else label
                elapsed = time.monotonic() - start
                print(f"Studio {phase} {elapsed * 1000:.1f} ms", flush=True)
                if phase == "plugins" and os.environ.get("HERMRETRO_TEST_INITIALIZED") == "1":
                    measure("initialized activation", elapsed)

        return timed

    with ExitStack() as stack:
        if TRACE:
            stack.enter_context(trace_command(studio))
        for owner, name in (
            (studio.hermes_api, "prepare_profile"),
            (studio, "run_hermes"),
            (studio.hermes_api, "seed_profile_config"),
            (studio.studio_settings, "verify_defaults"),
            (studio.profile_publication, "publish"),
        ):
            stack.enter_context(patch.object(owner, name, timer(name, getattr(owner, name))))
        yield


def installer_modules():
    loaded = [name for name in sys.modules.copy() if ".backend." in name]
    if any(name.endswith((".backend.library", ".backend.publish", ".backend.hermes.host")) for name in loaded):
        raise SystemExit("first-run installation loaded studio-only code")
    return len(loaded)


def startup_modules():
    """Check only the installed plugin. Other Hermes plugins may have a backend too."""
    prefix = module("paths").__name__.removesuffix("system.paths")
    loaded = {name.removeprefix(prefix) for name in sys.modules.copy() if name.startswith(prefix)}
    deferred = {
        "player.server",
        "history.rpcs",
        "publish.gateway.export_game",
        "contributions.service",
        "hermes.catalog",
        "library.gateway.project_script",
        "build.gateway.playtest_tools",
        "build.gateway.report_tools",
    }
    early = sorted(loaded & deferred)
    if early:
        raise SystemExit(f"FIX: studio loaded feature implementations before first use: {', '.join(early)}")
    return len(loaded)


def install_engines(started):
    """Drive the catalog, verified chunk downloads and the same selection as the setup page."""
    items = started["engine_catalog"]
    if {row["pin"]["id"] for row in items} != {"modretro.chromatic", "hermretro.engine"}:
        raise SystemExit("Unexpected first-run catalog")
    for row in items:
        if row["available"]:
            continue
        offset, token = 0, None
        key = row["pin"]["id"]
        request = {"action": "download", "id": key, "sha256": row["sha256"]}
        while offset < row["bytes"]:
            part = rpc("engines", {**request, "token": token})
            if not offset < part["offset"] <= row["bytes"] or part["size"] != row["bytes"]:
                raise SystemExit("Engine download did not advance")
            offset, token = part["offset"], part["token"]
        installed = rpc("engines", {"action": "install", "token": token, "sha256": row["sha256"]})
        if installed["added"] != key:
            raise SystemExit("The downloaded engine did not match the catalog")
    return rpc(
        "first_run",
        {
            "action": "engines",
            "session": started["session"],
            "operation": started["operation"],
            "snapshot": started["snapshot"],
            "ids": [row["pin"]["id"] for row in items],
        },
    )


def setup():
    welcome = json.loads(Path("welcome.json").read_text())
    mode = "Cold"
    if os.environ.get("HERMRETRO_TEST_WARM_WELCOME") == "1":
        opened = time.monotonic()
        current = rpc("first_run")
        if current["state"] != "welcome" or current["snapshot"] != welcome["snapshot"]:
            raise SystemExit("the welcome destination changed before consent")
        print(f"Opening welcome in the setup process {time.monotonic() - opened:.2f}s", flush=True)
        mode = "Warm"
    start = time.monotonic()
    with trace("begin") if TRACE else nullcontext():
        started = rpc(
            "first_run",
            {
                "action": "begin",
                "choose_engines": True,
                "guided": True,
                "snapshot": welcome["snapshot"],
                "session": welcome["session"],
            },
        )
    begun = time.monotonic()
    session, operation = started["session"], started["operation"]
    measure(f"{mode.lower()} begin", begun - start)
    if not started["choosing_engines"] or started["prepare_tools"] or not session or not operation:
        raise SystemExit("fresh setup did not offer engine selection before tool installation")
    modules = installer_modules()
    with profile_timings():
        created = rpc(
            "first_run",
            {"action": "profile", "session": session, "operation": operation, "snapshot": started["snapshot"]},
        )
    measure("profile publication", time.monotonic() - start)
    print(f"{modules} backend modules at begin, {installer_modules()} after profile publication", flush=True)
    if (
        created["studio_route"]
        or created["profile_state"] != "owned"
        or created["admitted"]
        or not created["choosing_engines"]
        or created["operation"] != operation
    ):
        raise SystemExit("studio creation lost the engine selection step")
    exercise_studio(start, session)


def exercise_studio(start, session):
    env = {**os.environ, "HERMES_HOME": str(PROFILE), "HERMRETRO_TEST_CONSENT": str(start)}
    subprocess.run([sys.executable, "-I", __file__, "play", session], env=env, check=True)

    def reopen(environment):
        opened = time.monotonic()
        subprocess.run(
            [sys.executable, "-I", __file__, "reopen", session],
            env={**environment, "HERMRETRO_TEST_OPENED": str(opened)},
            check=True,
        )
        measure("reopen saved game", time.monotonic() - opened)

    reopen(env)
    if TRACE:
        # Same home and save, fresh interpreter. A repeat can benefit from warm filesystem caches.
        print("Studio diagnostic repeat without tracing", flush=True)
        reopen({key: value for key, value in env.items() if key != "HERMRETRO_TEST_TRACE"})


def play():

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
        print("Studio first tool calls (ms) " + json.dumps(studio.first_calls), flush=True)
        print(f"Installed studio built, played and rebuilt in {time.monotonic() - started:.1f}s", flush=True)
    finally:
        studio.close()


def start_install(status):
    # Engine operations belong to the new studio gateway. The installer only publishes the profile.
    if not status["studio_route"] or not status["choosing_engines"] or status["admitted"]:
        raise SystemExit("the studio did not inherit the engine selection step")
    started = time.monotonic()
    selected = install_engines(status)
    print(f"Studio engine downloads and verification took {time.monotonic() - started:.2f}s", flush=True)
    params = {key: selected[key] for key in ("session", "operation", "snapshot")}
    if selected["choosing_engines"] or selected["play_only"] or selected["operation"] != status["operation"]:
        raise SystemExit("the studio lost the chosen engines")
    started = time.monotonic()
    download = rpc("first_run", {**params, "action": "install"})
    measure("installer admission", time.monotonic() - started)
    if download["install"]["run_id"] != params["operation"] or download["install"]["state"] != "running":
        raise SystemExit("setup did not start its download")
    return rpc("first_run")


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
    entered = time.monotonic()
    with trace(action) if TRACE else nullcontext():
        status = rpc("first_run")
    ready = time.monotonic()
    print(f"Studio {action} first RPC loaded {startup_modules()} backend modules", flush=True)
    if status["session"] != session or not status["studio_route"]:
        raise SystemExit("lost the new studio's session or loaded the wrong plugin")
    try:
        if action == "play":
            consent = float(os.environ["HERMRETRO_TEST_CONSENT"])
            print(f"First installed studio RPC at {time.monotonic() - consent:.2f}s", flush=True)
            status = start_install(status)
            finish_install(status)
            identity = {"session": session, "operation": status["operation"], "snapshot": status["snapshot"]}
            start = time.monotonic()
            with trace("verification") if TRACE else nullcontext():
                checked = rpc("first_run", {**identity, "action": "check_game"})
            if checked["completed"] or not checked["game_checked"]:
                raise SystemExit("the test game did not pass before model confirmation")
            print(f"Studio tools, sample build and playtest took {time.monotonic() - start:.3f}s", flush=True)
            status = rpc("first_run", {**identity, "action": "verify", "model_confirmed": True})
        if status["state"] != "ready" or not status["completed"]:
            raise SystemExit(f"setup did not stay ready: {status['state']}")
        if action == "play":
            verified = time.monotonic()
            measure("setup through verification", verified - consent)
            print(
                f"Desktop review through verification including host preparation {verified - float(os.environ['HERMRETRO_TEST_START']):.2f}s",
                flush=True,
            )
            print(f"Installed studio verified at {time.monotonic() - consent:.2f}s", flush=True)
            # Exercise a real no-op repair after verification, outside its timing window.
            started = time.monotonic()
            with patch.object(
                module("studio_profile"), "run_hermes", side_effect=AssertionError("redundant repair CLI")
            ):
                repaired = rpc(
                    "first_run", {"action": "repair_profile", "session": session, "snapshot": status["snapshot"]}
                )
            if repaired.get("already") is not True:
                raise SystemExit("active studio was not recognized")
            measure("verified repair", time.monotonic() - started)
            play()
        listing = time.monotonic()
        saved = rpc("games")["games"]
        listed = time.monotonic()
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
        verified = time.monotonic()
    finally:
        client, _ = module("client").try_connect(module("paths").runtime_dir())
        if client:
            with client:
                client.request({"op": "shutdown", "force": True})
    if action == "reopen":
        # The parent's wall clock also includes interpreter shutdown. Keep that full gate intact.
        phases = {
            "process and imports": entered - float(os.environ["HERMRETRO_TEST_OPENED"]),
            "first studio RPC": ready - entered,
            "startup checks": listing - ready,
            "games": listed - listing,
            "saved identity and ROM": verified - listed,
            "cleanup": time.monotonic() - verified,
        }
        print("Studio reopen phases (ms) " + json.dumps({k: round(v * 1000, 1) for k, v in phases.items()}))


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
