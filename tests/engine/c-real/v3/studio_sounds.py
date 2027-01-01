"""Read live sound registers and mixer output on the original and converted cartridges."""

import sys

from pyboy import PyBoy


def effects(rom):
    game = PyBoy(rom, window="null", sound_emulated=True)
    try:
        game.set_emulation_speed(0)
        game.tick(210, False)
        for button, envelope, noise in (
            ("a", 0xF2, 0x2F),
            ("b", 0xF2, 0x28),
            ("select", 0xF2, 0x13),
            ("start", 0xF0, None),
        ):
            game.button(button, 4)
            game.tick(6, False)
            target = 0xFF12 if noise is None else 0xFF21
            assert game.memory[target] == envelope, (button, game.memory[target])
            if noise is not None:
                assert game.memory[0xFF22] == noise, (button, game.memory[0xFF22])
            assert game.sound.ndarray.std() > 0, button
            game.tick(32, False)
            assert game.sound.ndarray.std() == 0, (button, game.sound.ndarray.std())
    finally:
        game.stop(save=False)


for cartridge in sys.argv[1:]:
    effects(cartridge)
