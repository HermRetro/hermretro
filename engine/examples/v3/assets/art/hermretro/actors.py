"""Expand prefabs and point markers to per-room spawn lists and animation clips."""

from dataclasses import dataclass, field
from pathlib import Path
from .plugins import ident, number
from .code import module
from .art import array

ROLES = ("actor", "player", "enemy", "pickup", "door", "checkpoint", "platform", "crate", "trigger", "npc")
AI = ("still", "patrol", "vertical", "chase", "flee", "follow", "orbit", "wander", "guard", "ambush",
      "turret", "path", "formation", "investigate", "boss", "seek")
CONTROLS = ("none", "topdown", "platformer", "grid", "swim", "fly", "vehicle", "climb")
ALIASES = {"adventure": "topdown", "racing": "vehicle", "flying": "fly", "swimming": "swim"}
# Characters are palette indices. Zero is transparent.
SHAPES = {
    "actor": "..333... .32223.. 3222223. 3222223. 3222223. .32223.. ..333... ........",
    "player": "..3333.. .322223. .323113. .322223. ..1111.. .122221. ..2112.. .33..33.",
    "enemy": ".2....2. ..2112.. .211112. 11311311 11211211 .211112. ..2112.. .2....2.",
    "pickup": "...3.... ..333... .33223.. 3322223. .32223.. ..323... ...3.... ........",
    "door": "..3333.. .322223. 32111123 32111123 32111323 32111123 32111123 32111123",
    "checkpoint": "3333333. 322222.. 3222222. 3....... 3....... 3....... 3....... 333.....",
    "crate": "33333333 32222223 32122123 32211223 32211223 32122123 32222223 33333333",
    "platform": "33333333 22222222 11111111 ........ ........ ........ ........ ........",
}


def index(options, value, label):
    if value not in options:
        raise ValueError(f"Unknown {label} {value}. Choose from {', '.join(options)}")
    return options.index(value)


def defines(prefix, values):
    return "\n".join(f"#define {prefix}_{name.upper()} {i}" for i, name in enumerate(values))


@dataclass
class Actor:
    game: object
    name: str
    values: dict
    tuning: dict = field(default_factory=dict)
    abilities: dict = field(default_factory=dict)
    clips: dict = field(default_factory=dict)

    def movement(self, **values):
        self.tuning.update(values)
        return self

    def ability(self, name, **values):
        self.abilities[name] = values
        return self

    def path(self, points):
        self.values["path"] = list(points)
        self.values["behavior"] = "path"
        for actor, _, options in self.game.actors.spawns:
            if actor is self:
                options["behavior"] = "path"
        self.game.use("encounters")
        return self

    def animation(self, name, frames, *, speed=6, loop=True, events=None):
        if isinstance(frames, str):
            frames = frames.split()
        if not 1 <= len(frames) <= 64:
            raise ValueError("Choose 1 to 64 sprite names for a clip")
        delays = [speed] * len(frames) if isinstance(speed, int) else list(speed)
        if len(delays) != len(frames):
            raise ValueError("Supply one delay per frame or one common delay")
        for delay in delays:
            number(delay, 1, 255, "animation delay")
        for frame in events or {}:
            number(frame, 0, len(frames) - 1, "animation event frame")
        self.clips[ident(name)] = (frames, delays, bool(loop), events or {})
        return self


