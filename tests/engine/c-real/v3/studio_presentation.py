"""Check window position, cutoff and restoration after a white fade on both compiled cartridges."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game, fields):
    output = []
    for button in (None, "a", "b"):
        if button:
            game.button(button, 4)
        game.tick(55, False)
        game.tick(2, True)
        data = game.memory
        x, y, cutoff, faded = (data[address] for address in fields)
        output.append((x, y, cutoff if y < 144 else 144, faded))
        if faded:
            assert (game.screen.ndarray == game.screen.ndarray[0, 0]).all()
    return output


source, rom, *fields = sys.argv[1:]
native = PyBoy(source, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(260, False)
    before = trace(native, list(map(int, fields)))
finally:
    native.stop(save=False)
with boot(rom) as (game, symbols):
    after = trace(game, [symbols[name] for name in ("hr_window_left", "hr_window_top", "hr_window_bottom", "hr_fade")])
assert before == after == [(40, 32, 56, 0), (0, 144, 144, 5), (32, 24, 56, 0)], (before, after)
