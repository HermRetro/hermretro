"""Compare a marked tile on the player through two full jumps, frame by frame."""

import sys

from pyboy import PyBoy

from cartridge import boot


def visible(game):
    data = game.memory
    pieces = [(data[i + 1] - 8, data[i] - 16) for i in range(0xFE00, 0xFEA0, 4) if 0 < data[i] < 160]
    assert len(pieces) == 1, pieces
    return pieces[0]


def jumps(game):
    traces = []
    for direction in ("right", "left"):
        game.button(direction, 3)
        game.tick(30, False)
        frames = [visible(game)]
        game.button("a", 16)
        for _ in range(52):
            game.tick(1, False)
            frames.append(visible(game))
        traces.append(frames)
    return traces


source, rom, kind = sys.argv[1:]
native = PyBoy(source, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(230, False)
    before = jumps(native)
finally:
    native.stop(save=False)
with boot(rom) as (game, _):
    after = jumps(game)
for direction, (a, b) in enumerate(zip(before, after, strict=True)):
    changes = [(i, x, y) for i, (x, y) in enumerate(zip(a, b, strict=True)) if x != y]
    assert not changes, (kind, direction, changes[:6])
    assert a[0] == a[-1] and a[0][1] == 64, (a[0], a[-1])
    airborne = {x - a[0][0] for x, y in a if y < 64}
    expected = -2 if direction and kind == "platform_player" else 2
    assert airborne == {expected}, (direction, airborne, a)
