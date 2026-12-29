"""Observe live window coordinates and APU activity in both cartridges."""

import sys

from pyboy import PyBoy


def observe(game, key, frames):
    game.button(key, 5)
    positions, sound = [], []
    for i in range(frames):
        game.tick(1, True)
        ram = game.memory
        y = ram[0xFF4A] if ram[0xFF40] & 32 else 144
        if y < 144 and (not positions or positions[-1] != y):
            positions.append(y)
        # An enabled channel can hold a constant level. Look for changing samples.
        raw = game.sound.raw_buffer[: game.sound.raw_buffer_head]
        if len(raw) >= 4 and any(min(side) != max(side) for side in (raw[::2], raw[1::2])):
            sound.append(i)
    return positions, sound


def check(rom):
    game = PyBoy(rom, window="null", sound_emulated=True)
    try:
        game.set_emulation_speed(0)
        game.tick(260, False)
        opening, voice = observe(game, "select", 144)
        assert opening and opening[-1] == 112, opening
        assert len(opening) >= 8 and all(y % 2 == 0 for y in opening), opening
        assert opening == sorted(set(opening), reverse=True), opening
        assert voice and voice[-1] < 126, voice
        closing, _ = observe(game, "a", 104)
        assert len(closing) > len(opening) and closing == sorted(set(closing)), closing
        second, quiet = observe(game, "start", 96)
        assert second == [112] and not quiet, (second, quiet)
    finally:
        game.stop(save=False)


for path in sys.argv[1:]:
    check(path)
