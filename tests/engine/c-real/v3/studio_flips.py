"""Compare displayed pixels before and after replacing a shared pattern on both engines."""

import sys

import numpy as np
from pyboy import PyBoy

from cartridge import boot


def check(game, auto):
    for source_x in (0, 1):
        if source_x:
            game.button("a", 3)
            game.tick(36, False)
        game.tick(2, True)
        row = game.screen.ndarray[:8, :32, :3]
        for index in range(4):
            tile = row[:, index * 8 : index * 8 + 8]
            dots = np.argwhere(np.any(tile != tile[0, 0], axis=2)).tolist()
            x = 7 - source_x if not auto and index & 1 else source_x
            y = 5 if not auto and index & 2 else 2
            assert dots == [[y, x]], (auto, source_x, index, dots)


optimize = sys.argv[3] == "true"
original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(210, False)
    check(original, optimize)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    check(game, optimize)
