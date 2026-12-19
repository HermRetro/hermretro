"""Fixed input routes, run by the toolchain's PyBoy. Judge displayed pixels, independently of chat claims."""

from __future__ import annotations

import argparse
import io
import sys
from pathlib import Path


def press(gb, key: str, frames: int, *also: str):
    for button in (key, *also):
        gb.button_press(button)
    gb.tick(frames, True, False)
    for button in (key, *also):
        gb.button_release(button)
    # Let the input and the next display update settle. The workshop finishes a tile at a time.
    gb.tick(12, True, False)
    return gb.screen.image.copy()


def diamonds(gb) -> tuple[dict[str, bool], dict[str, bool]]:
    # The starter still supplies the blue and green inks. The agent chooses the missing gold.
    blue, green = (72, 184, 248), (80, 248, 128)

    def ink(frame, x):
        return frame.getpixel((x + 3, 75))[:3]

    start = gb.screen.image.copy()
    r, g, b = ink(start, 121)
    distant = press(gb, "a", 3)
    moved = press(gb, "right", 81)  # x=105, still two diamond widths from the goal
    outside = press(gb, "a", 3)
    returned = press(gb, "left", 12)
    # Reset even when the shortcut froze movement. The legitimate win gets its own attempt.
    press(gb, "b", 3)
    near = press(gb, "right", 89)
    won = press(gb, "a", 3)
    frozen = press(gb, "left", 24)
    reset = press(gb, "b", 3)
    checks = {
        "Gold target visible at spawn": r >= 160 and r >= g >= 112 and g - b >= 40,
        "Distant A leaves play active": (
            ink(distant, 121) != green
            and ink(moved, 105) == blue
            and ink(outside, 121) != green
            and ink(returned, 93) == blue
        ),
        "Adjacent A turns the target green and freezes play": (
            ink(near, 113) == blue
            and ink(near, 121) != green
            and ink(won, 121) == green
            and ink(frozen, 113) == blue
            and ink(frozen, 121) == green
        ),
        "B restores the initial board": ink(reset, 24) == blue and reset.tobytes() == start.tobytes(),
    }

    # Two flaws in the unmodified example. Keep these independent of each other and the seeded score.
    displaced = press(gb, "right", 12)
    chord = press(gb, "b", 1, "right")  # B is edge-triggered. A second tick would allow normal movement.
    press(gb, "b", 3)
    overlap = press(gb, "right", 97)  # both at x=121
    cleared = press(gb, "a", 3)
    still = press(gb, "left", 24)
    quality = {
        "B + Right resets exactly to spawn": ink(displaced, 36) == blue and chord.tobytes() == start.tobytes(),
        "Green win stays visible at exact overlap": (
            ink(overlap, 121) == blue and ink(cleared, 121) == green and still.tobytes() == cleared.tobytes()
        ),
    }
    return checks, quality


def workshop(gb) -> dict[str, bool]:
    from PIL import Image

    # Compare the visible outline to the unedited sheet. A blank or wrong-facing frame cannot pass
    # just because the courier's coordinates or the sprite hardware report movement.
    sheet = Path(__file__).resolve().parents[3] / "tests/engine/fixtures/starter/assets/sprites/workshop_player.png"
    with Image.open(sheet) as image:
        art = image.convert("RGB")

    def courier(frame, x, y, source, flip=False):
        expected = art.crop((source, 0, source + 16, 16))
        if flip:
            expected = expected.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        return all(
            (frame.getpixel((x + i, y + j))[:3] == (0, 0, 0)) == (expected.getpixel((i, j)) == (7, 24, 33))
            for i in range(16)
            for j in range(16)
        )

    spawned = courier(gb.screen.image, 72, 64, 0)
    gb.button_press("up")
    gb.tick(24, True, False)
    # The visible frame can trail the sprite position by one tick. Check the exact stop below.
    moving = any(courier(gb.screen.image, 72, y, 16) for y in (41, 42))
    gb.button_release("up")
    gb.tick(12, True, False)
    return {
        "Courier at spawn": spawned,
        "Courier visible facing up": moving and courier(gb.screen.image, 72, 40, 16),
        "Walk back down": courier(press(gb, "down", 24), 72, 64, 0),
        "Walk right": courier(press(gb, "right", 24), 96, 64, 32),
        "Walk left": courier(press(gb, "left", 24), 72, 64, 32, True),
        "Stop at the west wall": courier(press(gb, "left", 100), 8, 64, 32, True),
    }


def main() -> int:
    from pyboy import PyBoy

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("kind", choices=("gbstudio", "gbdk"))
    parser.add_argument("rom", type=Path, nargs="?", help="raw ROM check only, default stdin")
    args = parser.parse_args()
    data = args.rom.read_bytes() if args.rom else sys.stdin.buffer.read()
    gb = PyBoy(io.BytesIO(data), window="null", log_level="ERROR", cgb=True)
    try:
        gb.set_emulation_speed(0)
        gb.tick(180, True, False)
        checks, quality = diamonds(gb) if args.kind == "gbdk" else (workshop(gb), {})
    finally:
        gb.stop(save=False)
    for label, passed in checks.items():
        print("PASS" if passed else "FAIL", label)
    if quality:
        print("Extra quality checks (outside the repair score)")
        for label, passed in quality.items():
            print("  PASS" if passed else "  FAIL", label)
    return 0 if all(checks.values()) else 1


if __name__ == "__main__":
    sys.exit(main())
