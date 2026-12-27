"""Pixel checks for effects whose correctness depends on interrupt timing."""

from pathlib import Path

from core import Probe, controller
from regressions import require
from v3 import cartridges


def video(probe: Probe, work: Path, toolchain: Path) -> None:
    still, waves = cartridges(work, toolchain, [("illustration", ""), ("raster", "")])
    picture = probe.run(still, controller("-:120 select:10 -:72"), render=True)
    picture.check()
    require(len(set(picture.pixels)) == 288, "Expected all 288 illustration colors")
    for y in range(144):
        start = (y & ~7) * 160
        require(picture.pixels[y * 160 : y * 160 + 160] == picture.pixels[start : start + 160], f"Band drift at {y}")

    backdrop = probe.run(waves, controller("-:120 a:8 -:40"), render=True)
    backdrop.check()
    red, green, blue, white = 0xFF0000, 0x00FF00, 0x0000FF, 0xFFFFFF
    waves_seen = set()
    for y in range(136):
        row = backdrop.pixels[y * 160 : y * 160 + 160]
        if y < 24:
            expected = ((blue,) * 8 + (red,) * 8) * 10
        elif 64 <= y < 88:
            expected = ((red, blue, white)[(y - 64) // 8],) * 160
        elif 96 <= y < 120:
            require(set(row) == {red, blue}, f"Ripple corruption at {y}")
            waves_seen.add(row)
            continue
        else:
            expected = (green,) * 160
        require(row == expected, f"Unexpected raster pixels at y={y}, first 16 {row[:16]}")
    require(len(waves_seen) >= 3, "Expected at least three ripple offsets")
    print("V3 displayed 288 colors, an offset skyline, a reflection and animated ripple bands.")
