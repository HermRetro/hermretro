"""Bind world geometry, the shared player and interactive scene placements."""

from ...actors.rectangles import rectangle
from ...compiler.contract import number
from .looks import player_tracks
from .projectiles import ACTOR_HITS, PLAYER_HITS, hits
from .catalog import items, string
from .controller_options import interact, shooter
from .maps import Backgrounds, CONTROLLERS
from .palettes import Palettes
from .scripts import Scripts
from .sprites import Sprites, animation_speed, direction
from .targets import DIRECTIONS, placements
from .values import coordinate


def overridden(nodes, changes, depth=0):
    if depth > 18:
        raise ValueError("Prefab event nesting exceeds 18")
    result = []
    for event in items(nodes, "prefab events"):
        key = string(event.get("id"), "prefab event id")
        patch = changes.get(key, {})
        if not isinstance(patch, dict) or not isinstance(patch.get("args", {}), dict):
            raise ValueError(f"Expected arguments for prefab event {key}")
        children = event.get("children", {})
        args = event.get("args", {})
        if not isinstance(children, dict) or not isinstance(args, dict):
            raise ValueError(f"Malformed prefab event {key}")
        result.append(
            {
                **event,
                "args": {**args, **patch.get("args", {})},
                "children": {k: overridden(v, changes, depth + 1) for k, v in children.items()},
            }
        )
    return result


def placement(catalog, kind, row):
    uid = row.get("prefabId")
    if not uid:
        return row
    prefab = catalog.get(kind + "Prefab", uid)
    changes = row.get("prefabScriptOverrides", {})
    if not isinstance(changes, dict):
        raise ValueError("Expected a map of prefab event overrides")
    result = {**row, **prefab, "id": row["id"], "_resourceType": kind}
    for k, v in prefab.items():
        if k.lower().endswith("script"):
            result[k] = overridden(v, changes)
    return result


def check_scripts(row, allowed):
    unknown = [k for k, v in row.items() if k.lower().endswith("script") and v and k not in allowed]
    if unknown:
        raise ValueError(f"Port additional scripts {unknown}")


