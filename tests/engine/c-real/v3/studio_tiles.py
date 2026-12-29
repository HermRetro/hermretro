"""Read both bitplanes in VRAM, independent of the engines' pattern numbers."""

import sys

from pyboy import PyBoy

from cartridge import boot


def pattern(game, x, y):
    memory = game.memory
    lcd = memory[0xFF40]
    table = 0x9C00 if lcd & 8 else 0x9800
    tile = memory[table + 32 * y + x]
    base = 0x8000 if lcd & 16 or tile >= 128 else 0x9000
    lo, hi = memory[base + 16 * tile + 4 : base + 16 * tile + 6]
    assert lo == hi, (x, y, lo, hi)
    return lo


def trace(game):
    frames = []
    for expected in [(31, 32, 33, 34), (65, 66, 69, 70), (67, 68, 71, 72), (65, 66, 69, 70)]:
        if frames:
            game.button("a", 3)
            game.tick(36, False)
        assert pattern(game, 7, 4) == 69
        assert pattern(game, 0, 0) == 0
        for left in (2, 12):
            actual = tuple(pattern(game, left + i % 2, 2 + i // 2) for i in range(4))
            assert actual == expected, (actual, expected)
        frames.append(actual)
    return frames


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(210, False)
    before = trace(original)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    assert before == trace(game)
