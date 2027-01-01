from __future__ import annotations

import importlib.util
import json
import os
import shlex
import subprocess
import sys
from pathlib import Path

from check import dev_toolchain
from check.common import ROOT, Skip, run, short_tmp, tail

# Leave room for toolchain preparation and evidence collection outside the
# broker run. Only the compiler part (also in a whole run) builds V3 cartridges.
ACCEPTANCE_MINUTES = 30
COMPILER_MINUTES = 40
CI_COMPILER_MINUTES = 85


def acceptance_env(paths) -> tuple[dict, Path]:
    """The toolchain folders are made absolute since the suite runs from the checkout root."""
    env, toolchain = {**os.environ, "TMPDIR": short_tmp()}, paths.setup_root()
    if env.get("GB_STUDIO_SETUP_ROOT"):
        env["GB_STUDIO_SETUP_ROOT"] = str(toolchain.absolute())
    if env.get("HERMRETRO_DEPS_ROOT"):
        env["HERMRETRO_DEPS_ROOT"] = str(paths.DEPS_ROOT)
    elif not env.get("GB_STUDIO_SETUP_ROOT") and (dev_toolchain.DEPS_ROOT / "toolchain").is_dir():
        env["HERMRETRO_DEPS_ROOT"] = str(dev_toolchain.DEPS_ROOT)
        toolchain = dev_toolchain.DEPS_ROOT / "toolchain"
    return env, toolchain


def check_acceptance(args) -> str:
    sys.path.insert(0, str(ROOT))
    from backend.system import paths

    env, toolchain = acceptance_env(paths)
    if not toolchain.is_dir():
        if env.get("GB_STUDIO_SETUP_ROOT"):
            fix = "point GB_STUDIO_SETUP_ROOT at a toolchain, or unset it"
        else:
            fix = (
                "python tools/ci/prepare_toolchain.py, once (about 64–137 MB): it makes the development toolchain "
                "every checkout uses, or the one HERMRETRO_DEPS_ROOT names when it is set"
            )
        raise Skip(f"no toolchain at {toolchain}\nFIX: {fix}")
    compiler = not args.part or "compiler" in args.part
    actions = env.get("GITHUB_ACTIONS") == "true"
    minutes = ACCEPTANCE_MINUTES
    if compiler:
        minutes = CI_COMPILER_MINUTES if actions else COMPILER_MINUTES
    if compiler or "play" in args.part:
        # Offline unit runs have no SDK. Exercise the real demo, restricted player and cached
        # compiler assembly here, with the same installed dependencies as the game builds.
        installed = {**env, "HERMRETRO_TEST_PLAYER_ROOT": str(toolchain.resolve())}
        checks = [[sys.executable, "-m", "unittest", "tests.backend.publish.test_discover_local"]]
        receipt = toolchain / "receipts/cli.json"
        if compiler and (
            actions
            or receipt.is_file()
            and json.loads(receipt.read_text()).get("provenance", {}).get("type") == "source-package"
        ):
            checks.append(
                [
                    "node",
                    "--import",
                    "./tests/engine/register.mjs",
                    "--test",
                    "tests/engine/scripts/bundled-compiler.test.mjs",
                ]
            )
        for check in checks:
            result = run(check, env=installed, timeout=90)
            if result.returncode:
                raise AssertionError(
                    tail(result.stdout + result.stderr) + "\nFIX: verify the prepared player and compiler cache."
                )
    folders = [
        f"{name}={shlex.quote(env[name])}"
        for name in ("TMPDIR", "HERMRETRO_DEPS_ROOT", "GB_STUDIO_SETUP_ROOT")
        if env.get(name)
    ]
    # The V2 compiler case runs an art script in the studio's Python sandbox.
    # A plain CI interpreter lacks Pillow. The prepared emulator already has it.
    python = sys.executable
    if compiler and importlib.util.find_spec("PIL") is None:
        python = str(toolchain.absolute() / "toolchain/.local/pyboy-venv/bin/python")
    command = [python, "tests/acceptance/broker_acceptance.py", *args.part]
    rerun = f"cd {shlex.quote(str(ROOT))} && {' '.join(folders)} {shlex.join(command)}"
    (ROOT / "notes" / "evidence" / "broker-acceptance.json").unlink(missing_ok=True)
    try:
        if actions:
            # Forward the suite's structured progress immediately. Keep stdout for the verdict.
            result = subprocess.run(command, cwd=ROOT, text=True, stdout=subprocess.PIPE, env=env, timeout=minutes * 60)
        else:
            result = run(command, env=env, timeout=minutes * 60)
    except OSError as error:
        if env.get("GB_STUDIO_SETUP_ROOT"):
            fix = (
                "point GB_STUDIO_SETUP_ROOT at a complete toolchain or unset it before running "
                "python tools/ci/prepare_toolchain.py."
            )
        else:
            fix = "check the interpreter and run python tools/ci/prepare_toolchain.py to prepare the emulator."
        raise AssertionError(f"could not launch acceptance with {python}: {error}\nFIX: {fix}") from error
    except subprocess.TimeoutExpired as stopped:
        printed = "\n".join(
            tail(output if isinstance(output, str) else (output or b"").decode(errors="replace"), 15)
            for output in (stopped.stdout, stopped.stderr)
        ).strip()
        raise AssertionError(
            f"the acceptance suite did not finish in {minutes} minutes\n{printed}\nFIX: {rerun} and see where it stops"
        )
    passed = sum(line.startswith("PASS ") for line in result.stdout.splitlines())
    failed = [line for line in result.stdout.splitlines() if line.startswith("FAIL ")]
    if result.returncode or failed:
        details = []
        evidence = ROOT / "notes" / "evidence" / "broker-acceptance.json"
        if evidence.is_file():
            for item in json.loads(evidence.read_text()).get("checks", []):
                if not item.get("passed"):
                    details.append(f"{item['id']}: {json.dumps(item.get('detail'), default=str)[:600]}")
        raise AssertionError(
            "\n".join(failed + details) + "\n" + tail(result.stderr or "", 15) + f"\nFIX: {rerun} and read its output"
        )
    return f"{passed} passed"
