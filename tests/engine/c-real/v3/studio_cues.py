"""Sample the visible text on each side of a blocking key and a timed pause."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game, slot):
    readings = []
    for key, ticks in [(None, 20), ("b", 20), ("a", 16), (None, 55), ("a", 52)]:
        if key:
            game.button(key, 3)
        game.tick(ticks - 2, False)
        game.tick(2, True)
        if game.memory[slot]:
            readings.append("done")
            continue
        top = game.memory[0xFF4A] + 8
        image = game.screen.ndarray[top : top + 8, :56, :3]
        ink = (image != image[0, 0]).any(axis=2)
        readings.append([i for i in range(1, 6) if ink[:, 8 * i : 8 * i + 8].any()])
    return readings


native = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(210, False)
    before = trace(native, int(sys.argv[2]))
finally:
    native.stop(save=False)
with boot(sys.argv[3]) as (game, symbols):
    after = trace(game, next(v for k, v in symbols.items() if k.startswith("gs_ready_")))
assert before == after == [[1, 2], [1, 2], [1, 2, 3], [1, 2, 3, 4], "done"], (before, after)
