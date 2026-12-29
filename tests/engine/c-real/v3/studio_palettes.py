"""Compare the visible playfield and the hardware object palette RAM, including restore."""

import sys
from pyboy import PyBoy
from cartridge import boot


def sprites(game):
    # Read one visible color per object slot, independent of palette packing.
    ram = game.memory
    before = ram[0xFF6A]
    result = set()
    for i in range(8):
        ram[0xFF6A] = i * 8 + 2
        lo = ram[0xFF6B]
        ram[0xFF6A] = i * 8 + 3
        result.add((lo + (ram[0xFF6B] << 8)) & 32767)
    ram[0xFF6A] = before
    return result


def trace(game):
    samples = []
    yellow = 31 + 31 * 32 + 1024
    pink = 31 + 32 + 31 * 1024
    for key in (None, "a", "b"):
        if key:
            game.button(key, 4)
        game.tick(48, True)
        cells = tuple(game.screen.image.getpixel((x, 4))[:3] for x in (4, 12, 20))
        obj = sprites(game)
        assert (yellow in obj, pink in obj) == (key == "a", key == "a"), (key, obj)
        channels = tuple(rgb.index(max(rgb)) for rgb in cells)
        assert channels == ((1, 0, 2) if key == "a" else (0, 0, 0)), (key, cells)
        samples.append(cells)
    assert samples[0] == samples[2], samples
    return samples


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(210, False)
    before = trace(original)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    after = trace(game)
    assert before == after, (before, after)
