"""Pixel checks for effects whose correctness depends on interrupt timing."""

from pathlib import Path

from core import Probe, controller
from regressions import expect, require
from v3 import cartridges


def overlays(probe: Probe, work: Path, toolchain: Path) -> None:
    games = cartridges(work, toolchain, [("overlay", "plain"), ("overlay", "bands")])
    for bands, game in enumerate(games):
        for button, stop in [("-", 21), ("a", 24), ("b", 37), ("select", 6), ("start", 0)]:
            view = probe.run(game, controller(f"-:120 {button}:8 -:40"), render=True)
            view.check()
            left = top = 0 if button == "select" else 16
            for y in range(144):
                bg = 0x0000FF if bands and (y < 24 or 32 <= y < 56) else 0x00FF00
                ink = 0xFF0000 if top <= y < stop else bg
                row = (bg,) * left + (ink,) * (160 - left)
                actual = view.pixels[160 * y : 160 * (y + 1)]
                require(row == actual, f"{game.parent.parent.name} cutoff {stop}, line {y}: {set(actual)}")
    print("V3 clipped ten window frames at exact scanlines with and without scrolling bands.")


def video(probe: Probe, work: Path, toolchain: Path) -> None:
    overlays(probe, work, toolchain)
    still, waves, fade = cartridges(work, toolchain, [("illustration", ""), ("raster", ""), ("fade", "")])
    picture = probe.run(still, controller("-:120 select:10 -:72"), render=True)
    picture.check()
    require(len(set(picture.pixels)) == 288, "Expected all 288 illustration colors")
    for y in range(144):
        start = (y & ~7) * 160
        require(
            picture.pixels[y * 160 : y * 160 + 160] == picture.pixels[start : start + 160],
            f"Band drift at {y}",
        )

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

    steps = "-:140 a:5 -:60"
    pier = probe.run(fade, controller(steps), render=True)
    expect(fade, pier, stage=1, transition_phase=0, overflow=0)
    require(pier.pixels[0] == pier.pixels[-1] == blue, "A partial palette update reached the pier")
    for n in range(8):
        require(pier.pixels[(32 + n * 10) * 160 + 8 + n * 12] == white, f"Stale sprite palette {n}")
    back = probe.run(fade, controller(steps + " b:5 -:60 select:5 -:15 start:5 -:30"), render=True)
    expect(fade, back, stage=0, transition_phase=0, light_level=0, overflow=0)
    require(back.pixels[0] == back.pixels[-1] == red, "Transition lost the active room palette")
    print("V3 swapped rooms and restored lighting under full background and sprite palette load.")
