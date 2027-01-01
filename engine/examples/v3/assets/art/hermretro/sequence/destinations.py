"""Validate actor paths and camera targets before emitting banked steps."""

from ..compiler.contract import number


def motion_rate(speed):
    if type(speed) not in (int, float) or not 0 <= speed < 16 or speed * 16 % 1:
        raise ValueError("Choose a speed below 16 in sixteenths of a pixel per update, or 0 for instant")
    return int(speed * 16)


def coordinate(clock, value, *, relative=False):
    if isinstance(value, str) and value.strip():
        return f"({clock}==1 ? ({value}) : 0)"
    return number(value, -32768 if relative else 0, 32767, "task destination")


def flags(options, name, allowed, default=""):
    values = options.get(name, default)
    if isinstance(values, str):
        values = values.split()
    if not isinstance(values, (list, tuple)) or not all(v in allowed for v in values):
        raise ValueError(f"Choose {name} from {allowed}")
    return values


def move(program, command, name, x, y, options, after):
    if name not in program.game.actors.types:
        raise ValueError(f"{program.name}: unknown actor {name}")
    allowed = {"order", "collide", "lock", "speed", "direction_state", "stop_on_actor", "bounds"}
    if not isinstance(options, dict) or options.keys() - allowed:
        raise ValueError("Move options are " + ", ".join(sorted(allowed)))
    order = options.get("order", "horizontal")
    if order not in ("horizontal", "vertical", "diagonal"):
        raise ValueError("Choose horizontal, vertical or diagonal movement")
    speed = motion_rate(options["speed"]) if "speed" in options else 0
    if not speed and "speed" in options:
        raise ValueError("Give a positive movement speed or omit it for the actor speed")
    state = options.get("direction_state", False)
    if type(state) is not bool:
        raise ValueError("Use direction_state=True to write cardinal directions to the actor state")
    stop = options.get("stop_on_actor", False)
    if type(stop) is not bool:
        raise ValueError("Use stop_on_actor=True to stop both axes on actor contact")
    bounds = options.get("bounds", "body")
    if bounds not in ("body", "visible"):
        raise ValueError("Use bounds='body' or 'visible' for scripted movement")
    collisions = flags(options, "collide", ("walls", "actors"), "walls")
    locks = flags(options, "lock", ("x", "y"))
    relative = command == "move_by"
    attributes = [
        order == "vertical",
        order == "diagonal",
        "walls" in collisions,
        "actors" in collisions,
        "x" in locks,
        "y" in locks,
        state,
        relative,
        stop,
        bounds == "visible",
    ]
    bits = sum(1 << i for i, v in enumerate(attributes) if v)
    signed = relative or bounds == "visible"
    x = coordinate(program.clock, x, relative=signed)
    y = coordinate(program.clock, y, relative=signed)
    return program.case(f"return hr_task_move({program.handle},KIND_{name},{x},{y},{speed},{bits},{after});")
