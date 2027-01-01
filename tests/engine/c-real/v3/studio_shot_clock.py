"""Read three independent projectile tracks after the same scene update on both ROMs."""

import sys

from pyboy import PyBoy

from cartridge import boot


def positions(game, clock):
    for _ in range(270):
        if game.memory[clock] == 147:
            break
        game.tick(1, False)
    else:
        raise AssertionError("scene timer did not reach launch")
    game.button("a", 4)
    # The entry fade can hold the same frame for several video refreshes.
    moves = []
    for _ in range(320):
        game.tick(1, False)
        if game.memory[clock] != (171 + len(moves)) & 255:
            continue
        pieces = sorted(
            game.memory[i + 1] - 8
            for i in range(0xFE00, 0xFEA0, 4)
            if 0 < game.memory[i] < 160 and game.memory[i + 1] > 92
        )
        assert len(pieces) == 3, pieces
        moves.append(tuple(pieces))
        if len(moves) == 188:
            return moves
    raise AssertionError(("missing projectile update", len(moves)))


original = PyBoy(sys.argv[1], window="null", sound_emulated=False)
try:
    original.set_emulation_speed(0)
    original.tick(180, False)
    before = positions(original, int(sys.argv[3]))
finally:
    original.stop(save=False)
with boot(sys.argv[2]) as (game, symbols):
    after = positions(game, symbols["hr_clip_tick"])
errors = [(i, a, b) for i, (a, b) in enumerate(zip(before, after, strict=True)) if a != b]
assert not errors, (len(errors), errors[:6])
assert {p[0] for p in before} == {92}, set(before)
assert len({p[1] for p in before}) == 3 and len({p[2] for p in before}) == 2, set(before)
