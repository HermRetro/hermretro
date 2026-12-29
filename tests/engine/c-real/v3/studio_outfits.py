"""Compare visible pieces across room, sprite sheet and controller state changes."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game):
    data = game.memory
    frames = []
    for button in [None, "a", "b", "select"]:
        if button:
            game.button(button, 4)
        game.tick(132, False)
        poses = [(data[i + 1] - 8, data[i] - 16) for i in range(0xFE00, 0xFEA0, 4)]
        frames.append(sorted((x, y) for x, y in poses if 0 <= x < 160 and 0 <= y < 144))
    return frames


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(150, False)
    before = trace(original)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    after = trace(game)
start = [(72, 64), (80, 64)]
if sys.argv[3:] == ["poses"]:
    expected = [start, [(76, 64)], start, [(79, 64)]]
else:
    expected = [start, [(41, 42)], [(40, 40), (48, 40)], start]
assert before == after == expected, (before, after)
