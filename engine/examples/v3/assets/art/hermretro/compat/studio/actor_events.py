"""Studio actor commands become checked references and small room-task actions."""

from ...actors.clips import MOTIONS, selection
from ...compiler.contract import number
from .sprites import animation_speed
from .targets import DIRECTIONS
from .values import COMPARE, literal

ACTOR_CONDITIONS = {
    "EVENT_IF_ACTOR_AT_POSITION",
    "EVENT_IF_ACTOR_DIRECTION",
    "EVENT_IF_ACTOR_DISTANCE_FROM_ACTOR",
    "EVENT_IF_ACTOR_RELATIVE_TO_ACTOR",
}
ACTOR_EVENTS = {
    "EVENT_ACTOR_ACTIVATE",
    "EVENT_ACTOR_DEACTIVATE",
    "EVENT_ACTOR_HIDE",
    "EVENT_ACTOR_SHOW",
    "EVENT_ACTOR_COLLISIONS_ENABLE",
    "EVENT_ACTOR_COLLISIONS_DISABLE",
    "EVENT_ACTOR_GET_POSITION",
    "EVENT_ACTOR_GET_DIRECTION",
    "EVENT_ACTOR_SET_POSITION",
    "EVENT_ACTOR_SET_POSITION_RELATIVE",
    "EVENT_ACTOR_SET_DIRECTION",
    "EVENT_ACTOR_SET_MOVEMENT_SPEED",
    "EVENT_ACTOR_START_UPDATE",
    "EVENT_ACTOR_STOP_UPDATE",
}


def group_writes(steps):
    """A multisprite sign should not take one update per letter to appear."""
    result = []
    pending = []
    for step in steps:
        if step[0] == "write":
            pending.append(step[1])
            if len(pending) < 32:
                continue
        if pending:
            result.append(("do", "; ".join(pending)))
            pending.clear()
        if step[0] != "write":
            result.append(step)
    if pending:
        result.append(("do", "; ".join(pending)))
    return result


def facing(raw, variables, site):
    if raw in DIRECTIONS:
        return str(DIRECTIONS.index(raw))
    return variables.value(raw, site)


def relative(target, other, operation):
    if operation not in DIRECTIONS:
        raise ValueError("Use left, right, up or down to compare actor positions")
    axis = "x" if operation in ("left", "right") else "y"
    op = "<" if operation in ("left", "up") else ">"
    return f"{target.axis(axis, 'pixels')} {op} {other.axis(axis, 'pixels')}"


def square(value):
    # The source VM wraps each multiply to a 16-bit word before the signed comparison.
    return f"((uint16_t)({value}) * (uint16_t)({value}))"


def distance(target, other, value, operation):
    if operation not in COMPARE.values():
        raise ValueError("Choose a comparison for actor distance")
    dx, dy = (f"{target.axis(axis, 'tiles')}-{other.axis(axis, 'tiles')}" for axis in "xy")
    return f"(int16_t)({square(dx)}+{square(dy)}) {operation} (int16_t){square(value)}"


