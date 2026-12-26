"""Optional HermRetro game builders. Use any part with ordinary Python, Pillow and C."""

import re
from dataclasses import dataclass

import kit
from actions import Effect, Rule, rule
from composition import Paint, motif, poses
from expressions import Scope, integer, name
from kit import scene, songs, sprite, sprite_flat

__all__ = ["Game", "Paint", "motif", "poses", "scene", "songs", "sprite", "sprite_flat"]

# Public runtime names share the generated program's C namespace.
RESERVED = frozenset(
    [
        "stage",
        "age",
        "won",
        "lost",
        "held",
        "pressed",
        "tick",
        "late",
        "main",
        "game",
        "move",
        "frame",
        "wait",
        "scene",
        "spr",
        "cam",
        "clear",
        "at",
        "block",
        "pose",
        "scene_w",
        "scene_h",
        "scene_map",
        "rows",
        "cam_x",
        "cam_y",
        "colors",
        "attrs",
        "cells",
        "text",
        "num",
        "window",
        "clear_window",
        "choose",
        "say",
        "overlap",
        "rnd",
        "roll",
        "send",
        "burst",
        "colors_changed",
        "cells_changed",
        "strips",
        "strip_count",
        "before_frame",
        "scene_lines",
        "view_moved",
        "block_put",
        "block_clear",
        "sprite_width",
        "sprite_height",
        "frame_in",
        "sprite_set",
        "fade",
        "fade_in",
        "fade_out",
        "SOLID",
        "LEDGE",
        "FLIP",
        "FLIP_Y",
        "BEHIND",
        "WIN",
        "HIT_LEFT",
        "HIT_RIGHT",
        "HIT_UP",
        "HIT_DOWN",
        "kinds",
        "touching",
        "int16_t",
        "uint16_t",
        "int8_t",
        "uint8_t",
        "uint32_t",
        "int32_t",
        "size_t",
        "scene_t",
        "sound_t",
        "strip_t",
        "thing_t",
        "set_t",
        "part_t",
        "music_play",
        "music_stop",
        "music_layers",
        "music_pause",
        "sfx_play",
        "band_update",
        "band_init",
        "load_background",
        "load_tiles",
        "hold_sprites",
        "release_sprites",
        "save_load",
        "save_store",
        "SAVE_CAPACITY",
        "art_font",
        "art_letters",
        "art_sprites",
        "art_sprite_count",
        "art_text_colors",
        "art_sprite_colors",
    ]
)


@dataclass
class Pool:
    size: int
    fields: tuple
    rows: tuple
    trigger: bool = False

    def entries(self, rows):
        if len(rows) > self.size:
            raise ValueError(f"{len(rows)} actors exceed capacity {self.size}")
        for values in rows:
            if self.trigger:
                values = (*values, 0)
            if len(values) != len(self.fields):
                raise ValueError(f"Expected fields {self.fields}, got {values}")
            yield tuple(map(integer, values))


