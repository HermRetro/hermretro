"""Read two adjacent 8x8 tiles from both cartridges after the fade has finished."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game):
    game.tick(4, True)
    sample = game.screen.image.crop((0, 0, 16, 8)).convert("RGB")
    assert len(sample.getcolors()) == 8, sample.getcolors()
    return tuple(sample.tobytes())


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(210, False)
    before = trace(original)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    after = trace(game)
    assert before == after, (before[:48], after[:48])
