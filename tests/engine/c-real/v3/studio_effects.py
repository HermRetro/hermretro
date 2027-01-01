"""Compare hardware sprite positions over each effect with no shared runtime symbols."""

import sys
from itertools import groupby

from pyboy import PyBoy

from cartridge import boot


def oam(game):
    memory = game.memory
    if not memory[0xFF40] & 2:
        return ()
    return tuple(
        sorted(
            (memory[i + 1] - 8, memory[i] - 16)
            for i in range(0xFE00, 0xFEA0, 4)
            if 0 < memory[i] < 160 and 0 < memory[i + 1] < 168
        )
    )


def press(game, key, frames):
    game.button(key, 3)
    views = []
    for _ in range(frames):
        game.tick(1, False)
        views.append(oam(game))
    return views


def trace(game):
    start = oam(game)
    assert len(start) == 2, start
    cues = press(game, "a", 95)
    tops = [min(y for _, y in objects) for objects in cues if len(objects) == 4]
    assert len(tops) > 45 and tops[-1] - min(tops) == 6, (start, tops)
    assert cues[-1] == start
    flicker = press(game, "b", 40)
    assert flicker[-1] == start and any(not frame for frame in flicker)
    flashes = [bool(key) for key, _ in groupby(flicker)]
    split = press(game, "select", 44)
    assert split[-1] == start, split
    offsets = [min(x for x, _ in frame) - start[0][0] for frame in split if frame and frame != start]
    assert min(offsets) == -16 and max(offsets) == 16, offsets
    assert not press(game, "start", 24)[-1]
    assert press(game, "a", 24)[-1] == start
    departure = press(game, "b", 48)
    assert not departure[-1]
    out = [min(x for x, _ in frame) - start[0][0] for frame in departure if frame and frame != start]
    assert min(out) == -16 and max(out) == 16, out
    return start, min(tops), tops[-1], flashes, offsets, out


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(210, False)
    before = trace(original)
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, _):
    after = trace(game)
    assert before == after, (before, after)
