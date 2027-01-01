"""Lower launch definitions, scene equipment and grouped collision handlers."""

from ...actors.clips import FrameMask
from ...actors.projectiles import DIRECTIONS
from ...compiler.contract import number
from .catalog import string, symbol
from .values import literal

COMMANDS = {"EVENT_LAUNCH_PROJECTILE", "EVENT_LAUNCH_PROJECTILE_SLOT", "EVENT_LOAD_PROJECTILE_SLOT"}
ACTOR_HITS = ("hit1Script", "hit2Script", "hit3Script")
PLAYER_HITS = ("playerHit1Script", "playerHit2Script", "playerHit3Script")


def group(raw, *, player=False):
    if player and raw == "player":
        return 0
    if raw not in ("1", "2", "3"):
        raise ValueError(f"Unknown collision group {raw!r}")
    return int(raw)


def angle(game, variables, site, source, args):
    mode = args.get("directionType", "direction")
    if mode == "direction":
        key = args.get("direction", "right")
        if key not in DIRECTIONS:
            raise ValueError(f"Unknown projectile direction {key!r}")
        return DIRECTIONS.index(key) * 64
    if mode == "angle":
        return literal(args.get("angle", 0)) % 256
    if mode == "anglevar":
        return variables.field(args.get("angleVariable"), site)
    if mode == "actor":
        other = site.actor(args.get("otherActorId", "$self$"))
        return f"(128-64*({other.facing()}))"
    if mode == "target":
        other = site.actor(args.get("targetActorId", "$self$"))
        game.use("numbers")

        def delta(axis):
            return f"({other.axis(axis, 'pixels')}-{source.axis(axis, 'pixels')})/8"

        return f"hr_heading({delta('y')},{delta('x')})"
    raise ValueError(f"Unknown projectile aim {mode!r}")


class Launchers:
    def __init__(self, catalog, game, variables, sprites):
        self.catalog = catalog
        self.game = game
        self.variables = variables
        self.sprites = sprites
        self.types = {}
        self.order = {}
        self.implicit = {}
        self.loads = {}
        self.calls = {}

    def begin(self, uid, path, children):
        # Studio reserves implicit slots in resource order, even though
        # actor initializers execute before the scene script.
        self.order = {}
        self.implicit = {}
        self.loads = {}
        self.calls = {}
        self.room = self.catalog.name("scene", uid)

        def reserve(path, keys):
            for key in keys:
                self.order[path + "." + key] = len(self.order)

        reserve(path, ("script", *PLAYER_HITS))
        for kind in ("actor", "trigger"):
            for record, resource, _ in children:
                if record == kind:
                    keys = (
                        ("script", "startScript", "updateScript", *ACTOR_HITS)
                        if kind == "actor"
                        else ("script", "leaveScript")
                    )
                    reserve(resource, keys)

    def finish(self):
        ordered = sorted(self.implicit, key=self.implicit.__getitem__)
        for slot, name in enumerate(ordered):
            self.game.shots.prime(self.room, slot, name)
            self.game.headers.append(f"#define GS_LAUNCH_{name} hr_launchers[{slot}]")
        for slot, path in self.calls.items():
            if slot >= len(ordered) and slot not in self.loads:
                self.catalog.diag.block(path, f"Load projectile slot {slot} before firing it")

    def definition(self, site, args):
        uid = string(args.get("spriteSheetId"), "projectile sprite id")
        state = args.get("spriteStateId", "")
        if not isinstance(state, str):
            raise ValueError("Expected a projectile state name")
        speed = literal(args.get("speed", 2), fraction=True)
        life = literal(args.get("lifeTime", 1), fraction=True)
        speed_mask = number(args.get("animSpeed", 15), 0, 255, "projectile animation speed")
        period = FrameMask(speed_mask)
        advance = number(args.get("initialOffset", 0), 0, 256, "projectile offset")
        source = group(args.get("collisionGroup", "3"))
        raw = args.get("collisionMask", ["1"])
        if not isinstance(raw, list):
            raise ValueError("Expected a list of collision groups for the projectile mask")
        mask = tuple(group(item, player=True) for item in raw)
        # The editor writes both checkboxes. When an older project omits
        # them the Studio compiler negates each missing flag.
        destroy = args.get("destroyOnHit", False)
        loop = args.get("loopAnim", False)
        if type(destroy) is not bool or type(loop) is not bool:
            raise ValueError("Choose boolean projectile looping and destruction")
        ticks = number(int(life * 60 + 0.5), 0, 255, "projectile life in frames")
        key = (site.scene, uid, state, speed, ticks, speed_mask, advance, source, mask, destroy, loop)
        if key in self.types:
            return self.types[key]
        scene = self.catalog.get("scene", site.scene)
        body, clips = self.sprites.load(scene, uid, "right", directional=True, state_name=state)
        name = symbol("projectile", repr(key), "bolt")
        if ticks == 0:
            self.catalog.diag.note("Zero-life projectiles leave their slot immediately.")
        self.game.shots.define(
            name,
            clips["idle"],
            speed=speed,
            life=ticks,
            group=source,
            mask=mask,
            advance=advance,
            pierce=False if destroy else "repeat",
            loop=loop,
            period=period,
            box=(body.left, body.top, body.width, body.height),
            origin=(body.offset[0] + body.left, body.offset[1] + body.top),
        )
        self.types[key] = name
        self.catalog.diag.note(
            "V3 sweeps between collision checks. A surviving shot can retrigger a completed hit script."
        )
        return name

    def action(self, site, cmd, args):
        slot = number(args.get("slot", 0), 0, 4, "projectile slot") if cmd.endswith("_SLOT") else None
        if cmd == "EVENT_LOAD_PROJECTILE_SLOT":
            name = self.definition(site, args)
            self.loads[slot] = name
            return [("do", self.game.shots.load(slot, name))]
        actor = site.actor(args.get("actorId", "$self$"))
        x = number(args.get("x", 0), -256, 256, "launch x")
        y = number(args.get("y", 0), -256, 256, "launch y")
        direction = angle(self.game, self.variables, site, actor, args)
        left = f"{actor.axis('x', 'pixels')}+({x})"
        top = f"{actor.axis('y', 'pixels')}-({y})"
        if slot is not None:
            self.calls[slot] = site.path
            return [("do", self.game.shots.launch(slot, left, top, direction))]
        name = self.definition(site, args)
        rank = self.order.get(site.path.split("[", 1)[0], len(self.order))
        self.implicit[name] = min(self.implicit.get(name, rank), rank)
        if len(self.implicit) > 32:
            raise ValueError("Use at most 32 distinct inline projectiles per scene")
        return [("do", f"hr_launch(GS_LAUNCH_{name},{left},{top},(uint8_t)({direction}))")]


def hits(scripts, uid, path, row, actor=None):
    player = actor is None
    keys = PLAYER_HITS if player else ACTOR_HITS
    tag = row.get("collisionGroup")
    if not player and not tag:
        if any(row.get(key) for key in keys):
            raise ValueError("Set an actor collision group for its hit scripts")
        return
    if player and not any(row.get(key) for key in keys):
        return
    owner = "player" if player else row["id"]

    def task(key):
        return scripts.task(uid, path + "." + key, row.get(key, []), owner=owner, background=True)

    actions = {index: action for index, key in enumerate(keys, 1) if (action := task(key))}
    touch = None if player else task("script") or None
    scripts.game.shots.target(
        "player" if player else actor,
        0 if player else group(tag),
        hits=actions,
        touch=touch,
        room=scripts.catalog.name("scene", uid),
    )
