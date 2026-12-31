"""First-install smoke test. Build the pinned sample, then check real input and pixels headlessly."""

from __future__ import annotations

import os
import subprocess
import tempfile

from ..system import paths
from . import player_runtime
from .first_run_store import FirstRunError

# The managed interpreter owns PyBoy. Never load it into the Hermes gateway.
_PLAY = """
import io
import sys
from pyboy import PyBoy

game = PyBoy(io.BytesIO(sys.stdin.buffer.read()), window="null", sound_emulated=False)
try:
    game.set_emulation_speed(0)
    game.tick(180, True)
    before = game.screen.image.tobytes()
    game.button_press("right")
    game.tick(10, True)
    pressed = game.screen.image.tobytes()
    game.button_release("right")
    game.tick(10, True)
    if game.screen.image.size != (160, 144) or before == pressed or game.screen.image.tobytes() != before:
        raise SystemExit(1)
finally:
    game.stop(save=False)
"""


def check_game() -> None:
    """Use the tools already admitted by the dependency probes. Keep no project, save or session."""
    try:
        rom = player_runtime.demo_build()
        if not rom:
            raise ValueError("Missing sample")
    except (OSError, ValueError, subprocess.SubprocessError) as exc:
        raise FirstRunError("TEST_BUILD_FAILED", "The test game couldn’t be built.") from exc
    python = paths.toolchain_local().resolve() / "pyboy-venv/bin/python"
    try:
        with tempfile.TemporaryDirectory(prefix="play-") as folder:
            subprocess.run(
                [str(python), "-I", "-B", "-c", _PLAY],
                input=rom,
                cwd=folder,
                env={"HOME": folder, "TMPDIR": folder, "PATH": os.defpath},
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                check=True,
                timeout=15,
            )
    except (OSError, subprocess.SubprocessError) as exc:
        raise FirstRunError("PLAYTEST_FAILED", "The test game didn’t respond to input.") from exc
