"""Sample every rendered frame across a full palette change, including the map swap."""

import sys
from pathlib import Path

import pyboy


def color_trace(gb):
    heights = []
    for frame in range(48):
        if frame == 0:
            gb.button_press("a")
        if frame == 4:
            gb.button_release("a")
        gb.tick(1, True)
        screen = gb.screen.image
        colors = {screen.getpixel((x, y))[:3] for y in range(144) for x in (0, 159)}
        assert len(colors) == 1, (frame, "mid-frame background change", colors)
        red, green, blue = colors.pop()
        assert green == 0 and (not red or not blue), (frame, red, green, blue)
        heights.append(red - blue)
        for n in range(8):
            rgb = screen.getpixel((8 + n * 12, 32 + n * 10))[:3]
            assert rgb == (red + blue,) * 3, (frame, n, rgb, red, blue)
    assert heights == sorted(heights, reverse=True), heights
    assert len(set(heights)) == 17 and 0 in heights, heights


def monochrome_trace(gb):
    values = {gb.memory[0xFF47]}
    gb.button_press("a")
    for frame in range(96):
        if frame == 4:
            gb.button_release("a")
        gb.tick(1, True)
        bg = gb.memory[0xFF47]
        assert bg == gb.memory[0xFF48] == gb.memory[0xFF49]
        values.add(bg)
    assert values == {0xFF, 0xFE, 0xF9, 0xE4}, values
    assert bg == 0xE4


def main():
    color = sys.argv[1] == "color"
    boot = Path(pyboy.__file__).parent / "core" / ("bootrom_cgb.bin" if color else "bootrom_dmg.bin")
    gb = pyboy.PyBoy("build/game.gbc", bootrom=str(boot), cgb=color, window="null", sound_emulated=False)
    gb.set_emulation_speed(0)
    try:
        gb.tick(160, True)
        if color:
            color_trace(gb)
        else:
            monochrome_trace(gb)
    finally:
        gb.stop(save=False)


if __name__ == "__main__":
    main()
