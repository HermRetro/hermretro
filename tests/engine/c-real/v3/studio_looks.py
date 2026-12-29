"""Use the hardware pieces to distinguish a paused frame from a moving or reverted sprite."""

import sys

from pyboy import PyBoy

from cartridge import boot


def marker(game):
    memory = game.memory
    return sorted(memory[i + 1] - 8 for i in range(0xFE00, 0xFEA0, 4) if memory[i] == 64 and memory[i + 1] > 0)


def trace(game):
    frames = [marker(game)]
    for key in ("a", "b", "start", "select"):
        game.button(key, 4)
        game.tick(36, False)
        frames.append(marker(game))
        game.tick(41, False)
        assert frames[-1] == marker(game), frames
    return frames


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(210, False)
    before = trace(original)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    after = trace(game)
    assert before == after == [[32, 40], [39], [43], [39], [32, 40]], (before, after)
