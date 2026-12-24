"""Gateway part of desktop-install.mjs, inside the empty temporary home."""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from pathlib import Path


def install(source: str, sha: str) -> None:
    from hermes_cli.plugins_cmd_install import dashboard_install_plugin

    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from update_inside import rpc

    # inspected_sha is the reviewed branch tip. A permanent ref pin would prevent ordinary updates.
    result = dashboard_install_plugin(source, force=False, enable=True, inspected_sha=sha)
    if not result.get("ok") or result.get("plugin_name") != "hermretro" or not result.get("enabled"):
        raise SystemExit(f"Hermes failed to install and enable hermretro: {result}")
    welcome = rpc("first_run")
    if welcome.get("state") != "welcome" or welcome.get("profile_state") != "missing":
        raise SystemExit(f"expected a fresh setup, got {welcome.get('state')}, {welcome.get('profile_state')}")
    Path("welcome.json").write_text(json.dumps(welcome))


if __name__ == "__main__":
    work = Path.cwd()
    home = work / ".hermes"
    if (
        not work.name.startswith("hermretro-desktop-")
        or Path.home() != work
        or os.environ.get("HERMES_HOME") != str(home)
    ):
        raise SystemExit("run desktop_install_check.py in a disposable home")
    home.mkdir()  # Never install into an existing home.
    if os.environ.get("HERMRETRO_TEST_INITIALIZED") == "1":
        # A returning Hermes user has already finished the full default plugin pass.
        # Run it in its own interpreter so it cannot warm the gateway's module cache.
        start = time.monotonic()
        subprocess.run(
            [sys.executable, "-I", "-m", "hermes_cli.default_plugins"],
            check=True,
            timeout=240,
            stdin=subprocess.DEVNULL,
        )
        print(f"Initializing disposable Hermes home {time.monotonic() - start:.2f}s", flush=True)
    elif os.environ.get("HERMRETRO_TEST_DESKTOP_PREFLIGHT") == "1":
        # Match Desktop's local backend launch. Keep this time outside the
        # plugin timer and surface an incomplete preflight as a failed sample.
        start = time.monotonic()
        subprocess.run(
            [sys.executable, "-I", "-m", "hermes_cli.default_plugins", "ensure", "--json", "--timeout", "120"],
            check=True,
            timeout=145,
            stdin=subprocess.DEVNULL,
        )
        print(f"Desktop default plugins preflight {time.monotonic() - start:.2f}s", flush=True)
    else:
        print("Fresh home without Desktop preflight", flush=True)
    install(*sys.argv[1:])
