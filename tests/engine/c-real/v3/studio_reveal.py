"""Trace an inherited window slide and the gap between two words on both cartridges."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game):
    game.button("select", 3)
    opening = []
    for _ in range(60):
        game.tick(1, True)
        if game.memory[0xFF40] & 32:
            y = game.memory[0xFF4A]
            if 112 <= y < 144 and (not opening or y != opening[-1]):
                opening.append(y)

    game.button("a", 3)
    letters = []
    for _ in range(10):
        game.tick(1, True)
        line = game.screen.ndarray[120:128, 8:48, :3]
        ink = (line != line[0, 0]).any(axis=2)
        letters.append(sum(bool(ink[:, x : x + 8].any()) for x in range(0, 40, 8)))
    game.button("a", 3)
    closing = []
    for _ in range(40):
        game.tick(1, True)
        if game.memory[0xFF40] & 32:
            y = game.memory[0xFF4A]
            if 112 <= y < 144 and (not closing or y != closing[-1]):
                closing.append(y)
    return opening, letters, closing


native = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(240, False)
    original = trace(native)
finally:
    native.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    port = trace(game)
assert original == port, (original, port)
opening, letters, closing = port
assert opening == list(range(142, 111, -2)), opening
assert closing == opening[::-1], closing
assert letters == [1, 1, 2, 2, 3, 4, 4, 4, 4, 4], letters
