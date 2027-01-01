"""Compare application output, independent of the two engines' sprite layout in OAM."""

import sys

from pyboy import PyBoy

from cartridge import boot


def visible(game):
    game.tick(2, True)
    pixels = game.screen.ndarray
    background = pixels[0, 0, :3]
    return {(x, y) for y in range(144) for x in range(160) if (pixels[y, x, :3] != background).any()}


def bounds(points):
    xs, ys = zip(*points, strict=True)
    return min(xs), min(ys), max(xs), max(ys), len(points)


def trace(game, field):
    start = visible(game)
    assert start
    game.button("right", 3)
    game.tick(30, False)
    end = visible(game)
    assert start != end
    return game.memory[field] + 256 * game.memory[field + 1], start, end


def memory(game, addresses):
    return [game.memory[field] + 256 * game.memory[field + 1] for field in addresses]


original, address, imported, *fields = sys.argv[1:]
native = PyBoy(original, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(210, False)
    if fields:
        before = memory(native, [int(address) + i * 2 for i in range(len(fields))])
    else:
        before = trace(native, int(address))
finally:
    native.stop(save=False)

with boot(imported) as (game, symbols):
    if fields:
        slots = [next(v for k, v in symbols.items() if k.startswith(f"gs_{name}_")) for name in fields]
        after = memory(game, slots)
        assert before == after, dict(zip(fields, zip(before, after, strict=True), strict=True))
        sys.exit()
    after = trace(game, next(v for k, v in symbols.items() if k.startswith("gs_pears_")))

assert before[0] == after[0] == 24, (before[0], after[0])
for expected, actual in zip(before[1:], after[1:], strict=True):
    assert expected == actual, (bounds(expected), bounds(actual), sorted(expected ^ actual)[:10])
