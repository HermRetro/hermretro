"""Curated game-making vocabulary and the indexed HermRetro Engine calls it can suggest."""

import re
from dataclasses import dataclass

from . import art_kits


@dataclass(frozen=True)
class Focus:
    topic: str
    method: str | None
    cues: tuple[str, ...]
    keyword: str = ""
    page: str = ""

    def supported(self, guidance):
        if self.topic in art_kits.SUMMARIES:
            return True  # Bundled offline tools do not depend on a runtime conversion.
        calls = guidance.topic(self.topic).get("calls", [])
        if self.method is None:
            return bool(calls)
        if guidance.signatures.get("api:" + self.method) not in calls:
            return False
        options = guidance.call_options.get(self.method)
        if not self.keyword or (isinstance(options, list) and self.keyword in options):
            return True
        # Some options are explicit boolean parameters rather than **options.
        signature = guidance.signatures["api:" + self.method]
        return bool(re.search(rf"[(,]\s*{self.keyword}\s*=\s*False\s*[,)]", signature))

    def hint(self, guidance):
        target = "api:" + self.method if self.method else self.topic
        result = {"inspect": [target]}
        signature = guidance.signatures.get(target)
        if signature and len(signature) <= 136:
            result["calls"] = [signature]
        if self.keyword:
            result["use"] = f"{self.keyword}=True"
        if self.page:
            result["reference"] = f"references/{self.page}.md"
        return result