class Scenes:
    def __init__(self, catalog, game, variables, extensions):
        self.catalog = catalog
        self.diag = catalog.diag
        self.game = game
        catalog.palettes = Palettes(catalog, game)
        self.backgrounds = Backgrounds(catalog, game)
        self.sprites = Sprites(catalog, game)
        self.scripts = Scripts(catalog, game, variables, extensions, self.sprites)
        self.player = None
        self.outfits = []

    def convert(self):
        scenes = self.catalog.scenes()
        self.scripts.fields.prepare(scenes)
        self.sprites.controller.prepare(self.scripts.fields)
        for i, scene in enumerate(scenes):
            path = self.catalog.paths["scene", scene["id"]]
            try:
                room = self.backgrounds.room(scene)
                self.hero(scene, room, i == 0)
            except ValueError as exc:
                self.diag.block(path, exc)
        if self.player:
            player_tracks(self.player, self.outfits, animation_speed(self.catalog.options.get("startAnimSpeed", 15)))
        # Destinations can refer to any scene, including those later in the project.
        for scene in scenes:
            uid = scene["id"]
            path = self.catalog.paths["scene", uid]
            children = []
            for kind, row in self.catalog.children[uid]:
                resource = self.catalog.paths[kind, row["id"]]
                try:
                    children.append((kind, resource, placement(self.catalog, kind, row)))
                except ValueError as exc:
                    self.diag.block(resource, exc)
            self.scripts.targets[uid] = placements(
                self.game, self.catalog, uid, self.scripts.players.get(uid), children
            )
            self.scripts.launchers.begin(uid, path, children)
            try:
                check_scripts(scene, {"script", *PLAYER_HITS})
                hits(self.scripts, uid, path, scene)
                self.scripts.opening(uid, path + ".script", scene, children)
            except ValueError as exc:
                self.diag.block(path, exc)
            for kind, path, row in children:
                try:
                    if kind == "actor":
                        self.actor(scene, path, row)
                    else:
                        self.trigger(scene, path, row)
                except ValueError as exc:
                    self.diag.block(path, exc)
            self.scripts.launchers.finish()
        self.scripts.actors.finish()
        self.sprites.controller.finish()
        self.scripts.fields.finish()
        self.scripts.packets.finish()
        self.scripts.music.finish()
        self.catalog.palettes.finish()

    def hero(self, scene, room, first):
        uid = scene["id"]
        style = scene["type"]
        options = self.catalog.options
        defaults = options.get("defaultPlayerSprites", {})
        if not isinstance(defaults, dict):
            raise ValueError("Expected player sprites by scene type")
        sprite = scene.get("playerSpriteSheetId") or defaults.get(style)
        facing = direction(options.get("startDirection", "down"))
        if style == "LOGO":
            sprite = None
        body, clips = self.sprites.controller.load(scene, sprite, facing)
        floor = self.backgrounds.floors[uid]
        controller = "none" if floor.stationary else CONTROLLERS[style]
        self.scripts.players[uid] = (sprite, body, floor)
        # Studio follows the sprite origin plus eight pixels, independent
        # of the current collision box. Single-screen rooms cannot scroll.
        if len(room.rows[0]) > 20 or len(room.rows) > 18:
            self.game.camera.anchor(room, 8 - body.left, 8 - body.top)
        speeds = self.scripts.actors.speeds
        speeds.controllers.add(controller)
        if first:
            speed = speeds.place("player", options.get("startMoveSpeed", 1))
            x, y = coordinate(options.get("startX", 0)), coordinate(options.get("startY", 0))
            position = body.placement(x, y)
            if not floor.clear(body, *position["at"]):
                if candidate := floor.nearest(body, x // 8, y // 8):
                    self.diag.overrides["settings"] = candidate
                raise ValueError(
                    f"Player at {position['at']} overlaps a wall or boundary. Override settings.startX and startY in tiles or fix the collision box."
                )
            self.player = self.game.player(
                room=room,
                controller=controller,
                speed=speed,
                direction=-1 if facing == "left" else 1,
                restart=False,
                **position,
            ).origin(*body.offset)
            self.game.native(f"if (!ticks) facing=J_{facing.upper()};", phase="enter")
        elif self.player:
            self.game.spawn(self.player, room=room, controller=controller, **floor.spawn(body))
            self.player.origin(*body.offset, room=room)
        self.outfits.append((room.name, body.pose, clips))
        if style == "SHMUP":
            shooter(self.scripts.fields, facing)
        if style == "POINTNCLICK":
            self.game.use("pointer")
            self.game.hotspots.bind("a", None, None, "")

    def actor(self, scene, path, row):
        check_scripts(row, {"script", "startScript", "updateScript", *ACTOR_HITS})
        if row.get("frame"):
            number(row["frame"], 0, 255, "legacy frame")
            self.diag.note("Studio 4.3 starts on the sheet's first frame and ignores legacy actor.frame.")
        uid = scene["id"]
        room = self.catalog.name("scene", uid)
        name = self.catalog.name("actor", row["id"])
        units = row.get("coordinateType", "tiles")
        x = coordinate(row.get("x"), units)
        y = coordinate(row.get("y"), units)
        face = direction(row.get("direction", "down"))
        body, clips = self.sprites.load(scene, row.get("spriteSheetId"), face)
        options = body.placement(x, y)
        if "collisionExtraFlags" in row:
            extra = row["collisionExtraFlags"]
            names = {
                "1": "flag1",
                "2": "flag2",
                "3": "platform",
                "4": "solid",
                "solid": "solid",
                "platform": "platform",
            }
            if not isinstance(extra, list) or any(not isinstance(k, str) or k not in names for k in extra):
                raise ValueError("Use collisionExtraFlags with solid, platform or flag names 1–4")
            options["surface"] = " ".join(names[k] for k in extra)
        for key, option in (("isPinned", "pinned"), ("persistent", "always_awake")):
            value = row.get(key, False)
            if type(value) is not bool:
                raise ValueError(f"{key} needs a boolean")
            options[option] = value
        options["speed"] = self.scripts.actors.speeds.place(name, row.get("moveSpeed", 1))
        owner = row["id"]
        self.scripts.task(uid, path + ".updateScript", row.get("updateScript", []), start=True, loop=True, owner=owner)
        hits(self.scripts, uid, path, row, name)
        action = (
            ""
            if row.get("collisionGroup")
            else self.scripts.task(uid, path + ".script", row.get("script", []), owner=owner)
        )
        if action and scene["type"] != "POINTNCLICK":
            key = interact(self.scripts.fields.configured, scene["type"])
            actor = self.game.trigger(name, action, room=room, button=key, reach=8, facing=True, **options)
        else:
            actor = self.game.actor(name, room=room, **options)
            if action:
                # Studio tests actors before rectangular targets.
                self.game.hotspot(name, action, actor=name, room=room, priority=1)
        actor.origin(*body.offset)
        if face != "down":
            ref = self.game.actor_ref(name, room=room)
            self.game.native(f"if (stage==ROOM_{room}) {ref}.state={DIRECTIONS.index(face)};", phase="enter")
        # The idle track itself controls animation. Modern sheets no longer
        # require the legacy placement flag to play more than one frame.
        if clips and len(clips["idle"][face]) > 1:
            actor.animation("idle", clips["idle"][face], speed=animation_speed(row.get("animSpeed", 15)))

    def trigger(self, scene, path, row):
        check_scripts(row, {"script", "leaveScript"})
        uid = scene["id"]
        room = self.catalog.name("scene", uid)
        at = (coordinate(row.get("x")), coordinate(row.get("y")))
        width = coordinate(row.get("width", 1))
        height = coordinate(row.get("height", 1))
        options = self.scripts.fields.configured
        style = scene["type"]
        name = self.catalog.name("trigger", row["id"])
        rectangle(name, self.game.world.resolve(room), at, (width, height))
        start = self.scripts.task(uid, path + ".script", row.get("script", []), trigger=row["id"])
        if style == "POINTNCLICK":
            if start:
                self.game.hotspot(name, start, at=at, size=(width, height), room=room)
            if row.get("leaveScript"):
                self.diag.note("Point-and-click triggers use confirmation only. Leave scripts are inactive.")
            return
        end = self.scripts.task(uid, path + ".leaveScript", row.get("leaveScript", []), trigger=row["id"])
        if not start and not end:
            return
        camera = style == "SHMUP" and options["SHOOTER_TRIGGER_ACTIVATION"] == "ON_SCREEN_ENTER"
        button = None
        if style == "PLATFORM" and start:
            force = options["INPUT_PLATFORM_FORCE_TRIGGER"]
            if force != "FALSE":
                button = force.removeprefix("INPUT_").removesuffix("_PRESSED").lower()
        self.game.zone(name, start, at=at, size=(width, height), room=room, leave=end, button=button, camera=camera)