class Game:
    """A game owns its fields, room reset tables and ordered rules. No genre or prescribed mechanics."""

    def __init__(self, **state):
        self.initial, self.pools, self.rooms = {}, {}, []
        self.kept, self.looks, self.bursts = set(), set(), set()
        self.rules, self.draws, self.panels = [], [], []
        self.camera, self.bands, self.checks = None, [], {}
        self.declarations = ""
        self.custom = False
        self.start, self.restart = "input", "button"
        self.state(**state)

    def loop(self, *, start="input", restart="button"):
        """Choose when rules begin and whether the engine handles won/lost."""
        if start not in ("input", "immediate") or restart not in ("button", "manual"):
            raise ValueError("Use start='input' or 'immediate' and restart='button' or 'manual'")
        self.start, self.restart = start, restart
        return self

    def _free(self, key):
        if name(key) in RESERVED or key in self.initial or key in self.pools:
            raise ValueError(f"Name {key!r} is already used")

    def state(self, **fields):
        for key, value in fields.items():
            self._free(key)
            self.initial[key] = integer(value)

    def keep(self, *fields):
        for key in fields:
            if key not in self.initial:
                raise ValueError(f"Declare {key} before keeping it")
            self.kept.add(key)

    def pool(self, key, size, fields, rows=()):
        """Fixed capacity. Each active row has these fields and an active flag."""
        self._free(key)
        keys = tuple(name(k, member=True) for k in fields.split())
        if not keys or len(keys) != len(set(keys)) or "active" in keys:
            raise ValueError(f"Use distinct fields other than active in {key}")
        if not 1 <= integer(size) <= 128:
            raise ValueError("Use 1–128 slots per group")
        self.pools[key] = Pool(size, keys, tuple(rows))

    def room(self, background, **values):
        """Overrides may include actor rows, in pool field order."""
        if len(self.rooms) >= 255:
            raise ValueError("Use at most 255 rooms")
        self.rooms.append((None if background is None else name(background), values))

    @property
    def layouts(self):
        """Previewing a still-empty project must not insert a permanent first room."""
        if self.rooms:
            return self.rooms
        if len(kit.scenes) > 1:
            raise ValueError("Choose a starting scene with room(scene_name) or use room(None) for a blank canvas")
        return [(kit.scenes[0]["name"] if kit.scenes else None, {})]

    def layout(self, index):
        picture, changes = self.layouts[index]
        unknown = changes.keys() - self.initial.keys() - self.pools.keys()
        if unknown or self.kept.intersection(changes):
            raise ValueError(
                f"Room {index}: unknown or persistent fields {sorted(unknown | self.kept.intersection(changes))}"
            )
        state = {k: integer(changes.get(k, v)) for k, v in self.initial.items()}
        groups = {}
        for k, pool in self.pools.items():
            groups[k] = list(pool.entries(changes.get(k, pool.rows)))
            if pool.trigger:
                state[k + "_left"] = len(groups[k])
        return picture, state, groups

    def enter(self, s, stage, fresh=False):
        if not 0 <= stage < len(self.layouts):
            s["lost"] = 1
            return
        _, state, groups = self.layout(stage)
        s.update(stage=stage, age=0, won=0, lost=0)
        for k, v in state.items():
            if fresh or k not in self.kept:
                s[k] = v
        for k, rows in groups.items():
            pool = self.pools[k]
            s[k] = [dict.fromkeys((*pool.fields, "active"), 0) for _ in range(pool.size)]
            for row, values in zip(s[k], rows, strict=False):
                row.update(zip(pool.fields, values, strict=True))
                row["active"] = 1

    def on(self, when, actions, *, each=None):
        """For active group entries, it is the current record and i its index."""
        self.rules.append(rule(self, when, actions, each))

    def walk(self, speed=1, *, bounds=(4, 4, 155, 139)):
        """Eight-way motion. Supply your own physics instead by updating x and y with on() or C."""
        x0, y0, x1, y1 = map(integer, bounds)
        if x0 > x1 or y0 > y1:
            raise ValueError("Invalid movement bounds")
        self.on(1, f"x=clamp(x+dx*({speed}),{x0},{x1}); y=clamp(y+dy*({speed}),{y0},{y1})")

    def triggers(self, key, points, pose=None, *, lit=None, radius=8, hit="", when=1, size=None, x="x", y="y"):
        """Single-use switches. Give a room the same key to supply its own points."""
        points = tuple(points)
        self.pool(key, len(points) if size is None else size, "x y taken", points)
        self.pools[key].trigger = True
        field = key + "_left"
        self.state(**{field: len(points)})
        test = f"not it.taken and ({when}) and near({x},{y},it.x,it.y,{radius})"
        self.on(test, f"it.taken=1;{field}-=1;{hit}", each=key)
        if pose:
            self.draw(pose, "it.x", "it.y", each=key, when="not it.taken")
        if lit:
            self.draw(lit, "it.x", "it.y", each=key, when="it.taken")

    def follow(self, x="x-80", y="y-72"):
        self.camera = tuple(map(Scope(self).value, (x, y)))

    def strips(self, *bands):
        """One to eight (first scanline, x offset, y offset) triples for moving scenery."""
        if not 1 <= len(bands) <= 8:
            raise ValueError("Use 1–8 horizontal strips")
        previous = -2
        value = Scope(self).value
        self.bands = []
        for line, x, y in bands:
            if (not self.bands and line != 0) or not previous + 2 <= integer(line) <= 143:
                raise ValueError("Start at 0 and space scanlines at least two lines apart")
            self.bands.append((line, value(x), value(y)))
            previous = line

    def draw(self, pose, x="x", y="y", *, when=1, each=None, delay=8, flip=0, mirror=0, priority=None):
        """A centred pose. Draw singles before groups before triggers, or supply priority (low first)."""
        if not 1 <= integer(delay) <= 255:
            raise ValueError("Use 1–255 ticks per pose")
        scope = Scope(self, each)
        tint = f"(({scope.value(flip).c}) ? FLIP : 0) | (({scope.value(mirror).c}) ? FLIP_Y : 0)"
        body = (
            f"{{ const uint8_t *hr_pic = pose({name(pose)}, tick, {delay});\n"
            f"  spr(hr_pic, ({scope.value(x).c}) - (sprite_width(hr_pic) >> 1), "
            f"({scope.value(y).c}) - (sprite_height(hr_pic) >> 1), {tint}); }}"
        )
        if priority is None:
            priority = (2 if self.pools[each].trigger else 1) if each else 0
        self.looks.add(pose)
        self.draws.append((integer(priority), Rule(each, scope.value(when), [Effect(body)])))

    def hud(self, label, *, when=1):
        """The last matching 20-column strip wins. Use {score:3} for three decimal digits."""
        self.panels.append((Scope(self).value(when), label))

    def status(self, *, when=1, **fields):
        """Lay out named counters, e.g. status(hp=1, gold=3). Values are digit widths."""
        cells = []
        for field, width in fields.items():
            if not 1 <= integer(width) <= 5:
                raise ValueError("Choose 1–5 digits")
            cells.append((field.upper().replace("_", " ") + " ", field, width))
        room = 20 - sum(len(label) + width for label, _, width in cells)
        if not cells or room < len(cells) - 1:
            raise ValueError("Fit the status fields in 20 cells or use hud()")
        gap = " " * (room // max(1, len(cells) - 1))
        self.hud(gap.join(f"{label}{{{field}:{width}}}" for label, field, width in cells), when=when)

    def native(self, code, *, when=1, each=None, draw=False, priority=0):
        """Insert game-owned C. The host preview refuses to guess at native behaviour."""
        scope = Scope(self, each)
        action = Rule(each, scope.value(when), [Effect(code)])
        if draw:
            self.draws.append((integer(priority), action))
        else:
            self.rules.append(action)
        self.custom = True

    def _expected(self, values):
        if not isinstance(values, dict) or not 1 <= len(values) <= 8:
            raise ValueError("Expect 1–8 fields per check")
        for k, v in values.items():
            if k not in self.initial and k not in ("stage", "age", "won", "lost"):
                raise ValueError(f"Check an observable global, not {k!r}")
            integer(v)
        return dict(values)

    def _test(self, key, screen, **settings):
        if (
            not isinstance(key, str)
            or not re.fullmatch(r"[A-Za-z]\w{0,31}", key, re.ASCII)
            or key in self.checks
            or len(self.checks) >= 4
        ):
            raise ValueError("Use up to four distinct check names of 1–32 characters")
        self.checks[key] = dict(screen=bool(screen), **settings)

    def check(self, key, inputs, *, screen=False, **expect):
        """A fixed button sequence. The built ROM must meet every expectation."""
        self.route(key, (inputs, expect), screen=screen)

    def route(self, key, *steps, screen=False):
        """Pairs of (inputs, expectations). Stop at the first broken interaction."""
        if not 1 <= len(steps) <= 8:
            raise ValueError("Give a route 1–8 steps")
        path = [dict(inputs=inputs, expect=self._expected(expect)) for inputs, expect in steps]
        self._test(key, screen, steps=path)

    def goal(self, key, moves, expect, *, setup=None, depth=12, screen=False):
        """Try alternatives. Find a path locally, then verify it on the built ROM."""
        if not 1 <= integer(depth) <= 32 or not isinstance(moves, (tuple, list)) or not 1 <= len(moves) <= 12:
            raise ValueError("Give a goal 1–12 moves and depth 1–32")
        self._test(key, screen, expect=self._expected(expect), moves=list(moves), depth=depth)
        if setup is not None:
            self.checks[key]["setup"] = setup

    def _validate_rooms(self):
        pictures = {s["name"] for s in kit.scenes}
        if len(pictures) != len(kit.scenes) or any(k is not None and k not in pictures for k, _ in self.layouts):
            raise ValueError("Use a declared scene for every room")

    def play(self, inputs):
        """Return a new dictionary. No ROM, emulator or saved data is touched."""
        import preview_rules

        self._validate_rooms()
        return preview_rules.play(self, inputs)

    def write(self, *, detached=False, own_loop=False):
        """Supply game() with own_loop to keep the generated parts, or detach to own all the C."""
        from emit_game import generate
        import preview_rules

        if detached and own_loop:
            raise ValueError("Choose own_loop to keep generated code or detached to replace it")
        if not detached:
            self._validate_rooms()
            available = {
                f"{key}_{pose}": len(frames) for key, table, _ in kit.sprites for pose, frames in table.items()
            }
            pictures = {s["name"] for s in kit.scenes}
            fields = self.initial.keys() | self.pools.keys()
            conflicts = ((pictures | available.keys()) & (fields | RESERVED)) | (pictures & available.keys())
            if conflicts:
                raise ValueError(f"Give scenes, poses and game fields distinct C names: {', '.join(sorted(conflicts))}")
            for pose in self.looks | self.bursts:
                if pose not in available:
                    raise ValueError(f"Missing pose {pose}. Choose from {', '.join(available)}")
                if pose in self.bursts and available[pose] != 4:
                    raise ValueError(f"Give burst pose {pose} exactly four frames")
        files = {} if detached else generate(self, own_loop)
        tests = preview_rules.prepare(self, detached or own_loop)
        summary = {
            "rooms": [n for n, _ in self.rooms] if detached or self.rooms else [s["name"] for s in kit.scenes],
            "loop": "custom" if own_loop or detached else self.start,
            "restart": "manual" if own_loop or detached else self.restart,
            "fields": list(self.initial),
            "groups": {name: pool.size for name, pool in self.pools.items()},
            "rules": len(self.rules),
            "native": self.custom,
            "detached": bool(detached),
            "checks": list(tests),
            "poses": sorted(self.looks | self.bursts),
        }
        kit.write(program=files, checks=tests, game=summary)
