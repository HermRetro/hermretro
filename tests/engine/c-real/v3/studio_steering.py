"""Drive both cartridges from rest and compare positions, signed rates and run stages."""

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
    elif mode == "shooter":
        route = [("left up", 7), ("right", 5), ("right down", 9), ("up", 6), ("left", 2)]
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


def source_state():
    if style == "shooter":
        return signed(native, x), signed(native, other)
    return signed(native, x) >> 7, signed(native, other) >> 7 if adventure else native.memory[other]


def converted_state():
    if style == "shooter":
        return signed(game, symbols["samplex"]), signed(game, symbols["sampley"])
    second = signed(game, symbols["samplevy"]) if adventure else game.memory[symbols["gs_plat_run_stage"]]
    return signed(game, symbols["samplevx"]), second


native = PyBoy(original, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(210, False)
    expected = trace(native, style, int(entry_point), int(buttons), source_state)
finally:
    native.stop(save=False)

with boot(imported) as (game, symbols):
    observed = trace(game, style, symbols["hr_frame"], symbols["held"], converted_state)
assert expected == observed, (style, expected, observed)
