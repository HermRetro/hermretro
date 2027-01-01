"""Drive both compilers' menus. Compare the visible window, portrait ink and all five result slots."""

import sys

from pyboy import PyBoy

from cartridge import boot


def trace(game, slots, windows):
    # Both top windows begin one scanline before the first visible row in PyBoy.
    origin = -1
    data = game.memory
    positions = []
    for key in (None, "b", "a", "right", "a", "right", "down", "a", "b", "select"):
        if key:
            game.button(key, 4)
        game.tick(78 if key != "select" else 170, False)
        game.tick(2, True)
        if key is None:
            frame = game.screen.ndarray
            background = frame[1, 1]
            dark = (frame != background).any(axis=2)
            portrait = {(x, y) for y in range(16) for x in range(16) if dark[origin + 8 + y, 8 + x]}
            assert portrait == {(x, y) for y in range(16) for x in range(16) if x == y or 3 <= x < 6 and y < 10}, (
                sorted(portrait)
            )
            edges = [row for row in range(32 + origin) if dark[row, :].all()]
            assert edges == [origin + 3, origin + 28], edges
        positions.append(tuple(data[v] for v in windows))
    return positions, tuple(data[v] + 256 * data[v + 1] for v in slots)


source, rom, memory, x, y, *names = sys.argv[1:]
native = PyBoy(source, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(260, False)
    before = trace(native, [int(memory) + i * 2 for i in range(len(names))], [int(x), int(y)])
finally:
    native.stop(save=False)
with boot(rom) as (game, symbols):
    fields = [next(value for key, value in symbols.items() if key.startswith(f"gs_{name}_")) for name in names]
    after = trace(game, fields, [symbols[k] for k in ("hr_window_left", "hr_window_top")])
assert before == after, (before, after)
assert after[1] == (1, 3, 0, 0, 1), after
