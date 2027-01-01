"""Drive both cartridges from rest and compare positions, signed rates and run stages."""

import sys

from pyboy import PyBoy

from cartridge import boot


def signed(game, address):
    value = game.memory[address] | game.memory[address + 1] << 8
    return value - 65536 if value & 32768 else value


def trace(game, mode, entry, pad, read):
    if mode == "air-bounce":
        route = [("b", 2), ("", 22), ("select", 2), ("", 32), ("start", 2), ("", 42)]
    elif mode == "air-wall":
        route = [("right", 1), ("right a", 13), ("right", 6), ("right a", 6), ("a", 5), ("", 42)]
    elif mode in ("air-edge", "air-grace", "air-extra"):
        # Land first to initialize the source controller's grace timer.
        route = [("a", 1), ("", 25)] if mode == "air-grace" else []
        route += [("right", 13), ("right a", 2), ("right", 10), ("", 15)]
    elif mode == "air-rising":
        route = [("a", 3), ("", 3), ("a", 4), ("", 30)]
    elif mode in ("air-buffer", "air-disabled"):
        route = [("right", 16), ("right a", 1), ("right", 7), ("", 30)]
    elif mode == "boost-jump":
        route = [("right", 9), ("right a", 6), ("", 44)]
    elif mode == "platform-jump":
        route = [("a", 12), ("", 39), ("right a", 2), ("right", 18), ("", 8)]
    elif mode.endswith("-dash"):
        route = [("b", 1), ("", 6), ("b", 1), ("", 4), ("left", 5), ("", 5), ("b", 1), ("", 9)]
    elif mode == "adventure-contact":
        route = [("up", 24), ("down", 44), ("up", 16), ("", 5), ("left", 24), ("right", 44), ("", 4)]
    elif mode == "adventure-fast":
        route = [("right", 2), ("right up", 3), ("up", 3), ("right up", 3)]
    elif mode == "platform-default":
        route = [("right", 16), ("", 13), ("left", 16), ("right", 5), ("", 6)]
    elif mode in ("adventure", "adventure-odd"):
        route = [("right", 6), ("right up", 5), ("up", 5), ("", 5), ("left", 6), ("", 5)]
    elif mode == "adventure-run":
        route = [("right a", 12), ("right", 3), ("", 5), ("up b", 6), ("", 3)]
    elif mode == "path":
        route = [("a", 4), ("", 72)]
    elif mode == "grid":
        route = [("left", 4), ("", 14), ("right", 2), ("", 16), ("up", 7), ("", 10), ("down", 17)]
    elif mode in ("shooter", "pointer"):
        route = [("left up", 7), ("right", 5), ("right down", 9), ("up", 6), ("left", 2)]
    else:
        route = [("right b", 8), ("left b", 8), ("", 4)]
    # Compare completed updates, regardless of which instruction happens
    # to be running at vblank. Ignore only idle updates before the first press.
    samples = []

    def capture(_):
        if mode == "path":
            # Script handoff time is engine-specific. Compare every move,
            # including the last partial step and the new rate after a turn.
            point = read()
            if point != (samples[-1] if samples else (0, 0)):
                samples.append(point)
            return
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
    if mode == "path":
        assert len(samples) == 47 and samples[-1] == (512, -512), samples
        return samples
    count = sum(ticks for _, ticks in route)
    assert len(samples) >= count, samples
    return samples[:count]


style, original, imported, x, y, *registers, entry_point, buttons = sys.argv[1:]
adventure = style.startswith("adventure")
air = style.startswith("air-")
x, y = int(x), int(y)
if registers:
    vx, other = map(int, registers)


def source_state():
    if style == "shooter":
        return signed(native, x), signed(native, y)
    # Compare unscaled controller words and actual travel independently.
    # The sprite origin can differ by a fixed offset between the engines.
    position = (signed(native, x) - start_x, signed(native, y) - start_y)
    if not registers:
        return position
    return (*position, signed(native, vx), signed(native, other) if adventure or air else native.memory[other])


def converted_state():
    if style == "shooter":
        return signed(game, symbols["samplex"]), signed(game, symbols["sampley"])
    position = (signed(game, symbols["samplex"]) - start_x, signed(game, symbols["sampley"]) - start_y)
    if not registers:
        return position
    if air:
        return (*position, signed(game, symbols["gs_plat_vel_x"]), signed(game, symbols["gs_plat_vel_y"]))
    second = signed(game, symbols["gs_adv_vel_y"]) if adventure else game.memory[symbols["gs_plat_run_stage"]]
    return (*position, signed(game, symbols["gs_adv_vel_x" if adventure else "gs_plat_vel_x"]), second)


native = PyBoy(original, window="null", sound_emulated=False)
try:
    native.set_emulation_speed(0)
    native.tick(210, False)
    start_x, start_y = signed(native, x), signed(native, y)
    expected = trace(native, style, int(entry_point), int(buttons), source_state)
finally:
    native.stop(save=False)

with boot(imported) as (game, symbols):
    if style != "shooter":
        start_x, start_y = signed(game, symbols["samplex"]), signed(game, symbols["sampley"])
    observed = trace(game, style, symbols["hr_frame"], symbols["held"], converted_state)
for tick, (before, after) in enumerate(zip(expected, observed, strict=True), 1):
    assert before == after, (style, tick, before, after)