# Each cue names concepts that belong together, in any order. Shortcuts are
# checked against the active game's index. A related mechanic is still searchable
# when an older game does not expose a particular call.
FOCUS = (
    Focus(
        art_kits.ART,
        None,
        ("bare sprite", "bare art", "kit art", "gbdk sprite", "bare metasprite", "palette conflict", "gbdk palette"),
        page="bare",
    ),
    Focus(
        art_kits.LETTERING,
        None,
        ("bare font", "bare glyph", "bare 2bpp", "gbdk font", "gbdk 2bpp", "offline lettering", "kit lettering"),
        page="bare",
    ),
    Focus(
        "api:studio", "StudioProject.name", ("source variable", "studio local", "source actor"), page="studio-checks"
    ),
    Focus("api:studio", "StudioProject.events", ("source event", "event override", "find branch")),
    Focus(
        "api:studio",
        "StudioProject.report",
        ("preflight", "import blocker", "repair import", "repair background"),
        page="studio-ports",
    ),
    Focus("api:studio", "StudioProject", ("studio plugin", "studio port", "studio extension"), page="studio-ports"),
    Focus("api:studio", "StudioProject", ("gbsproj", "gb studio", "studio import", "project zip"), page="studio"),
    Focus("api:gbvm", "g.gbvm", ("gbvm", "vm", "rpn"), page="gbvm"),
    Focus("api:events", "g.call", ("native event", "typed plugin", "c plugin", "plugin scaffold"), page="plugin-api"),
    Focus(
        "api:events",
        "g.event",
        (
            "custom event",
            "typed event",
            "custom action",
            "event argument",
            "event parameter",
            "reusable script",
            "reusable action",
            "action argument",
        ),
    ),
    Focus("api:events", "g.call", ("invoke event", "plugin event", "plugin action", "call event"), page="plugin-api"),
    Focus(
        "api:checks",
        "scenario.until",
        ("until condition", "test until", "verify until", "wait field", "wait page", "wait variable"),
        page="timing",
    ),
    Focus(
        "api:checks",
        "g.reboot",
        ("verify power", "test restart", "test reboot", "verify restart", "reboot slot", "cold boot"),
        page="saves",
    ),
    Focus(
        "api:checks",
        "g.milestones",
        (
            "test order",
            "test before first",
            "test after first",
            "check order",
            "count press",
            "many press",
            "test button press",
        ),
        page="timing",
    ),
    Focus("api:checks", "scenario.prove", ("verify sound", "prove sound", "verify audio", "test audio"), "audio"),
    Focus(
        "api:checks",
        "scenario.same_as",
        (
            "compare screen",
            "same pixel",
            "same screen",
            "match screenshot",
            "visual difference",
            "compare screenshot",
            "pixel difference",
        ),
    ),
    Focus("api:checks", "scenario.prove", ("prove button", "prove input", "prove press", "negative control")),
    Focus(
        "api:checks",
        "g.timing",
        ("flaky timing", "timing assertion", "timing window", "measure jump", "jump difficulty"),
    ),
    Focus(
        "api:checks",
        "g.test",
        ("assertion", "verify", "simulate button", "simulate frame", "test input", "test route", "check win"),
    ),
    Focus(
        "api:device",
        None,
        ("detect hardware", "color handheld", "detect color", "cgb", "gba", "monochrome support", "dmg cartridge"),
        page="devices",
    ),
    Focus(
        "api:device",
        "g.shades",
        ("monochrome shade", "dmg palette", "grayscale sprite", "grey scale palette", "obp0", "obp1"),
        page="devices",
    ),
    Focus(
        "api:device",
        "g.sgb.pad",
        (
            "second controller",
            "extra controller",
            "separate controller",
            "two controller",
            "four controller",
            "2 controller",
            "4 controller",
            "sgb multiplayer",
            "sgb controller",
        ),
        page="devices",
    ),
    Focus(
        "api:device",
        "g.sgb.style",
        ("sgb color", "sgb palette", "super boy color", "super boy palette"),
        page="devices",
    ),
    Focus("api:device", "g.sgb.border", ("sgb border", "television border", "super boy border"), page="devices"),
    Focus("link", None, ("connect handheld", "connect boy", "exchange data", "serial multiplayer"), page="peripherals"),
    Focus("api:art", "g.art.aseprite", ("aseprite", "packed atlas", "animation tag"), page="images"),
    Focus(
        "api:art",
        "g.art.sheet",
        ("sprite png", "sprite sheet", "bitmap frame", "strip icon", "sprite strip", "icon sheet", "sprite atlas"),
    ),
    Focus("api:art", "g.background", ("quantize", "reduce color", "limit color", "background png")),
    Focus("api:art", "encode_tiles", ("2bpp", "encode tile", "tile bitplane")),
    Focus("api:maps", "g.world.maze", ("maze", "generate labyrinth", "procedural labyrinth"), page="worlds"),
    Focus("api:maps", "g.world.load", ("tiled map", "ldtk", "tiled level", "tiled json")),
    Focus("api:maps", "g.world.import_rooms", ("import room", "room json")),
    Focus("api:game", "g.states", ("state machine", "title state", "result state")),
    Focus("api:game", "g.native", ("native hook", "c hook", "own c")),
    Focus("api:game", "g.state", ("define field", "declare field", "state variable")),
    Focus("api:controller", "g.motion.on", ("movement callback", "motion callback", "dash ready")),
    Focus("api:controller", "g.motion.set", ("force knockback", "force jump", "force dash")),
    Focus(
        "actors",
        "g.actor",
        ("pinned", "pin screen", "fixed screen sprite", "fixed camera sprite", "pin camera sprite"),
        "pinned",
    ),
    Focus("api:game", "Game", ("original boy", "dmg support", "dmg color", "dmg target", "monochrome target")),
    Focus("bodies", "g.platform", ("move platform", "ride platform", "lift platform")),
    Focus("camera", "g.camera.follow", ("look ahead", "follow view", "smooth view", "smooth camera", "lookahead")),
    Focus("contact", "g.checkpoint", ("respawn point", "retry flag", "restart flag", "save point")),
    Focus("interface", "g.ui.meter", ("meter", "health bar", "energy bar", "progress bar")),
    Focus("combat", "g.combat.block", ("parry", "perfect block", "timed block")),
    Focus("palettes", "g.recolor", ("recolor sprite", "change sprite color", "swap palette")),
    Focus("numbers", None, ("dice", "random number", "random roll")),
    Focus("raster", "g.band", ("parallax", "scroll slow", "scroll layer", "scroll different speed", "slow background")),
    Focus("timers", "g.timer", ("every second", "every frame", "repeat delay", "repeat interval")),
    Focus("tactics", "g.tactics.reach", ("move range", "reach square", "movement cost", "reachable tile")),
    Focus("actors", "g.actor", ("offscreen awake", "keep awake", "always awake"), "always_awake"),
    Focus("actors", "actor.origin", ("sprite offset", "artwork origin", "sprite hitbox align")),
    Focus("actors", "actor.animation", ("walk cycle", "run cycle", "idle cycle", "switch cycle", "pose cycle")),
    Focus("actors", "actor.pose", ("costume", "outfit", "skin swap")),
    Focus(
        "animation",
        "actor.animation",
        ("walk animation", "character animation", "animation track", "walk clip", "run clip", "knockback pose"),
    ),
    Focus("camera", "g.camera.bounds", ("limit view", "restrict view", "view reveal room", "view bound")),
    Focus("interface", "g.ui.hearts", ("heart row", "show heart", "display heart", "health heart")),
    Focus(
        "interface",
        "g.menu",
        (
            "pick reply",
            "select reply",
            "choose answer",
            "pick answer",
            "conversation reply",
            "dialogue choice",
            "conversation choice",
            "conversation option",
        ),
        page="screens",
    ),
    Focus("interface", "g.ui.font", ("font", "typeface", "glyph sheet")),
    Focus("interface", "g.hud", ("leading zero", "format score", "minute second", "display countdown"), page="screens"),
    Focus(
        "interface",
        "g.dialogue",
        ("typewriter", "type speed", "speech bubble", "text speed", "dialogue wait", "conversation"),
        page="screens",
    ),
    Focus("overlay", "g.ui.overlay", ("slide panel", "move window", "window cutoff")),
    Focus(
        "interface",
        "g.dialogue",
        ("nonmodal", "timed notice", "show notice", "toast", "text pause", "pause key", "line pause"),
        page="screens",
    ),
    Focus("encounters", "actor.react", ("alert delay", "guard alarm", "enemy react", "keep alert"), page="actors"),
    Focus(
        "audio",
        "g.audio.diagnostics",
        ("sound cut", "effect drop", "channel conflict", "sound diagnostic"),
        page="sound",
    ),
    Focus("audio", "g.audio.vary", ("sound variant", "vary effect", "effect pitch"), page="sound"),
    Focus("audio", "g.audio.stop", ("stop effect", "stop sound")),
    Focus("audio", "g.audio.reserve", ("reserve channel", "effect music", "music priority"), page="score"),
    Focus("audio", "g.audio.intensity", ("mute channel", "music layer", "mute music")),
    Focus("particles", "g.burst", ("dust", "spark", "confetti", "particle burst"), page="effects"),
    Focus(
        "animation",
        "g.animated_tile",
        ("flicker torch", "flicker tile", "tile animation", "cycle tile", "animate water"),
    ),
    Focus("town", "g.town.schedule", ("work home", "npc day", "npc night", "daily routine", "daily schedule")),
    Focus(
        "inventory",
        "g.inventory.recipe",
        (
            "craft item",
            "combine item",
            "craft ingredient",
            "craft material",
            "mix ingredient",
            "mix potion",
            "combine ingredient",
            "combine potion",
        ),
        page="rpg",
    ),
    Focus("inventory", "g.inventory.wallet", ("wallet", "currency", "gold coin"), page="rpg"),
    Focus("waves", "g.wave", ("enemy wave", "enemy batch", "enemy group defeat", "spawn group")),
    Focus("audio", "g.audio.on_beat", ("music beat", "wait beat", "sync beat")),
    Focus("lighting", "g.lighting.tint", ("dark", "illumination", "glow", "daylight", "dusk", "tint"), page="effects"),
    Focus(
        "inventory",
        "g.inventory.add",
        ("refuse pickup", "full inventory", "pickup limit", "item capacity", "stack limit"),
        page="rpg",
    ),
    Focus(
        "projectiles",
        "g.shots.define",
        ("pierce shot", "shot pass through", "shot through hit", "shot multiple target", "shoot through enemy"),
        "pierce",
        page="combat",
    ),
    Focus("projectiles", "g.shots.fire", ("fire shot", "launch shot", "shoot arrow", "shoot bolt")),
    Focus("cable", "g.link.transfer", ("exchange byte", "transfer byte", "send byte"), page="peripherals"),
    Focus(
        "rewind",
        "g.rewind",
        ("rewind time", "backward gameplay", "backward time", "reverse time", "scrub time", "restore moment"),
    ),
    Focus("pointer", "g.hotspot", ("cursor icon", "cursor target", "click target", "click object", "cursor hover")),
    Focus("puzzle", "g.puzzle.plate", ("crate switch", "pressure plate", "stand switch", "floor pad", "floor switch")),
    Focus("save", None, ("plugin field version", "plugin save", "saved plugin state"), page="plugin-api"),
    Focus("save", "g.save.menu", ("erase slot", "delete slot", "erase save", "delete save"), page="saves"),
    Focus("save", None, ("preview slot", "preview save", "show slot"), page="saves"),
    Focus("save", "g.save.migrate", ("migrate", "save upgrade", "old save", "save version"), page="saves"),
    Focus("shooter", "g.shooter", ("autoscroll", "auto scroll", "scroll space"), page="shooter"),
    Focus(
        "tasks",
        "g.task",
        (
            "cancel script",
            "stop script",
            "background task",
            "same time move",
            "same time script",
            "parallel task",
            "parallel script",
            "run two script",
        ),
        page="tasks",
    ),
    Focus(
        "tasks", "g.sequence", ("parallel command", "parallel cutscene", "parallel walk", "walk camera"), page="scenes"
    ),
    Focus(
        "contact",
        "g.zone",
        (
            "large trigger",
            "trigger region",
            "rectangular trigger",
            "enter zone",
            "leave zone",
            "enter rectangle",
            "walk rectangle",
            "step region",
        ),
        page="actors",
    ),
    Focus("contact", "g.door", ("one way door", "locked exit", "locked door")),
    Focus("world", None, ("return stack", "room stack", "push room"), page="scenes"),
    Focus(
        "world",
        "g.world.clear",
        ("clear destination", "check destination", "safe teleport", "teleport solid"),
        page="scenes",
    ),
    Focus("world", "g.room", ("large level", "large room", "large map", "scroll world"), page="worlds"),
    Focus(
        "world",
        "g.terrain",
        (
            "change wall",
            "change terrain",
            "edit terrain",
            "destructible wall",
            "replace tile",
            "turn wall",
            "tagged tile",
            "mud",
            "ice floor",
            "ice tile",
            "slippery floor",
            "through ledge",
            "one way platform",
        ),
        page="terrain",
    ),
    Focus("combat", "actor.attack", ("attack frame", "swing frame", "strike window"), page="attacks"),
    Focus(
        "motion",
        "actor.movement",
        ("jump buffer", "jump before landing", "jump after ledge", "coyote"),
        page="movement",
    ),
    Focus("motion", "actor.movement", ("move after release", "stop slide", "inertia", "acceleration", "friction")),
)


