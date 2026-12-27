"""Bounded HermRetro experiments. Every case owns a private emulator, controller and cartridge."""

from __future__ import annotations

import io

from . import explore, measurements, synchronized
from .protocol import CARTRIDGE_RAM_KIB, MAX_FRAMES, RequestValidationError, SessionCancelled, bounded_integer
from .quality import Sprites
from .watch import StepWatch, create_pyboy


def cartridge(worker, mode, damage):
    if mode in ("live", "fresh"):
        return None
    kib = CARTRIDGE_RAM_KIB.get(worker.rom_bytes[0x149])
    if kib not in (8, 32, 128):
        raise RequestValidationError("Use retained or corrupt with a game built with saveKiB 8, 32 or 128")
    memory = worker.require_emulator().memory
    data = bytearray()
    for bank in range(kib // 8):
        # PyBoy rejects a slice ending at 0xc000. The final byte is still addressable.
        data.extend(memory[bank, 0xa000:0xbfff])
        data.append(memory[bank, 0xbfff])
    if len(data) != kib * 1024:
        raise RequestValidationError("Incomplete cartridge image")
    if mode == "corrupt":
        if damage is None:
            data = bytearray(value ^ 0xff for value in data)
        else:
            data[bounded_integer(damage, "corruptByte", 0, len(data) - 1)] ^= 0xff
    return bytes(data)


def prepare(worker, params):
    if not isinstance(params, dict) or set(params) - {"measure"} != {"boot", "bootFrames", "corruptByte", "cases", "watch", "guard"}:
        raise RequestValidationError("Invalid trial fields")
    mode = params["boot"]
    if mode not in ("live", "fresh", "retained", "corrupt"):
        raise RequestValidationError("Invalid trial boot")
    boot = bounded_integer(params["bootFrames"], "bootFrames", 0, MAX_FRAMES)
    if (mode == "live" and boot) or (mode != "corrupt" and params["corruptByte"] is not None):
        raise RequestValidationError("Boot options do not match the trial")
    watch = StepWatch(params["watch"], cgb=worker.cgb) if params["watch"] is not None else None
    probes = watch.probes if watch else []
    if any(p["length"] > 2 for p in probes):
        raise RequestValidationError("Use work RAM bytes and words only")
    if "measure" in params:
        if not watch or params["boot"] != "live" or not isinstance(params["cases"], list) or len(params["cases"]) != 1:
            raise RequestValidationError("Measure one watched copy of a live game")
        measurements.validate(params["measure"], len(probes))
    if params["guard"] is not None:
        bounded_integer(params["guard"], "guard", 0, len(probes) - 1)
    cases = params["cases"]
    if not isinstance(cases, list) or not 1 <= len(cases) <= 32:
        raise RequestValidationError("Use 1 to 32 trials")
    plans = []
    total = 0
    for case in cases:
        if not isinstance(case, dict) or set(case) != {"setup", "inputs", "start"}:
            raise RequestValidationError("Invalid trial case")
        setup = [] if case["setup"] == [] else worker.step_inputs({"inputs": case["setup"]})
        inputs = worker.step_inputs({"inputs": case["inputs"]})
        writes = case["start"]
        if not isinstance(writes, list) or len(writes) != len(probes):
            raise RequestValidationError("Invalid temporary positions")
        changes = {}
        for probe, value in zip(probes, writes, strict=True):
            if value is None:
                continue
            size = probe["length"]
            if probe["address"] + size > 0xD000:
                raise RequestValidationError("Temporary starting values require fixed work RAM")
            limit = 1 << (size * 8 - int(probe["signed"]))
            bounded_integer(value, "start", -limit if probe["signed"] else 0, limit - 1)
            for offset, byte in enumerate(value.to_bytes(size, "little", signed=probe["signed"])):
                address = probe["address"] + offset
                if address in changes:
                    raise RequestValidationError("Temporary values must not overlap")
                changes[address] = byte
        total += boot + sum(item["frames"] for item in setup + inputs)
        plans.append((setup, inputs, changes))
    if total > 12000:
        raise RequestValidationError("Trials exceed 12000 frames including boot and setup")
    return plans


def tick(worker, game):
    if worker.cancel_event.is_set():
        raise SessionCancelled("Trial cancelled")
    if not game.tick(1, True, False):
        raise RuntimeError("Trial emulator stopped")


def execute(worker, game, snapshot, params, plan):
    setup, inputs, changes = plan
    held = set()
    frame = 0
    if snapshot is not None:
        game.load_state(io.BytesIO(snapshot))
        # Prime the window renderer, then undo that tick before the experiment.
        tick(worker, game)
        game.load_state(io.BytesIO(snapshot))
        held = set(worker.sampled_buttons)
        frame = worker.frame
    else:
        for _ in range(params["bootFrames"]):
            tick(worker, game)
            frame += 1

    def play(sequence):
        nonlocal held, frame
        for index, item in enumerate(sequence):
            buttons = item["buttons"]
            for button in sorted(held - buttons):
                game.button_release(button)
            for button in sorted(buttons - held):
                game.button_press(button)
            held = buttons
            for _ in range(item["frames"]):
                tick(worker, game)
                frame += 1
                yield index

    for _ in play(setup):
        pass
    for address, byte in changes.items():
        game.memory[address] = byte
    watch = StepWatch(params["watch"], cgb=worker.cgb) if params["watch"] is not None else None
    guard = params["guard"]
    result = {"startFrame": frame}
    if watch:
        watch.start(game.memory)
        result["before"] = watch.values
        low = watch.values.copy()
        high = watch.values.copy()
        widest = [[value, frame] for value in watch.values]
    metrics = measurements.Measurements(params["measure"], watch.values, frame) if "measure" in params else None
    sprites = Sprites()
    for index in play(inputs):
        sprites.sample(game.memory, frame)
        if not watch:
            continue
        previous = watch.values
        stopped = watch.frame(game.memory, frame, index)
        if metrics:
            metrics.sample(watch.values, frame)
        for i, value in enumerate(watch.values):
            if len(str(value)) > len(str(widest[i][0])):
                widest[i] = [value, frame]
            low[i] = min(low[i], value)
            high[i] = max(high[i], value)
        if guard is not None and watch.values[guard] < previous[guard] and "drop" not in result:
            result["drop"] = {"frame": frame, "before": previous[guard], "after": watch.values[guard]}
        if stopped:
            break
    if watch:
        result.update(after=watch.values, min=low, max=high, widest=widest, **watch.result())
    if metrics:
        result["measure"] = metrics.finish(frame)
    return {**result, "frame": frame, "sprites": sprites.report()}


def run(worker, params):
    if isinstance(params, dict) and "sync" in params:
        return synchronized.run(worker, params, lambda game: tick(worker, game))
    searching = isinstance(params, dict) and "explore" in params
    if searching:
        options = params["explore"]
        params = {key: value for key, value in params.items() if key != "explore"}
    try:
        plans = prepare(worker, params)
        if searching and "measure" in params:
            raise RequestValidationError("Choose measurement or exploration")
        if searching:
            watch = explore.validate(options, params, plans, worker.cgb)
        ram = cartridge(worker, params["boot"], params["corruptByte"])
    except ValueError as error:
        raise RequestValidationError(str(error)) from error
    snapshot = None
    if params["boot"] == "live":
        if worker.controller_dirty:
            raise RequestValidationError("Step one neutral frame before copying pending input")
        buffer = io.BytesIO()
        worker.require_emulator().save_state(buffer)
        snapshot = buffer.getvalue()
    if searching:
        return {"exploration": explore.explore(worker, snapshot, plans, options, watch, lambda game: tick(worker, game))}
    rows = []
    for plan in plans:
        game = create_pyboy(worker.rom_bytes, worker.cgb, worker.runtime["soundEmulated"], ram=ram)
        try:
            game.set_emulation_speed(0)
            rows.append(execute(worker, game, snapshot, params, plan))
        finally:
            game.stop(save=False)
    return {"rows": rows}
