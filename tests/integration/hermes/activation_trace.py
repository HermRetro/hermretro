"""Optional timing probe for the disposable studio. No arguments, paths or CLI output are recorded."""

from __future__ import annotations

import json
import os
import runpy
import subprocess
import sys
import time
from contextlib import contextmanager
from pathlib import Path
from threading import get_ident
from unittest.mock import patch

# Observe the normal CLI entry point without importing Hermes early. These are inclusive
# spans, e.g. registration can be nested inside reporting. Never sum them to get elapsed time.
PHASES = {
    ("boot_bootstrap.py", "maybe_run_boot_bootstrap"): "home maintenance",
    ("venv_sync.py", "check_runtime"): "runtime check",
    ("plugins_cmd.py", "_resolve_plugin_key_and_source"): "discovery",
    ("plugins_cmd.py", "_set_plugin_enabled"): "selection change",
    ("update_inside.py", "rpc_handler"): "RPC lookup including imports",
    ("plugins.py", "_ensure_plugins_discovered"): "plugin discovery",
    ("plugins.py", "_winning_manifests"): "manifest discovery",
    ("plugins_loader.py", "_load_plugin"): "plugin loading",
    ("plugins.py", "_refresh_secret_sources_after_discovery"): "post-discovery refresh",
    ("default_plugins.py", "wait_out_other_pass"): "default plugin wait",
    ("plugins_admission.py", "admit_plugin_set_change"): "dependency admission and commit",
    ("plugins_activation.py", "report_activation"): "activation report",
}
PM_PHASES = {
    "sync_venv": "Hermes environment sync",
    "_request": "package manager request",
    "_worker_command": "package manager command preparation",
    "_exchange": "package manager exchange",
}


def installed_phases(work):
    """Match the actual entries, including the profile's lexical link to the studio package."""
    root = work / ".hermes/plugins/hermretro"
    studio = work / ".hermes/profiles/hermretro/plugins/hermretro"
    backend = root / "backend"
    return {
        (str(root / "__init__.py"), "<module>"): "HermRetro installer entry",
        (str(root / "skills/__init__.py"), "<module>"): "HermRetro studio entry",
        (str(studio / "__init__.py"), "<module>"): "HermRetro studio entry",
        (str(backend / "setup/first_run.py"), "first_run"): "first run handler",
        (str(backend / "system/fingerprint.py"), "activation_fingerprint"): "activation fingerprint",
        (str(backend / "hermes/sdk.py"), "bind"): "SDK binding",
        (str(backend / "hermes/declare.py"), "collect"): "feature collection",
        (str(backend / "hermes/sdk.py"), "_params"): "tool models",
        (str(backend / "hermes/sdk.py"), "activate"): "SDK setup",
        (str(backend / "setup/first_run_rpcs.py"), "doctor"): "doctor",
        (str(backend / "toolchain/game_check.py"), "check_game"): "sample build and playtest",
        (str(backend / "toolchain/player_runtime.py"), "demo_build"): "sample build",
    }


@contextmanager
def trace(label):
    monitor = sys.monitoring
    tool = monitor.PROFILER_ID
    events = monitor.events
    totals = {}
    tracked = set()
    starts = {}
    installed = installed_phases(Path.cwd())
    registrations = {}
    started = time.monotonic()

    def enter(code, offset):
        key = os.path.basename(code.co_filename), code.co_name
        if key == ("plugins_cmd.py", "cmd_enable"):
            totals["CLI to enable dispatch"] = time.monotonic() - started
        phase = installed.get((code.co_filename, code.co_name)) or PHASES.get(key)
        if key == ("plugins_loader.py", "_import_and_register"):
            # Match the enclosing import by the entry it actually executes, even on a worker thread.
            registrations.setdefault(get_ident(), []).append(False)
            phase = "all plugin imports and registration"
        elif phase in ("HermRetro installer entry", "HermRetro studio entry"):
            if stack := registrations.get(get_ident()):
                stack[-1] = True
        elif code.co_filename.endswith("/pm/client.py"):
            phase = PM_PHASES.get(code.co_name)
            if code.co_name == "_exchange" and label == "enable":
                totals.setdefault("CLI to first package manager exchange", time.monotonic() - started)
        if not phase:
            return monitor.DISABLE
        tracked.add(code)
        monitor.set_local_events(tool, code, events.PY_RETURN)
        # Hermes may dispatch SDK setup on a worker. Pair each return with
        # the start on that thread, including nested calls to the same function.
        starts.setdefault((get_ident(), code), []).append((phase, time.monotonic()))

    def leave(code, offset, value):
        stack = starts.get((get_ident(), code))
        if not stack:
            return
        phase, at = stack.pop()
        duration = time.monotonic() - at
        totals[phase] = totals.get(phase, 0.0) + duration
        if phase == "all plugin imports and registration" and registrations[get_ident()].pop():
            key = "HermRetro import and registration"
            totals[key] = totals.get(key, 0.0) + duration

    monitor.use_tool_id(tool, "studio timings")
    try:
        monitor.register_callback(tool, events.PY_START, enter)
        monitor.register_callback(tool, events.PY_RETURN, leave)
        monitor.set_events(tool, events.PY_START)
        yield
    finally:
        monitor.set_events(tool, 0)
        for code in tracked:
            monitor.set_local_events(tool, code, 0)
        monitor.register_callback(tool, events.PY_START, None)
        monitor.register_callback(tool, events.PY_RETURN, None)
        monitor.free_tool_id(tool)
        totals["elapsed"] = time.monotonic() - started
        # check_game builds first, then launches and cleans up the isolated emulator.
        # Report its remainder only when both nested spans were observed.
        if label == "verification" and "sample build and playtest" in totals and "sample build" in totals:
            totals["playtest including launch and cleanup"] = (
                totals["sample build and playtest"] - totals["sample build"]
            )
        print(f"Studio trace {label} (inclusive ms) " + json.dumps({k: round(v * 1000, 1) for k, v in totals.items()}))


@contextmanager
def trace_command(studio):
    """Instrument only the enable subprocess. Keep the real environment, interpreter and isolation."""
    owner = sys.modules[studio.hermes_api.run_profile_command.__module__]

    class Probe:
        DEVNULL = subprocess.DEVNULL

        @staticmethod
        def run(command, **kwargs):
            if command[2:] != ["-m", "hermes_cli.main", "plugins", "enable", "hermretro"]:
                return subprocess.run(command, **kwargs)
            result = subprocess.run([*command[:2], __file__, *command[4:]], **kwargs)
            for line in result.stdout.splitlines():
                if line.startswith("Studio trace enable (inclusive ms) "):
                    print(line, flush=True)
            return result

    with patch.object(owner, "subprocess", Probe):
        yield


if __name__ == "__main__":
    work = Path.cwd()
    home = Path(os.environ.get("HERMES_HOME", "")).resolve()
    if (
        not work.name.startswith("hermretro-desktop-")
        or work.parent not in {Path("/tmp").resolve(), Path("/var/tmp").resolve()}
        or home.parent != work / ".hermes/profiles"
        or not home.name.startswith(".hermretro-")
        or Path.home() != work
        or sys.argv[1:] != ["plugins", "enable", "hermretro"]
    ):
        sys.exit("run through desktop_install_check.py --studio --trace-activation")
    with trace("enable"):
        runpy.run_module("hermes_cli.main", run_name="__main__", alter_sys=True)
