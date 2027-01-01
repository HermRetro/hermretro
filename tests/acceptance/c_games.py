"""A game written in C, built by the toolchain's real GBDK and played in its PyBoy, its pictures made C by its png2asset
and its variables read by name, and the C skill's pieces and sample game built and played: the engine tests that need
them. Run the real suites listed below with the acceptance toolchain."""

from __future__ import annotations

import os
import re
import subprocess
from pathlib import Path

from backend.system import paths

ROOT = Path(__file__).resolve().parents[2]
TESTS = [
    "tests/engine/c-real/c-game-real.test.mjs",
    "tests/engine/c-real/c-art-real.test.mjs",
    "tests/engine/c-real/c-memory-real.test.mjs",
    "tests/engine/c-real/c-v2-real.test.mjs",
    "tests/engine/c-real/c-studio-real.test.mjs",
    "tests/engine/c-real/c-picture-real.test.mjs",
    "tests/engine/c-real/c-symbols-real.test.mjs",
    "tests/engine/c-real/c-trials-real.test.mjs",
    "tests/engine/c-real/c-pieces-real.test.mjs",
    "tests/engine/c-real/c-pieces-pixel-art-real.test.mjs",
    "tests/engine/c-real/c-motion-real.test.mjs",
    "tests/engine/c-real/c-gameplay-real.test.mjs",
    "tests/engine/c-real/c-entities-real.test.mjs",
    "tests/engine/c-real/c-presentation-real.test.mjs",
    "tests/engine/c-real/c-pieces-sprites-real.test.mjs",
    "tests/engine/c-real/c-pieces-clip-real.test.mjs",
    "tests/engine/c-real/c-pieces-map-real.test.mjs",
    "tests/engine/c-real/c-pieces-data-real.test.mjs",
    "tests/engine/c-real/c-sample-game-real.test.mjs",
]
# These are whole Node runs. Each cartridge test still has its own five-minute
# deadline. CG3 builds both the source Studio cartridge and its V3 translation.
SUITE_MINUTES = {"CG1": 15, "CG2": 35, "CG3": 40}
# The Apple rehearsal was still completing runtime cartridges at 35 minutes.
# All three groups share the broker's 85-minute deadline on Actions.
CI_SUITE_MINUTES = {**SUITE_MINUTES, "CG2": 50, "CG3": 45}
ENGINE_PACKAGES = ROOT / "tools" / "npm" / "node_modules"


def first_error(output: str) -> list[str]:
    """The first error the run printed, as its first lines: a failed assertion, or a test file that would not load."""
    lines = output.splitlines()
    start = next((index for index, line in enumerate(lines) if re.match(r"\s*\w*Error\b", line)), len(lines))
    return [line.strip() for line in lines[start : start + 5]]


def check_c_build(suite):
    _run_compiler_cases(
        suite,
        "CG1",
        "A C game builds with the real GBDK: the starter boots and moves, banks, saves, assembly, INCBIN, errors; a "
        "bank or work RAM overfilled fails and a link failure names its cause; its pictures made C show as drawn, "
        "banked or wide; its variables are read by name; the C skill's pieces each do what they say, and its sample "
        "game plays through a win, a loss and a retry",
        TESTS,
    )
    # Native Studio comparisons compile both projects. Keep their own
    # diagnostics and timeout as the cartridge suites grow.
    runtime, studio = [], []
    for path in sorted(ROOT.glob("tests/engine/c-real/c-v3-*.test.mjs")):
        group = studio if path.name.startswith("c-v3-studio-") else runtime
        group.append(path.relative_to(ROOT).as_posix())
    if not runtime or not studio:
        raise AssertionError("Missing V3 runtime or Studio compatibility suites")
    _run_compiler_cases(
        suite,
        "CG2",
        "V3 games, installed plugin recipes and guide examples compile, boot and pass recorded ROM checks",
        runtime,
    )
    _run_compiler_cases(
        suite,
        "CG3",
        "GB Studio projects import into V3 and pass cartridge comparisons and regression checks",
        studio,
    )


def _run_compiler_cases(suite, case, description, tests):
    toolchain = paths.setup_root() / "toolchain"
    command = [
        suite.node,
        "--import",
        "./tests/engine/register.mjs",
        "--test",
        "--test-reporter=spec",
        "--test-timeout=300000",
        *tests,
    ]
    limits = CI_SUITE_MINUTES if os.getenv("GITHUB_ACTIONS") == "true" else SUITE_MINUTES
    minutes = limits[case]
    try:
        done = subprocess.run(
            command,
            cwd=ROOT,
            env={**os.environ, "GB_STUDIO_TOOLCHAIN_ROOT": str(toolchain)},
            capture_output=True,
            text=True,
            timeout=minutes * 60,
        )
    except subprocess.TimeoutExpired as error:
        # TimeoutExpired keeps partial output as bytes even in text mode.
        lines = (error.stdout or b"").decode(errors="replace").splitlines()
        recent = "\n".join(line[:300] for line in lines[-8:])
        raise AssertionError(f"{case} exceeded {minutes} minutes. Last compiler results:\n{recent}") from error
    output = done.stdout + done.stderr
    counts = {key: int(value) for key, value in re.findall(r"^ℹ (pass|fail|skipped) (\d+)$", output, re.M)}
    suite.check(
        case,
        description,
        done.returncode == 0 and counts.get("pass", 0) > 0 and counts.get("skipped", 0) == 0,
        toolchain=str(toolchain),
        counts=counts,
        failed=[line.strip() for line in output.splitlines() if line.lstrip().startswith("✖")][:20],
        error=first_error(output),
        skipped=[line.strip() for line in output.splitlines() if "# SKIP" in line or "﹣" in line][:5],
        fix="python tools/dev setup (the packages in tools/npm are not installed)"
        if not ENGINE_PACKAGES.is_dir()
        else f"GB_STUDIO_TOOLCHAIN_ROOT={toolchain} node --import ./tests/engine/register.mjs --test {' '.join(tests)}",
    )
