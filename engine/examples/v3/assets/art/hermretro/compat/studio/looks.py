"""Resolve sprite sheets and named states only for actors a script changes."""

from ...actors.clips import MOTIONS, selection
from ...compiler.contract import number
from .catalog import items, string
from .controller_animations import track
from .sprites import animation_speed
from .targets import DIRECTIONS

COMMANDS = {
    "EVENT_ACTOR_SET_ANIMATION_SPEED",
    "EVENT_ACTOR_SET_FRAME",
    "EVENT_ACTOR_SET_SPRITE",
    "EVENT_ACTOR_SET_STATE",
    "EVENT_PLAYER_SET_SPRITE",
}


def player_tracks(actor, sheets, speed):
    """Select a room's default outfit before any script-controlled overrides."""
    motions = dict.fromkeys(motion for _, _, clips in sheets for motion in clips)
    for motion in motions:
        groups = {}
        for room, pose, clips in sheets:
            frames = track(clips, motion) if clips else [pose]
            if isinstance(frames, dict):
                key = tuple((face, tuple(row)) for face, row in frames.items())
            else:
                key = tuple(frames)
            _, rooms = groups.setdefault(key, (frames, []))
            rooms.append(room)
        # Keep the most common frames as the fallback and reuse identical clips.
        ordered = sorted(groups.values(), key=lambda item: -len(item[1]))
        for i, (frames, rooms) in enumerate(ordered):
            when = " || ".join(f"stage==ROOM_{room}" for room in rooms) if i else None
            actor.animation(motion, frames, speed=speed, when=when)


