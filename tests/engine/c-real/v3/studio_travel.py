"""Compare room positions and every shade of the trip out and back."""

import sys
from itertools import groupby

from pyboy import PyBoy

from cartridge import boot


def travel(game, timer, read_x):
    visits = [read_x()]
    fades = []
    for button in ("a", "b"):
        game.button(button, 4)
        levels = []
        for _ in range(100):
            game.tick(1, False)
            levels.append(game.memory[timer])
        fades.append([(level, len(list(values))) for level, values in groupby(levels)])
        visits.append(read_x())
    return visits, fades


source, rom, timer, x, speed = sys.argv[1:]
native = PyBoy(source, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(210, False)
    before = travel(native, int(timer), lambda: (native.memory[int(x)] | native.memory[int(x) + 1] << 8) // 32)
finally:
    native.stop(save=False)
with boot(rom) as (game, symbols):
    after = travel(game, symbols["hr_fade"], lambda: game.memory[symbols["anchor"]])
assert before[0] == after[0] == [72, 40, 72], (before, after)
for first, second in zip(before[1], after[1], strict=True):
    expected = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0] if int(speed) else [0]
    assert [r[0] for r in first] == [r[0] for r in second] == expected, (before, after)
    if int(speed):
        assert first[1:5] == second[1:5] and first[6:-1] == second[6:-1], (before, after)
