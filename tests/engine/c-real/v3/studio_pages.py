"""Compare the window register through two successive page turns and count the visible letters."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game, ready):
    widths = []
    for turn in range(3):
        if turn:
            game.button("a", 3)
        for _ in range(12):
            game.tick(1, True)
            assert game.memory[0xFF4A] == 112 and game.memory[ready] == 0, (turn, game.memory[0xFF4A])
        line = game.screen.ndarray[120:128, 8:40, :3]
        ink = (line != line[0, 0]).any(axis=2)
        widths.append(sum(ink[:, x : x + 8].any() for x in range(0, 32, 8)))
    game.button("a", 3)
    game.tick(50, False)
    assert game.memory[ready] == 1
    return widths


source = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    source.set_emulation_speed(0)
    source.tick(210, False)
    native = trace(source, int(sys.argv[2]))
finally:
    source.stop(save=False)
with boot(sys.argv[3]) as (game, symbols):
    translated = trace(game, next(v for k, v in symbols.items() if k.startswith("gs_ready_")))
assert native == translated == [1, 2, 3], (native, translated)