class Look:
    def __init__(self, game, catalog, sprites, uid, target, index):
        self.game = game
        self.catalog = catalog
        self.sprites = sprites
        self.uid = uid
        self.target = target
        self.index = index
        self.sheets = [target.row.get("spriteSheetId")]
        self.states = {"": None}
        self.changing = False
        self.select = f"GS_LOOK_{index}()"
        self.sheet = f"gs_sheet_{index}"
        self.state = f"gs_anim_{index}"
        self.room = self.catalog.name("scene", uid)

    def action(self, site, cmd, args, variables):
        target = self.target
        ref = target.ref
        if not self.sheets[0]:
            raise ValueError("Give this actor a starting sprite before changing its animation")
        if cmd in ("EVENT_ACTOR_SET_SPRITE", "EVENT_PLAYER_SET_SPRITE"):
            self.changing = True
            uid = args.get("spriteSheetId")
            sheet = self.catalog.get("sprite", uid)
            if uid not in self.sheets:
                self.sheets.append(uid)
            dx = number(sheet.get("boundsX", 0), -128, 127, "sprite left") - target.left
            dy = number(sheet.get("boundsY", 0), -128, 127, "sprite top") - target.top
            w = number(sheet.get("boundsWidth", 16), 1, 128, "sprite width")
            h = number(sheet.get("boundsHeight", 16), 1, 128, "sprite height")
            body = f"HR_SHEET_BODY(&{ref},{dx},{dy},{w},{h})"
            return [("write", f"{self.sheet}={self.sheets.index(uid)}; {self.state}=0; {body}; {self.select}")]
        self.game.actors.playback.bind(target.name)
        if cmd == "EVENT_ACTOR_SET_STATE":
            self.changing = True
            name = string(args.get("spriteStateId", ""), "animation state name", empty=True)
            loop = args.get("loopAnim", True)
            if type(loop) is not bool:
                raise ValueError("Use a boolean loopAnim for the animation state")
            self.states.setdefault(name, site.path)
            index = list(self.states).index(name)
            return [("write", f"{self.state}={index}; hr_clip_end(&{ref},{2 if loop else 1}); {self.select}")]
        if cmd == "EVENT_ACTOR_SET_FRAME":
            offset = variables.value(args.get("frame"), site)
            action = f"hr_seek_frame(&{ref},(uint8_t)({offset}))"
        else:
            rate = number(args.get("speed", 3), 0, 255, "animation speed")
            action = f"hr_clip_set_mask(&{ref},{rate})"
        return [("write", f"if (!{ref}.clip) {{ {self.select}; }} {action}")]

    def frames(self):
        scene = self.catalog.get("scene", self.uid)
        original = None
        used = set()
        number(len(self.sheets) * len(self.states), 1, 255, "sheet and state combinations")
        for i, uid in enumerate(self.sheets):
            states = items(self.catalog.get("sprite", uid).get("states"), "sprite states", limit=64)
            for j, name in enumerate(self.states):
                actual = name if any(s.get("name") == name for s in states) else ""
                used.add(actual)
                if self.target.player:
                    body, clips = self.sprites.controller.load(scene, uid, self.target.face, actual)
                else:
                    body, clips = self.sprites.load(scene, uid, self.target.face, directional=True, state_name=actual)
                if original is None:
                    original = body
                if i and not j:
                    # Resizing preserves the original collision anchor. Draw
                    # the new sheet relative to that same point, once per sheet.
                    dx = body.offset[0] + body.left - original.left
                    dy = body.offset[1] + body.top - original.top
                    if (dx, dy) != original.offset:
                        actor = self.game.actors.types[self.target.name]
                        actor.origin(dx, dy, room=self.room, when=f"{self.sheet}=={i}")
                if (body.left, body.top, body.width, body.height) != (
                    original.left,
                    original.top,
                    original.width,
                    original.height,
                ):
                    self.game.actors.resize = True
                yield i, j, clips
        for name, where in self.states.items():
            if name and name not in used:
                self.catalog.diag.block(where, f"Missing animation state {name!r} on this actor's sprite sheets")

    def compile(self, moving):
        actor = self.game.actors.types[self.target.name]
        if self.changing:
            self.game.state(**{self.sheet: 0, self.state: 0})
            self.game.native(f"{self.sheet}={self.state}=0;", phase="enter")
            variant = f"({self.sheet}*{len(self.states)}+{self.state})"
        else:
            variant = "0"
        if self.target.player:
            delay = animation_speed(self.catalog.options.get("startAnimSpeed", 15))
            for i, j, clips in self.frames():
                if not i and not j:
                    continue
                when = f"stage==ROOM_{self.room} && {variant}=={i * len(self.states) + j}"
                for motion in MOTIONS:
                    if selection(actor, motion):
                        actor.animation(motion, track(clips, motion), speed=delay, when=when)
            call = "HR_CLIP(&hero,HR_CLIP_IDLE)"
        else:
            call = self.actor_tracks(actor, moving, variant)
        self.game.headers.append(f"#define {self.select} {call}")
        self.game.native(f"if (stage==ROOM_{self.room}) {{ {self.select}; }}", phase="enter")
        if moving:
            self.game.native(f"if (stage==ROOM_{self.room}) {{ {self.select}; }}", phase="events")

    def actor_tracks(self, actor, moving, variant):
        delay = animation_speed(self.target.row.get("animSpeed", 15))
        labels = {actor.clips["idle"].frames: "idle"} if "idle" in actor.clips else {}
        tables = []
        for _, _, clips in self.frames():
            row = []
            for group in ("idle", "run"):
                for face in DIRECTIONS:
                    frames = tuple(clips.get(group, clips["idle"])[face])
                    if frames not in labels:
                        label = f"gs_track{len(labels)}"
                        actor.animation(label, frames, speed=delay)
                        labels[frames] = label
                    row.append(labels[frames])
            tables.append(row)
        self.game.actors.track_maps[actor.name] = tables
        ref = self.target.ref
        walking = f"hr_actor_task[&{ref}-actors]" if moving else "0"
        return f"hr_tracks_{actor.name}(&{ref},{variant},{walking})"


class Looks:
    def __init__(self, game, catalog, sprites):
        self.game = game
        self.catalog = catalog
        self.sprites = sprites
        self.entries = {}

    def for_actor(self, uid, target):
        key = uid, target.name
        if key not in self.entries:
            self.entries[key] = Look(self.game, self.catalog, self.sprites, uid, target, len(self.entries))
        return self.entries[key]

    def finish(self, movers):
        for (uid, _), target in movers.items():
            self.for_actor(uid, target)
        for key, look in self.entries.items():
            if look.target.name not in self.game.actors.types:
                continue
            try:
                look.compile(key in movers)
            except ValueError as exc:
                resource = ("scene", look.uid) if look.target.player else ("actor", look.target.row["id"])
                self.catalog.diag.block(self.catalog.paths[resource], exc)