# These cues refine the winning topic only. For example a "gate" could be a
# circuit, a door or a sensor. Leave that choice to the package ranking.
ACTIONS = (
    Focus("actors", "actor.animation", ("frame hitbox", "frame box"), page="animation"),
    Focus("actors", "actor.origin", ("sprite hitbox sit", "sprite anchor")),
    Focus("actors", "g.prefab", ("prefab",)),
    Focus("actors", "g.spawn", ("spawn",)),
    Focus("animation", "g.animated_tile", ("tile",)),
    Focus("api:art", "canvas.stamp", ("stamp",)),
    Focus("api:device", "g.sgb.border", ("border",)),
    Focus("api:studio", "StudioProject.report", ("open", "old", "fail", "error"), page="studio-ports"),
    Focus("api:maps", "g.world.layout", ("layout",)),
    Focus("api:checks", "g.reboot", ("reboot",)),
    Focus("api:checks", "g.timing", ("timing",)),
    Focus("api:checks", "g.milestones", ("button once", "button count", "count press"), page="timing"),
    Focus("audio", "g.audio.load_effect", ("fx hammer", "vgm", "import effect")),
    Focus("audio", "g.audio.footsteps", ("footstep",)),
    Focus("audio", "g.audio.on_beat", ("beat",)),
    Focus(
        "bodies",
        "g.platform",
        ("moving platform", "platform move", "ride platform", "vertical platform", "horizontal platform"),
    ),
    Focus("camera", "g.camera.reset_bounds", ("reset", "restore", "release limit")),
    Focus("camera", "g.camera.limit", ("live limit", "arena lock", "limit during", "lock during")),
    Focus("camera", "g.camera.window", ("rectangle", "frame area", "window region")),
    Focus("camera", "g.camera.bounds", ("bound", "limit", "lock", "clamp")),
    Focus("camera", "g.camera.anchor", ("camera anchor", "camera off center", "camera during crouch")),
    Focus("camera", "g.camera.follow", ("follow", "smooth", "ahead")),
    Focus("contact", "g.zone", ("zone",), page="actors"),
    Focus("contact", "g.door", ("door", "exit")),
    Focus("contact", "g.checkpoint", ("checkpoint",)),
    Focus("encounters", "g.enemy", ("enemy", "ambush", "guard", "turret", "patrol")),
    Focus("interface", "g.ui.hearts", ("heart",)),
    Focus("interface", "g.ui.meter", ("bar", "meter")),
    Focus("interface", "g.dialogue", ("portrait", "dialogue"), page="screens"),
    Focus("lighting", "g.lighting.fade", ("fade",)),
    Focus("link", None, ("cable", "serial", "link"), page="peripherals"),
    Focus("motion", "actor.ability", ("wall jump", "double jump", "dash", "swim", "climb")),
    Focus("printer", "g.printer.capture", ("screen", "capture", "snapshot")),
    Focus("printer", "g.printer.image", ("photo", "image", "postcard")),
    Focus("progression", "g.progress.levels", ("level", "experience")),
    Focus("progression", "g.progress.skill", ("skill",)),
    Focus("puzzle", "g.puzzle.gate", ("gate",)),
    Focus("raster", "g.band", ("reflection", "parallax", "distortion", "wave")),
    Focus("rewind", "g.rewind", ("time", "rewind", "reverse")),
    Focus("save", "g.save.enable", ("save", "slot", "autosave", "power")),
    Focus("timers", "g.tween", ("ease", "tween", "interpolate")),
    Focus("timers", "g.timer", ("timer", "delay")),
    Focus("town", "g.town.schedule", ("schedule",)),
    Focus("town", "g.town.relationship", ("relationship",)),
    Focus("travel", "g.travel.add", ("destination",)),
    Focus("projectiles", "g.shots.fire", ("aim", "target", "fire")),
    Focus("waves", "g.wave", ("wave", "batch", "spawn")),
)
