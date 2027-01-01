"""Probe the exact first and last visible scanline with each boot ROM."""

from pathlib import Path

import pyboy


def verify(color):
    boot = Path(pyboy.__file__).parent / "core" / ("bootrom_cgb.bin" if color else "bootrom_dmg.bin")
    gb = pyboy.PyBoy("build/game.gbc", bootrom=str(boot), cgb=color, window="null", sound_emulated=False)
    gb.set_emulation_speed(0)
    try:
        gb.tick(180, True)
        blank = gb.screen.image.getpixel((0, 0))
        for key, top, stop in [(None, 28, 41), ("a", 0, 6), ("b", 0, 0), ("select", 56, 72)]:
            if key:
                gb.button(key, 5)
                gb.tick(24, True)
            for _ in range(6):
                gb.tick(1, True)
                screen = gb.screen.image
                lines = [y for y in range(144) if screen.getpixel((120, y)) != blank]
                assert lines == list(range(top, stop)), (color, key, lines)
    finally:
        gb.stop(save=False)


if __name__ == "__main__":
    verify(True)
    verify(False)
