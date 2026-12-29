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

        def byte(field, offset=0):
            return gb.memory[symbols["hrp_local__" + field] + offset]

        old = "hrp_local__badge_level" in symbols
        score = "badge_level" if old else "badge_rank"
        seen = tuple(byte(field) for field in ("bag_score", "bag_items", "bag_grid", "bag_swap", "badge_score"))
        seen += byte(score) + 256 * byte(score, 1), byte("badge_marks" if old else "badge_medals", 2)
        gb.memory[0] = 0x0A
        gb.memory[0x4000] = 0
        return seen, bytes(gb.memory[0xA000:0xC000])
    finally:
        gb.stop(save=False)


old, new = map(Path, sys.argv[1:])
before, battery = boot(old, bytes(8192), write=True)
assert before == (33, 17, 29, 112, 44, 379, 32), before
after, untouched = boot(new, battery)
# Renamed fields explicitly keep the old identities. A different type,
# array length or unaliased version starts at its own initial value.
assert after == (33, 17, 0, 9, 7, 379, 32), after
assert untouched == battery
back, untouched = boot(old, battery)
assert back == before and untouched == battery
updated, newer = boot(new, battery, write=True)
assert updated == (33, 17, 29, 112, 44, 758, 64) and newer != battery
rolled_back, untouched = boot(old, newer)
assert rolled_back == (33, 17, 0, 0, 6, 758, 64), rolled_back
assert untouched == newer
