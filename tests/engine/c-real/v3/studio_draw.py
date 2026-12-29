"""Compare the full pattern at each cell and both hardware text layers."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game):
    memory = game.memory
    lcd = memory[0xFF40]
    layers = []
    for bit, x, y, codes in [
        (8, 2, 3, b"ABC"),
        (8, 2, 5, b"A246B-007CM"),
        (64, 1, 1, b"XYZ"),
        (64, 1, 2, b"-7D46EM"),
    ]:
        table = 0x9C00 if lcd & bit else 0x9800
        for column, code in enumerate(codes, x):
            tile = memory[table + y * 32 + column]
            start = (0x8000 if lcd & 16 or tile >= 128 else 0x9000) + tile * 16
            actual = bytes(memory[start : start + 16])
            expected = bytes(6) + bytes([code, code]) + bytes(8)
            assert actual == expected, (bit, column, y, tile, actual, expected)
            layers.append(actual)
    assert lcd & 32 and memory[0xFF4A] == 112
    return layers


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(230, False)
    before = trace(original)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    game.tick(80, False)
    assert before == trace(game)
