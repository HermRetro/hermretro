"""Power on two independently built games with the same cartridge RAM."""

import sys
from pathlib import Path

import cartridge


def boot(rom, ram, *, write=False):
    with cartridge.boot(rom, ram) as (gb, symbols):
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
        return seen, cartridge.battery(gb)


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
