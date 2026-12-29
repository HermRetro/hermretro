"""Turn actor motion events into owned task moves and directional tracks."""

from .sprites import animation_speed
from .targets import DIRECTIONS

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
    offset = target.left if axis == "x" else target.top
    return f"((({origin}+4) & ~7)+({offset}))"


def destination(target, axis, units, amount, relative):
    offset = target.left if axis == "x" else target.top
    factor = 1 if units == "pixels" else 8
    if relative:
        origin = target.axis(axis, units)
        amount = f"(uint16_t){origin}+(uint16_t)({amount})"
    return f"((int16_t)((uint16_t)({amount})*{factor}u+({offset})))"


class Paths:
    def __init__(self, catalog, game, variables, sprites):
        self.catalog = catalog
        self.game = game
        self.variables = variables
        self.sprites = sprites
        self.movers = {}

    def action(self, site, cmd, args):
        if cmd == "EVENT_ACTOR_PUSH" and site.owner == "player":
            self.catalog.diag.note("Studio ignores an actor push outside an actor script.")
            return []
        target = site.actor("$self$" if cmd == "EVENT_ACTOR_PUSH" else args.get("actorId"))
        steps = self.steps(site, cmd, args, target)
        if steps and not target.player and target.row.get("spriteSheetId"):
            self.movers[site.scene, target.name] = target
        return steps

    def steps(self, site, cmd, args, target):
        opts = options(args)
        self.catalog.diag.note(
            "Scripted movement clips to room edges and checks solid tiles and actor bodies per pixel."
        )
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
        coords = []
        for axis, amount in zip("xy", amounts, strict=True):
            if relative and amount == "0":
                coords.append(f"{target.ref}.{axis}")
            else:
                coords.append(destination(target, axis, units, amount, relative))
        return [("move", target.name, *coords, opts)]

    def finish(self):
        for (uid, name), target in self.movers.items():
            try:
                self.tracks(uid, name, target)
            except ValueError as exc:
                self.catalog.diag.block(self.catalog.paths["actor", target.row["id"]], exc)

    def tracks(self, uid, name, target):
        if name not in self.game.actors.types:
            return
        actor = self.game.actors.types[name]
        scene = self.catalog.get("scene", uid)
        _, clips = self.sprites.load(scene, target.row["spriteSheetId"], target.face, player=True)
        delay = animation_speed(target.row.get("animSpeed", 15))
        tracks = {}
        cases = []
        for i, d in enumerate(DIRECTIONS):
            rest = clips["idle"][d]
            walk = clips.get("run", clips["idle"])[d]
            labels = []
            for poses in (rest if target.row.get("animate") else rest[:1], walk):
                key = tuple(poses)
                if key not in tracks:
                    label = f"gs_path{len(tracks)}"
                    actor.animation(label, poses, speed=delay)
                    tracks[key] = f"CLIP_{name}_{label}"
                labels.append(tracks[key])
            cases.append(f"case {i}: next_clip=moving?{labels[1]}:{labels[0]};break;")
        room = self.catalog.name("scene", uid)
        self.game.native(
            f"""if (stage==ROOM_{room}) {{
            hr_actor_t *body=&{target.ref};
            uint8_t moving=hr_actor_task[body-actors];
            uint8_t next_clip=0;
            switch(body->state) {{ {' '.join(cases)} }}
            HR_CLIP(body,next_clip);
        }}""",
            phase="events",
        )
