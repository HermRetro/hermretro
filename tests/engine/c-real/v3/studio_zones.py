"""Check whole-body trigger selection, confirmation and overlap order on both cartridges."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game, slots):
    data = game.memory
    result = []
    route = [(None, 0), ("a", 3), ("a", 3), ("right", 40), ("a", 3)]
    if cursor:
        # A visible actor over the wide target takes precedence.
        route.extend([("left", 68), ("a", 3)])
    for button, duration in route:
        if button:
            game.button(button, duration)
        game.tick(duration + 32, False)
        values = [data[i] + 256 * data[i + 1] for i in slots]
        result.append(values)
        if cursor and button is None:
            # The tip is left of the narrow strip, but the cursor body overlaps
            # it, so the tile for the hover frame moves five pixels right.
            positions = [(data[i + 1] - 8, data[i] - 16) for i in range(0xFE00, 0xFEA0, 4) if data[i]]
            assert (77, 64) in positions, positions
    return result


rom, address, converted, style = sys.argv[1:]
cursor = style == "POINTNCLICK"
names = ["first", "second", "depart"]
source = PyBoy(rom, window="null", sound_emulated=False)
try:
    source.set_emulation_speed(0)
    source.tick(220, False)
    native = trace(source, [int(address) + 2 * i for i in range(len(names))])
finally:
    source.stop(save=False)
with boot(converted) as (game, symbols):
    v3 = trace(game, [next(v for k, v in symbols.items() if k.startswith("gs_" + name + "_")) for name in names])
if cursor:
    expected = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 0, 0], [2, 1, 0], [2, 1, 0], [2, 1, 1]]
else:
    expected = [[1, 0, 0]] * 3 + [[1, 1, 1]] * 2
assert native == v3 == expected, (native, v3, expected)
