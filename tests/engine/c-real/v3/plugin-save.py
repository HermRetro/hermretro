"""Power on two independently built games with the same cartridge RAM."""

import sys
from io import BytesIO
from pathlib import Path

from pyboy import PyBoy


def boot(rom, ram, *, write=False):
    symbols = {}
    listing = Path(str(rom) + ".debug/game.sym")
    for line in listing.read_text().splitlines():
        entry = line.split()
        if len(entry) == 2 and entry[0].startswith("00:") and entry[1].startswith("_"):
            symbols[entry[1][1:]] = int(entry[0][3:], 16)
    gb = PyBoy(str(rom), ram_file=BytesIO(ram), window="null", sound_emulated=False)
    try:
        gb.set_emulation_speed(0)
        gb.tick(180, False)
        if write:
            gb.button("a", 4)
            gb.tick(90, False)
        assert gb.memory[symbols["save_ok"]] == 1
        seen = tuple(
            gb.memory[symbols["hrp_local__" + field]]
            for field in ("bag_score", "bag_items", "bag_grid", "bag_swap", "badge_score")
        )
        gb.memory[0] = 0x0A
        gb.memory[0x4000] = 0
        return seen, bytes(gb.memory[0xA000:0xC000])
    finally:
        gb.stop(save=False)


old, new = map(Path, sys.argv[1:])
before, battery = boot(old, bytes(8192), write=True)
assert before == (33, 17, 29, 112, 44), before
after, untouched = boot(new, battery)
# The stable scalar and array survive. The resized array, changed type and
# bumped plugin save version start with their new initial values.
assert after == (33, 17, 0, 9, 7), after
assert untouched == battery
back, untouched = boot(old, battery)
assert back == before and untouched == battery
