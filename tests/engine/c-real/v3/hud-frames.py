"""Sweep the time at which a game finishes a frame in both Game Boy modes."""

from pathlib import Path

import pyboy


def check(color):
    boot = Path(pyboy.__file__).parent / "core" / ("bootrom_cgb.bin" if color else "bootrom_dmg.bin")
    gb = pyboy.PyBoy("build/game.gbc", bootrom=str(boot), cgb=color, window="null", sound_emulated=False)
    gb.set_emulation_speed(0)

    def picture():
        # Render consecutive frames so the window line counter advances
        # the same way during calibration and the scanline sweep.
        for _ in range(12):
            gb.tick(1, True)
        return gb.screen.image.tobytes()

    try:
        gb.tick(178, False)
        small = picture()
        gb.button_press("b")
        small_alt = picture()
        gb.button_press("select")
        large_alt = picture()
        gb.button_release("b")
        large = picture()
        expected = {small, small_alt, large, large_alt}
        assert len(expected) == 4

        gb.button_press("a")
        for size in ("full", "single", "changing"):
            seen = dict.fromkeys(expected, 0)
            for frame in range(240):
                if size == "changing" and frame % 8 == 0:
                    gb.button("select", 4)
                gb.tick(1, True)
                image = gb.screen.image.tobytes()
                assert image in expected, (color, size, frame, "mixed HUD scanlines")
                seen[image] += 1
            if size == "full":
                assert min(seen[large], seen[large_alt]) >= 40
                gb.button_release("select")
            elif size == "single":
                assert min(seen[small], seen[small_alt]) >= 40
            else:
                assert min(seen.values()) >= 10
    finally:
        gb.stop(save=False)


if __name__ == "__main__":
    check(True)
    check(False)
