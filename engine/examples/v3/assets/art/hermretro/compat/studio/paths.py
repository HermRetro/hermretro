"""Turn actor motion events into owned task moves and directional tracks."""

COMMANDS = {
    "EVENT_ACTOR_MOVE_TO",
    "EVENT_ACTOR_MOVE_RELATIVE",
    "EVENT_ACTOR_MOVE_TO_VALUE",
    "EVENT_ACTOR_MOVE_CANCEL",
    "EVENT_ACTOR_PUSH",
}


def options(args):
    collisions = args.get("collideWith", [])
    if type(collisions) is bool:
        collisions = ["walls", "actors"] if collisions else []
    if not isinstance(collisions, list) or any(c not in ("walls", "actors") for c in collisions):
        raise ValueError("Choose walls and/or actors in collideWith")
    order = args.get("moveType", "horizontal")
    lock = args.get("lockDirection", [])
    if (
        order not in ("horizontal", "vertical", "diagonal")
        or not isinstance(lock, list)
        or any(k not in ("x", "y") for k in lock)
    ):
        raise ValueError("Choose horizontal, vertical or diagonal and lockDirection axes x or y")
    return dict(collide=collisions, order=order, lock=lock, direction_state=True)


def snapped(target, axis):
    origin = target.axis(axis, "pixels")
    offset = target.offset(axis)
    return f"((({origin}+4) & ~7)+({offset}))"


def destination(target, axis, units, amount, relative):
    origin = target.axis(axis, units) if relative else "0"
    tiles = int(units == "tiles")
    return f"hr_path_goal({origin},{amount},{tiles},{target.offset(axis)})"


class Paths:
    def __init__(self, catalog, variables):
        self.catalog = catalog
        self.variables = variables
        self.movers = {}
        self.targets = set()

    def action(self, site, cmd, args):
        if cmd == "EVENT_ACTOR_PUSH" and site.owner == "player":
            self.catalog.diag.note("Studio ignores an actor push outside an actor script.")
            return []
        target = site.actor("$self$" if cmd == "EVENT_ACTOR_PUSH" else args.get("actorId"))
        steps = self.steps(site, cmd, args, target)
        self.targets.add(target.name)
        if steps and not target.player and target.row.get("spriteSheetId"):
            self.movers[site.scene, target.name] = target
        return steps

    def steps(self, site, cmd, args, target):
        opts = options(args)
        self.catalog.diag.note(
            "Scripted movement sweeps per pixel. Actor contact stops both axes. A sprite can straddle the room edge."
        )
        opts["stop_on_actor"] = True
        if cmd == "EVENT_ACTOR_PUSH":
            size = 800 if args.get("continue") else 16
            opts["collide"] = ["walls", "actors"]
            dx = f"(facing==J_RIGHT ? {size}: facing==J_LEFT ? -{size}:0)"
            dy = f"(facing==J_DOWN ? {size}: facing==J_UP ? -{size}:0)"
            return [("move_by", target.name, dx, dy, opts)]
        if cmd == "EVENT_ACTOR_MOVE_CANCEL":
            opts.update(lock=["x", "y"], order="diagonal", collide=[])
            return [
                ("cancel_move", target.name),
                ("move", target.name, snapped(target, "x"), snapped(target, "y"), opts),
            ]
        units = args.get("units", "tiles")
        if units not in ("tiles", "pixels"):
            raise ValueError("Choose pixels or tiles for actor movement")
        if cmd == "EVENT_ACTOR_MOVE_TO_VALUE":
            units = "tiles"
            amounts = [self.variables.field(args.get(k), site) for k in ("vectorX", "vectorY")]
        else:
            amounts = [self.variables.value(args.get(k, 0), site) for k in "xy"]
        relative = cmd == "EVENT_ACTOR_MOVE_RELATIVE"
        if relative and amounts == ["0", "0"]:
            return []
        # Studio's zero is the sprite origin. Saturate before scaling and
        # adding the collision offset, including a negative top at row zero.
        if not target.player:
            opts["bounds"] = "visible"
        self.variables.game.tasks.origin_goals = True
        coords = []
        for axis, amount in zip("xy", amounts, strict=True):
            if relative and amount == "0":
                coords.append(f"{target.ref}.{axis}")
            else:
                coords.append(destination(target, axis, units, amount, relative))
        return [("move", target.name, *coords, opts)]
