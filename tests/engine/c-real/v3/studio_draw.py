"""Compare the full pattern at each cell and both hardware text layers."""

import sys

from pyboy import PyBoy

from cartridge import boot


def row(game, bit, x, y, runs):
    memory = game.memory
    lcd = memory[0xFF40]
    table = 0x9C00 if lcd & bit else 0x9800
    tiles = []
    for line, codes in runs:
        for code in codes:
            tile = memory[table + y * 32 + x]
            start = (0x8000 if lcd & 16 or tile >= 128 else 0x9000) + tile * 16
            actual = bytes(memory[start : start + 16])
            expected = bytes(2 * line) + bytes([code, code]) + bytes(14 - 2 * line)
            assert actual == expected, (bit, x, y, tile, actual, expected)
            tiles.append(actual)
            x += 1
    return tiles


def trace(game):
    assert game.memory[0xFF40] & 32 and game.memory[0xFF4A] == 112
    if "cursor" in sys.argv:
        return [row(game, 64, x, y, [(3, codes)]) for x, y, codes in [(7, 2, b"AB"), (3, 1, b"CD"), (3, 2, b"EF")]]
    if "retain" in sys.argv:
        first = row(game, 64, 1, 1, [(3, b"ABCDEF")])
        game.button("a", 3)
        game.tick(95, False)
        return first + row(game, 64, 1, 1, [(3, b"ABXYEF")])
    if "inline" in sys.argv:
        first = row(game, 64, 1, 1, [(5, b"A"), (3, b"B246M"), (5, b"C246")])
        game.button("a", 3)
        game.tick(95, False)
        return first + row(game, 64, 1, 1, [(5, b"D"), (3, b"E0246")])
    return [
        row(game, bit, x, y, [(3, codes)])
        for bit, x, y, codes in [
            (8, 2, 3, b"ABC"),
            (8, 2, 5, b"A246B-007CM"),
            (64, 1, 1, b"XYZ"),
            (64, 1, 2, b"-7D46EM"),
        ]
    ]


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
