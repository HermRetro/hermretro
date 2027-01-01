"""Compare priority and color on the LCD without assuming common tile or palette slot numbers."""

import sys

from pyboy import PyBoy

from cartridge import boot


def capture(game):
    game.tick(2, True)
    memory = game.memory
    assert memory[0xFF40] & 4, "Expected 8x16 objects"
    visible = []
    for address in range(0xFE00, 0xFEA0, 4):
        y, x, _, flags = memory[address : address + 4]
        if 0 < y < 160 and 0 < x < 168:
            visible.append((x - 8, y - 16, flags))
    assert len(visible) == 2, visible
    assert visible[0][2] & 0x90 == 0x90 and visible[1][2] & 0x90 == 0, visible
    assert visible[0][2] & 7 != visible[1][2] & 7, visible
    pixels = game.screen.ndarray
    x, y, _ = visible[1]
    colors = [tuple(int(v) for v in pixels[y + 4, x + dx, :3]) for dx in (1, 5, 9)]
    left, center, right = colors
    assert left[1] > left[0] and center[0] > center[1] and center == right, (colors, visible)
    return [(x, y, flags & 0x90) for x, y, flags in visible]


native = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(210, False)
    before = capture(native)
finally:
    native.stop(save=False)

with boot(sys.argv[2]) as (game, symbols):
    after = capture(game)
    assert before == after, (before, after)
