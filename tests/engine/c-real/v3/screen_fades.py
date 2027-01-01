"""Check every shade of a scripted blackout with both hardware palettes."""

import sys
from pathlib import Path

import pyboy


def inspect(color):
    boot = Path(pyboy.__file__).parent / "core" / ("bootrom_cgb.bin" if color else "bootrom_dmg.bin")
    game = pyboy.PyBoy(sys.argv[1], bootrom=str(boot), cgb=color, window="null", sound_emulated=False)
    try:
        game.set_emulation_speed(0)
        game.tick(180, False)
        game.tick(2, True)
        pixels = []
        registers = set()
        for offset in range(100):
            if offset in (4, 50):
                game.button("a" if offset == 4 else "b", 4)
            game.tick(1, True)
            screen = game.screen.image
            pixels.append(screen.getpixel((0, 0))[:3])
            if 30 <= offset < 50:
                assert screen.getpixel((159, 143))[:3] == pixels[-1]
            if not color:
                bg = game.memory[0xFF47]
                assert bg == game.memory[0xFF48] == game.memory[0xFF49]
                registers.add(bg)
        assert pixels[0] != pixels[-1], pixels
        assert len(set(pixels[30:50])) == 1
        assert pixels[40] != pixels[0] and pixels[40] != pixels[-1]
        if color:
            assert pixels[40] == (0, 0, 0)
            assert len(set(pixels)) >= 5
        else:
            assert registers == {0xFF, 0xFE, 0xF9, 0xE4}
    finally:
        game.stop(save=False)


inspect(False)
inspect(True)
