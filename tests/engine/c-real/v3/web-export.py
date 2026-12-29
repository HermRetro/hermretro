"""Run the installed offline renderer against a real compiler runtime in the acceptance fixture."""

import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4]))
from backend.publish.gateway.web_export import render
from backend.toolchain.player_runtime import verified

rom, destination = map(Path, sys.argv[1:])
setup = Path(os.environ["GB_STUDIO_TOOLCHAIN_ROOT"]).parent
_, runtime = verified(setup)
assert runtime, f"Missing verified player runtime under {setup}"
destination.write_bytes(render(rom.read_bytes(), runtime, "Lane", "acceptance", ""))