class Actors:
    def __init__(self, game):
        self.game = game
        self.types = {}
        self.spawns = []
        self.player = None
        self.extra = 0
        self.capacity = 0
        self.records = []
        self.on_contact = {}
        self.doors = []

    def prefab(self, name, **options):
        if ident(name) in self.types:
            raise ValueError(f"{name} already exists. Use spawn for more instances.")
        if "controller" in options:
            options.setdefault("role", "player")
        actor = Actor(self.game, name, options)
        self.types[name] = actor
        return actor

    def spawn(self, actor, *, room=None, **values):
        if isinstance(actor, str):
            actor = self.types[actor]
        if actor.game is not self.game or actor.name not in self.types:
            raise ValueError("Use a prefab from this game")
        options = {**actor.values, **values}
        room = room or options.pop("room", None)
        options.pop("room", None)
        if "at" in options and isinstance(options["at"], str):
            self.game.world.markers.add(options["at"])
        self.game.use("actors")
        role = options.get("role", "actor")
        if role == "player":
            if self.player and self.player is not actor:
                raise ValueError("Use one player prefab with different spawns or room controllers")
            self.player = actor
            self.game.use("motion").use("contact").use("camera")
        if options.get("behavior", "still") != "still":
            self.game.use("encounters")
        if role not in ("actor", "player"):
            self.game.use("contact")
        allowed = {"role","at","x","y","dx","dy","sprite","width","height","controller","behavior","health",
                   "damage","speed","distance","delay","direction","persistent","path"}
        if unknown := options.keys() - allowed:
            raise ValueError(f"{actor.name}: unknown options {sorted(unknown)}. Choose from {sorted(allowed)}")
        self.spawns.append((actor, room, options))
        return actor

    def _pose(self, data, role):
        art = self.game.art
        sprite = data.get("sprite")
        if not sprite:
            sprite = "default_" + role
            if sprite not in art.poses:
                colors = "161636 3f2156 e55257 ffce6b" if role == "enemy" else "141934 425284 60d6bc fff8bc"
                if role == "pickup":
                    colors = "0c122c e57b4b ffa22c fff09c"
                art.sprite(sprite, SHAPES.get(role, SHAPES["actor"]), colors)
        if sprite not in art.poses:
            raise ValueError(f"Define sprite {sprite!r} before building")
        return sprite

    def prepare(self):
        game = self.game
        if self.spawns and not game.world.rooms:
            game.room("start")
        seen = set()
        self.records = []
        for name, target, dest, required in self.doors:
            if unknown := required.keys() - game.fields.keys():
                raise ValueError(f"Door {name} requires unknown fields {sorted(unknown)}")
            if target not in (None, "return"):
                other = next((r for r in game.world.rooms if r.name == target), None)
                if not other:
                    raise ValueError(f"Door {name} leads to missing room {target}")
                x, y = dest
                if x >= 8 * len(other.rows[0]) or y >= 8 * len(other.rows):
                    raise ValueError(f"Door {name} destination outside {target}")
        for r, room in enumerate(game.world.rooms):
            instances = []
            for item, (actor, target, data) in enumerate(self.spawns):
                if target is not None and target != room.name:
                    continue
                if target is None and r and not isinstance(data.get("at"), str):
                    continue
                at = data.get("at", (data.get("x", 0), data.get("y", 0)))
                positions = room.markers.get(at, []) if isinstance(at, str) else [at]
                for x, y in positions:
                    seen.add(item)
                    x += data.get("dx", 0)
                    y += data.get("dy", 0)
                    role = data.get("role", "actor")
                    pose = self._pose(data, role)
                    width, height = game.art.pose_info[pose][:2]
                    ai = data.get("behavior", "still")
                    fields = (
                        number(x, 0, len(room.rows[0]) * 8 - 1, actor.name + ".x"),
                        number(y, 0, len(room.rows) * 8 - 1, actor.name + ".y"),
                        index(list(self.types), actor.name, "prefab"),
                        index(ROLES, role, "role"), index(AI, ai, "behavior"),
                        index(list(game.art.poses), pose, "pose"),
                        number(data.get("width", width), 1, 128, "collision width"),
                        number(data.get("height", height), 1, 128, "collision height"),
                        number(data.get("health", 1), 1, 255, "health"),
                        number(data.get("damage", 1), 0, 255, "damage"),
                        number(data.get("speed", 1), 0, 12, "speed"),
                        number(data.get("distance", 32), 1, 255, "distance"),
                        number(data.get("delay", 1), 1, 255, "delay"),
                        number(data.get("direction", 1), -1, 1, "direction"),
                        int(bool(data.get("persistent", role == "pickup"))),
                    )
                    if role == "player" and any(v[3] == 1 for v in instances):
                        raise ValueError(f"{room.name}: choose one player start")
                    instances.append(fields)
            instances.sort(key=lambda record: record[3] != 1)
            if self.player and (not instances or instances[0][3] != 1):
                raise ValueError(f"{room.name} needs a player start. Use controller='none' for scripted scenes.")
            self.records.append(instances)
        for i, (actor, target, data) in enumerate(self.spawns):
            if i not in seen:
                raise ValueError(f"{actor.name}: no spawn for {data.get('at')} in {target or 'the map'}")
        self.capacity = max(1, max(map(len, self.records), default=0) + self.extra)
        number(self.capacity, 1, 96, "active actor capacity")
        number(len(self.types), 0, 255, "prefabs")

    def compile(self, out, plan):
        if not self.spawns:
            return
        game = self.game
        count = sum(map(len, self.records))
        number(count, 1, 4096, "placed actors")
        plan.charge("actors", "wram", self.capacity * 48 + (count + 7) // 8)
        header = [
            defines("ROLE", ROLES), defines("AI", AI), defines("CONTROL", CONTROLS),
            f"#define HR_CAPACITY {self.capacity}", f"#define HR_PLACEMENTS {count}",
            *(f"#define HR_HAS_{ROLES[i].upper()} 1" for i in sorted({e[3] for scene in self.records for e in scene})),
            *(f"#define HR_AI_{AI[i].upper()} 1" for i in sorted({e[4] for scene in self.records for e in scene})),
            *(f"#define KIND_{name} {i}" for i, name in enumerate(self.types)),
            (Path(__file__).with_name("actors.h")).read_text(),
        ]
        if self.player:
            header += ["#define HR_PLAYER 1", "#define hero actors[0]"]
        banks = []
        for r, records in enumerate(self.records):
            if not banks or sum(len(e[1]) for e in banks[-1]) + len(records) > 480:
                banks.append([])
            banks[-1].append((r, records))
        calls = []
        serial = 0
        for i, rooms in enumerate(banks):
            fn = f"void hr_place_{i}(void) BANKED"
            header.append(fn + ";")
            cases = []
            values = []
            for r, records in rooms:
                if not records:
                    continue
                cases.append(f"case {r}: start = {len(values)}; count = {len(records)}; base = {serial}; break;")
                for record in records:
                    values.append("    {" + ", ".join(map(str, record)) + "}")
                    if r == 0:
                        game.art.stamp(list(game.art.poses)[record[5]], *record[:2])
                serial += len(records)
            if not values:
                continue
            calls.append(f"if (stage <= {rooms[-1][0]}) {{ hr_place_{i}(); return; }}")
            table = ",\n".join(values)
            out.files[f"game_spawns_{i}.c"] = module(f"""
static const hr_spawn_t spawns[] = {{
{table}
}};
{fn} {{
    uint16_t start, base;
    uint8_t count, i;
    switch (stage) {{
        {' '.join(cases)}
        default: return;
    }}
    for (i = 0; i < count; ++i) {{
        hr_actor_t *a = &actors[i];
        const hr_spawn_t *s = &spawns[start + i];
        a->id = base + i;
        if (s->persistent && (collected[a->id >> 3] & (1 << (a->id & 7)))) continue;
        a->enabled = 1; a->x = s->x; a->y = s->y;
        a->start_x = s->x; a->start_y = s->y;
        a->kind = s->kind; a->role = s->role; a->ai = s->ai;
        a->pose = s->pose; a->w = s->w; a->h = s->h;
        a->health = a->max_health = s->health; a->damage = s->damage; a->speed = s->speed;
        a->distance = s->distance; a->delay = s->delay; a->dir = s->dir;
        a->persistent = s->persistent;
    }}
}}
""")
        out.files["game_spawn.c"] = module("void hr_place(void) BANKED {\n    " + "\n    ".join(calls) + "\n}")
        if "encounters" in plan.packages:
            from .behavior import behavior
            header += behavior(self, out, plan)
        header += self._animation(out)
        out.header += "\n" + "\n".join(header)
        if self.player:
            from .movement import tuning
            tuning(self, out, plan)
        if "contact" in plan.packages:
            self._contact(out)

    def _contact(self, out):
        out.header += "\nvoid hr_restart_fields(void) BANKED;"
        reset = " ".join(f"{k} = {v};" for k,v in self.game.fields.items())
        if self.player:
            reset += " abilities = HR_ABILITIES;"
        lines = []
        for name, action in self.on_contact.items():
            lines.append(f"case KIND_{name}: {{ {action} }} break;")
        out.files["game_contacts.c"] = module("""
void hr_restart_fields(void) BANKED { %s }
void hr_touch(hr_actor_t *other) BANKED {
    switch (other->kind) {
        %s
        default: break;
    }
}
""" % (reset, "\n        ".join(lines)))

    def _animation(self, out):
        definitions = []
        cases = []
        names = []
        for actor in self.types.values():
            for name, (poses, delays, loop, events) in actor.clips.items():
                label = f"CLIP_{actor.name}_{name}"
                names.append(f"#define {label} {len(names)+1}")
                ids = [index(list(self.game.art.poses), p, "sprite") for p in poses]
                event = " ".join(f"if (a->frame == {i}) {{ {v}; }}" for i, v in events.items())
                definitions.extend((array(label + "_frames", ids), array(label + "_delays", delays)))
                end = "a->frame = 0;" if loop else "a->clip = 0; return;"
                cases.append(f"""case {label}:
        if (a->frame >= {len(poses)}) {{ {end} }}
        a->pose = {label}_frames[a->frame];
        a->clock = {label}_delays[a->frame];
        {event}
        ++a->frame;
        break;""")
        if cases:
            names += ["#define HR_CLIPS 1", "void hr_animate(hr_actor_t *a) BANKED;"]
            out.files["game_clips.c"] = module("\n".join(definitions) + """
void hr_animate(hr_actor_t *a) BANKED {
    if (a->clock && --a->clock) return;
    switch (a->clip) {
        %s
    }
}
""" % "\n        ".join(cases))
        return names
