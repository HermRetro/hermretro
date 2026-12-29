"""Drive both cartridges from rest and compare the controllers' signed rates and run stages."""

import sys

from pyboy import PyBoy

from cartridge import boot


def signed(game, address):
    value = game.memory[address] | game.memory[address + 1] << 8
    return value - 65536 if value & 32768 else value


def trace(game, mode, entry, pad, read):
    if mode == "adventure":
        route = [("right", 6), ("right up", 5), ("up", 5), ("", 5), ("left", 6), ("", 5)]
    elif mode == "adventure-run":
        route = [("right a", 12), ("right", 3), ("", 5), ("up b", 6), ("", 3)]
    else:
        route = [("right b", 8), ("left b", 8), ("", 4)]
    # Compare completed updates, regardless of which instruction happens
    # to be running at vblank. Ignore only idle updates before the first press.
    samples = []

    def capture(_):
        keys = game.memory[pad]
        if keys or samples:
            samples.append((keys, *read()))

    game.hook_register(0, entry, capture, None)
    held = set()
    for buttons, ticks in route:
        active = set(buttons.split())
        for button in sorted(held - active):
            game.button_release(button)
        for button in sorted(active - held):
            game.button_press(button)
        held = active
        game.tick(ticks, False)
    game.tick(3, False)
    count = sum(ticks for _, ticks in route)
    assert len(samples) >= count, samples
    return samples[:count]


style, original, imported, a, b, entry_point, buttons = sys.argv[1:]
adventure = style.startswith("adventure")
x, other = int(a), int(b)
native = PyBoy(original, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(210, False)
    expected = trace(
        native,
        style,
        int(entry_point),
        int(buttons),
        lambda: (signed(native, x) >> 7, signed(native, other) >> 7 if adventure else native.memory[other]),
    )
finally:
    native.stop(save=False)

with boot(imported) as (game, symbols):
    observed = trace(
        game,
        style,
        symbols["hr_frame"],
        symbols["held"],
        lambda: (
            signed(game, symbols["samplevx"]),
            signed(game, symbols["samplevy"]) if adventure else game.memory[symbols["gs_plat_run_stage"]],
        ),
    )
assert expected == observed, (style, expected, observed)
