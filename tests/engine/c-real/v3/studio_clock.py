"""Measure actual hardware sprite changes independently of each ROM's boot time."""

import sys
from itertools import pairwise

from pyboy import PyBoy

from cartridge import boot


def trace(game, frames):
    rows = []
    for _ in range(frames):
        game.tick(1, False)
        pieces = {game.memory[i]: game.memory[i + 1] - 8 for i in range(0xFE00, 0xFEA0, 4)}
        rows.append(tuple(pieces.get(y) for y in (32, 48, 72)))
    return rows


def changes(rows, column):
    return [i for i in range(1, len(rows)) if rows[i][column] != rows[i - 1][column]]


def check(game, clock):
    # Start at the same scene update, independently of how long boot took.
    for _ in range(270):
        if game.memory[clock] == 144:
            break
        game.tick(1, False)
    else:
        raise AssertionError("scene clock did not advance")
    resting = trace(game, 320)
    game.button("a", 4)
    game.tick(24, False)
    ringing = trace(game, 160)
    game.button("b", 4)
    game.tick(24, False)
    stopped = trace(game, 300)
    for rows in (resting, ringing, stopped):
        assert {r[1] for r in rows} == {32}, changes(rows, 1)
        cycle = {r[0] for r in rows}
        assert cycle == {32, None, 36, 38}, cycle
    assert {r[2] for r in resting} == {32}
    assert len({r[2] for r in stopped}) == 1
    times = changes(ringing, 0)
    assert times == changes(ringing, 2), (times, changes(ringing, 2))
    gaps = [b - a for a, b in pairwise(times)]
    assert len(gaps) >= 38 and set(gaps) == {2, 6}, gaps
    assert all(a != b for a, b in pairwise(gaps)), gaps
    assert game.memory[0xFF4A] < 144, "The message should still be open"
    return resting, ringing, stopped


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(180, False)
    before = check(original, int(sys.argv[3]))
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (cartridge, symbols):
    after = check(cartridge, symbols["hr_clip_tick"])
for period, left, right in zip(("idle", "ring", "text"), before, after, strict=True):
    errors = [(i, a, b) for i, (a, b) in enumerate(zip(left, right, strict=True)) if a != b]
    assert not errors, (period, len(errors), errors[:10])
