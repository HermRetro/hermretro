"""Boot one compiled V3 cartridge with a copy of the battery and its own linker symbols."""

from contextlib import contextmanager
from io import BytesIO
from pathlib import Path

from pyboy import PyBoy


@contextmanager
def boot(rom, ram=bytes(8192)):
    symbols = {}
    listing = Path(str(rom) + ".debug/game.sym")
    for line in listing.read_text().splitlines():
        entry = line.split()
        if len(entry) == 2 and entry[0].startswith("00:") and entry[1].startswith("_"):
            symbols[entry[1][1:]] = int(entry[0][3:], 16)
    game = PyBoy(str(rom), ram_file=BytesIO(ram), window="null", sound_emulated=False)
    try:
        game.set_emulation_speed(0)
        game.tick(180, False)
        yield game, symbols
    finally:
        game.stop(save=False)


def battery(game):
    game.memory[0] = 0x0A
    game.memory[0x4000] = 0
    return bytes(game.memory[0xA000:0xC000])