class ActorEvents:
    def __init__(self, catalog, game, variables, sprites):
        self.catalog = catalog
        self.game = game
        self.variables = variables
        self.sprites = sprites
        self.clips = {}
        self.updates = {}
        self.wardrobe = {}

    def condition(self, site, cmd, args):
        target = site.actor(args.get("actorId"))
        if cmd == "EVENT_IF_ACTOR_DIRECTION":
            return f"{target.facing()} == ({facing(args.get('direction'), self.variables, site)})"
        if cmd == "EVENT_IF_ACTOR_AT_POSITION":
            units = args.get("units", "tiles")
            return " && ".join(
                f"{target.axis(axis, units)} == ({self.variables.value(args.get(axis), site)})" for axis in "xy"
            )
        other = site.actor(args.get("otherActorId"))
        if cmd == "EVENT_IF_ACTOR_RELATIVE_TO_ACTOR":
            return relative(target, other, args.get("operation"))
        amount = self.variables.value(args.get("distance"), site)
        return distance(target, other, amount, args.get("operator"))

    def coordinates(self, site, target, cmd, args):
        units = args.get("units", "tiles")
        old = [target.axis(axis, units) for axis in "xy"]
        if cmd == "EVENT_ACTOR_GET_POSITION":
            destinations = [self.variables.field(args.get(key), site) for key in ("vectorX", "vectorY")]
            return [("write", f"{dst}={src}") for dst, src in zip(destinations, old, strict=True)]
        if "vectorX" in args or "vectorY" in args:
            self.catalog.diag.note(
                f"{site.path}: {cmd} reads x and y. GB Studio 4.3 ignores vectorX and vectorY and defaults missing axes to zero."
            )
        # Read both coordinates before moving. An expression may inspect the same actor.
        lines = []
        for i, axis in enumerate("xy"):
            amount = self.variables.value(args.get(axis, 0), site)
            if cmd == "EVENT_ACTOR_SET_POSITION_RELATIVE":
                amount = f"(uint16_t){old[i]} + (uint16_t)({amount})"
            factor = 1 if units == "pixels" else 8
            offset = target.left if axis == "x" else target.top
            lines.append(f"int16_t gs_{axis}=(int16_t)((uint16_t)({amount})*{factor}u + ({offset}))")
        lines.extend(f"{target.ref}.{axis}=gs_{axis}" for axis in "xy")
        return [("write", "{ " + "; ".join(lines) + "; }")]

    def rotate(self, site, target, raw):
        value = facing(raw, self.variables, site)
        if target.player:
            return [
                (
                    "write",
                    f"""{{
                uint8_t gs_direction=({value});
                facing=gs_direction==1?J_RIGHT:gs_direction==2?J_UP:gs_direction==3?J_LEFT:J_DOWN;
                if (facing==J_RIGHT || facing==J_LEFT) hero.dir=facing==J_LEFT?-1:1;
            }}""",
                )
            ]
        a = target.ref
        scene = self.catalog.get("scene", site.scene)
        sheet = target.row.get("spriteSheetId")
        lines = [f"{a}.state=({value});", f"if ({a}.state>3) {a}.state=0;"]
        if sheet:
            lines.append(f"switch ({a}.state) {{")
            for index, name in enumerate(DIRECTIONS):
                body, clips = self.sprites.load(scene, sheet, name)
                lines.append(f"case {index}: {a}.pose=POSE_{body.pose};")
                if target.row.get("animate"):
                    label = "gs_" + name
                    delay = animation_speed(target.row.get("animSpeed", 15))
                    self.clips[target.name, label] = clips["idle"][name], delay
                    lines.append(f"HR_CLIP(&{a},CLIP_{target.name}_{label});")
                lines.append("break;")
            lines.append("}")
        return [("write", " ".join(lines))]

    def action(self, site, cmd, args):
        target = site.actor(args.get("actorId"))
        a = target.ref
        if cmd in ("EVENT_ACTOR_HIDE", "EVENT_ACTOR_SHOW"):
            return [("write", f"{a}.hidden={int(cmd.endswith('_HIDE'))}")]
        if cmd in ("EVENT_ACTOR_COLLISIONS_ENABLE", "EVENT_ACTOR_COLLISIONS_DISABLE"):
            enabled = int(cmd.endswith("_ENABLE"))
            return [("write", f"hr_collisions(&{a},HR_WORLD_BODY(&{a}),{enabled})")]
        if cmd in ("EVENT_ACTOR_GET_POSITION", "EVENT_ACTOR_SET_POSITION", "EVENT_ACTOR_SET_POSITION_RELATIVE"):
            return self.coordinates(site, target, cmd, args)
        if cmd == "EVENT_ACTOR_GET_DIRECTION":
            field = self.variables.field(args.get("direction"), site)
            return [("write", f"{field}={target.facing()}")]
        if cmd == "EVENT_ACTOR_SET_DIRECTION":
            return self.rotate(site, target, args.get("direction"))
        if cmd == "EVENT_ACTOR_SET_MOVEMENT_SPEED":
            speed = literal(args.get("speed"), fraction=True)
            if int(speed) != speed:
                self.catalog.diag.note("Fractional movement speed rounds to whole pixels per update.")
            speed = number(max(1, int(speed + 0.5)), 1, 12, "actor movement speed")
            return [("write", f"{a}.speed={speed}")]
        start = cmd in ("EVENT_ACTOR_ACTIVATE", "EVENT_ACTOR_START_UPDATE")
        enable = ""
        if cmd in ("EVENT_ACTOR_ACTIVATE", "EVENT_ACTOR_DEACTIVATE"):
            if target.player:
                return [("write", f"hero.hidden={int(not start)}")]
            enable = f"{a}.enabled={int(start)};"
        if target.update:
            self.updates[target.update] = site.path
            fn = "hr_task_start" if start else "hr_task_stop"
            return [("do", f"{enable}{fn}(TASK_{target.update})")]
        return [("write", enable)] if enable else []

    def player_sprite(self, site, args, players):
        sprite = args.get("spriteSheetId")
        if site.scene not in players or not self.game.actors.player:
            raise ValueError("Set the starting player before changing sprites")
        original, body, _ = players[site.scene]
        if not isinstance(sprite, str) or not sprite:
            raise ValueError("Expected a player sprite sheet ID")
        if sprite == original:
            return [("write", "gs_player_skin=0")]
        key = site.scene, sprite
        if key not in self.wardrobe:
            scene = self.catalog.get("scene", site.scene)
            alternate, groups = self.sprites.load(scene, sprite, "down", player=True)
            if alternate.offset != body.offset:
                raise ValueError("Use the same player drawing origin when swapping sprite sheets")
            player = self.game.actors.player
            index = len(self.wardrobe) + 1
            if not player.clips:
                raise ValueError("Add a starting player sprite with an animation before a swap")
            speed = animation_speed(self.catalog.options.get("startAnimSpeed", 15))
            for group in MOTIONS:
                if selection(player, group):
                    poses = groups.get(group, groups["idle"])
                    player.animation(group, poses, speed=speed, when=f"gs_player_skin=={index}")
            self.wardrobe[key] = index
            self.catalog.diag.note("Player sprite changes keep the original collision box.")
        return [("write", f"gs_player_skin={self.wardrobe[key]}")]

    def finish(self):
        for (name, label), (frames, speed) in self.clips.items():
            if name in self.game.actors.types:
                self.game.actors.types[name].animation(label, frames, speed=speed)
        for task, where in self.updates.items():
            if task not in self.game.tasks.items:
                self.catalog.diag.block(where, "An actor update event needs a nonempty updateScript")
