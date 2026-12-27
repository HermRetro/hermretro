"""Replay the showcase cartridges on a second emulator with bus access checks."""

from __future__ import annotations

import json
from pathlib import Path

from core import Probe, controller
from regressions import expect, require
from v3 import cartridges

ROUTES = {
    "starwake": "clear",
    "pocket_circuit": "podium",
    "rustfall": "cool",
    "emberwood": "shrine",
    "glasshouse": "open",
    "after_the_rain": "returning",
}


# These routes reload the visible tile map at a doorway. Rustfall also
# fires through a moving boss and replaces two banks of vents on defeat.
MAX_LATE = {"emberwood": 4, "rustfall": 8}


def showcases(probe: Probe, work: Path, toolchain: Path) -> None:
    games = cartridges(
        work,
        toolchain,
        [(f"showcases/{game}", "") for game in ROUTES],
        plugins={"showcases/glasshouse": ["showcases/local.echo"]},
    )
    for rom in games:
        project = rom.parents[1]
        name = project.name
        index = json.loads((project / "src/baked/index.json").read_text())
        route = index["checks"][ROUTES[name]]
        (step,) = route["steps"]
        # SameBoy counts from the end of its CGB boot ROM. At 56 neutral
        # frames Starwake has completed the same 45 ticks as at PyBoy input.
        keys = controller("-:56 " + step["inputs"])
        run = probe.run(rom, keys, render=True, bounce=False)
        expect(rom, run, **step["expect"])
        expect(rom, run, late=range(MAX_LATE.get(name, 0) + 1), overflow=0, dropped=0)
        # Contact bounce can change a shot or turn by a frame. Validate
        # bus, stack and capacity on this second run regardless of the score.
        expect(rom, probe.run(rom, keys), overflow=0, dropped=0)
        colors = len(set(run.pixels))
        require(colors >= 4, f"{name} ended on a blank screen")
        print(f"V3 {name} passed {run.stats['frames']} frames with {colors} colors and SP >= {run.stats['minSP']:#x}.")
