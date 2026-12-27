"""Sample a fresh V3 cartridge at hr_frame, after logic and before presentation."""

from __future__ import annotations

from .protocol import RequestValidationError, bounded_integer
from .watch import StepWatch, create_pyboy, read_probe

# The converter budgets game ticks. Limit extra video frames for initialization
# and late updates so a missing hook or stalled cartridge cannot hang a build.
MAX_TICKS = 14_400
STARTUP_FRAMES = 360
EXTRA_FRAMES = 600


def prepare(worker, params):
    if set(params) != {"sync", "entry", "clock"}:
        raise RequestValidationError("A synchronized route needs steps, a frame entry and a clock")
    entry = bounded_integer(params["entry"], "frame entry", 0x150, 0x3FFF)
    clock = StepWatch.probe(params["clock"], 0)
    if clock["length"] != 2 or clock["signed"]:
        raise RequestValidationError("Use the unsigned 16-bit V3 tick counter")
    steps = params["sync"]
    if not isinstance(steps, list) or not 1 <= len(steps) <= 8:
        raise RequestValidationError("Supply one to eight synchronized steps")
    actions = []
    samples = {}
    total = 0
    for step in steps:
        if not isinstance(step, dict) or set(step) != {"inputs", "probes"}:
            raise RequestValidationError("Each synchronized step needs inputs and probes")
        plan = worker.step_inputs({"inputs": step["inputs"]})
        probes = step["probes"]
        if not isinstance(probes, list) or not 1 <= len(probes) <= 8:
            raise RequestValidationError("Use one to eight values per step")
        actions.extend(plan)
        total += sum(action["frames"] for action in plan)
        samples[total] = [StepWatch.probe(item, i) for i, item in enumerate(probes)]
    if total > MAX_TICKS:
        raise RequestValidationError("Synchronized checks can use at most 14400 ticks")
    return entry, clock, actions, samples


def play(game, tick, cgb, entry, clock, actions, samples):
    completed = -1
    rows = []

    def capture(_):
        nonlocal completed
        completed += 1
        if completed in samples:
            rows.append({
                "frame": game.frame_count + 1,
                "ticks": completed,
                "values": [read_probe(game.memory, probe, cgb) for probe in samples[completed]],
            })

    game.hook_register(0, entry, capture, None)
    for _ in range(STARTUP_FRAMES):
        tick(game)
        if completed >= 0:
            break
    else:
        raise RuntimeError("No V3 frame within 360 video frames. Check startup or use a video-frame route.")
    ready = game.frame_count

    # The first draw happens with no buttons. Each hr_frame then waits
    # for presentation and increments ticks after latching the next input.
    # A PyBoy tick can return halfway through that next simulation step.
    # Change controls only after the previous input has been latched.
    def counter():
        return read_probe(game.memory, clock, cgb)

    if completed != 0 or counter() != 0:
        raise RuntimeError("Cannot align the first V3 draw with the input clock")
    held = set()
    target = 0
    for action in actions:
        buttons = action["buttons"]
        for button in sorted(held - buttons):
            game.button_release(button)
        for button in sorted(buttons - held):
            game.button_press(button)
        held = buttons
        target += action["frames"]
        while counter() < target:
            if game.frame_count - ready > target + EXTRA_FRAMES:
                raise RuntimeError("Tick budget exceeded. Check late frames or a stalled game loop.")
            tick(game)
        if counter() != target or not target - 1 <= completed <= target:
            raise RuntimeError("Tick counter changed outside the V3 frame loop")
    while completed < target:
        if game.frame_count - ready > target + EXTRA_FRAMES:
            raise RuntimeError("The final game tick did not finish")
        tick(game)
    if len(rows) != len(samples):
        raise RuntimeError("Incomplete synchronized route")
    return {"readyAt": ready, "rows": rows}


def run(worker, params, tick):
    try:
        plan = prepare(worker, params)
    except ValueError as error:
        raise RequestValidationError(str(error)) from error
    game = create_pyboy(worker.rom_bytes, worker.cgb, worker.runtime["soundEmulated"])
    try:
        game.set_emulation_speed(0)
        return play(game, tick, worker.cgb, *plan)
    finally:
        game.stop(save=False)
