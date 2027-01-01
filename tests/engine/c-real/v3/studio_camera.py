"""Observe the actual scroll, including the resting state after a one-way follow."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game, addresses):
    def view():
        # A HUD actor stays in screen coordinates after both camera moves.
        pieces = sorted(
            game.memory[i + 1] - 8
            for i in range(0xFE00, 0xFEA0, 4)
            if game.memory[i] == 40 and 8 <= game.memory[i + 1] < 40
        )
        assert pieces == [16, 24], pieces
        return tuple(game.memory[n] + 256 * game.memory[n + 1] for n in addresses)

    start = view()
    game.button("a", 4)
    game.tick(72, False)
    return start, view()


source, x, y, rom = sys.argv[1:]
native = PyBoy(source, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(260, False)
    before = trace(native, (int(x), int(y)))
finally:
    native.stop(save=False)
with boot(rom) as (game, symbols):
    after = trace(game, (symbols["camera_x"], symbols["camera_y"]))
assert before == after, (before, after)
