"""Translate game-making vocabulary into supported V3 topics and call names."""

import re
from dataclasses import dataclass


@dataclass(frozen=True)
class Focus:
    topic: str
    method: str | None
    cues: tuple[str, ...]
    keyword: str = ""
    page: str = ""

    def supported(self, guidance):
        calls = guidance.topic(self.topic).get("calls", [])
        if self.method is None:
            return bool(calls)
        if guidance.signatures.get("api:" + self.method) not in calls:
            return False
        options = guidance.call_options.get(self.method)
        return not self.keyword or (isinstance(options, list) and self.keyword in options)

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
    Focus("api:events", "g.event", ("custom event", "typed event", "custom action", "event argument")),
    Focus("api:events", "g.call", ("invoke event", "plugin event", "plugin action", "call event")),
    Focus("api:checks", "scenario.same_as", ("compare screen", "same pixel", "same screen", "match screenshot")),
    Focus("api:checks", "scenario.prove", ("prove button", "prove input", "prove press", "negative control")),
    Focus("api:checks", "g.timing", ("flaky timing", "timing assertion", "timing window")),
    Focus(
        "api:checks",
        "g.test",
        ("assertion", "verify", "simulate button", "simulate frame", "test input", "test route", "check win"),
    ),
    Focus(
        "api:device",
        None,
        ("detect hardware", "color handheld", "detect color", "cgb", "gba", "monochrome support"),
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
    Focus("api:art", "g.art.sheet", ("sprite png", "sprite sheet", "bitmap frame")),
    Focus("api:art", "g.background", ("quantize", "reduce color", "limit color", "background png")),
    Focus("api:art", "encode_tiles", ("2bpp", "encode tile", "tile bitplane")),
    Focus("api:maps", "g.world.load", ("tiled map", "ldtk", "tiled level", "tiled json")),
    Focus("api:maps", "g.world.import_rooms", ("import room", "room json")),
    Focus("api:game", "g.states", ("state machine", "title state", "result state")),
    Focus("api:game", "g.native", ("native hook", "c hook", "own c")),
    Focus("actors", "g.actor", ("pinned", "pin screen", "fixed screen sprite"), "pinned"),
    Focus("actors", "g.actor", ("offscreen awake", "keep awake", "always awake"), "always_awake"),
    Focus("actors", "actor.origin", ("sprite offset", "artwork origin", "sprite hitbox align")),
    Focus("actors", "actor.pose", ("costume", "outfit", "skin swap")),
    Focus("animation", "actor.animation", ("walk animation", "character animation", "animation track")),
    Focus("interface", "g.ui.font", ("font", "typeface", "glyph sheet")),
    Focus("interface", "g.hud", ("leading zero", "format score", "minute second", "display countdown"), page="screens"),
    Focus(
        "interface",
        "g.dialogue",
        ("typewriter", "type speed", "speech bubble", "text speed", "dialogue wait"),
        page="screens",
    ),
    Focus("overlay", "g.ui.overlay", ("slide panel", "move window", "window cutoff")),
    Focus(
        "interface",
        "g.dialogue",
        ("nonmodal", "timed notice", "show notice", "toast", "text pause", "pause key", "line pause"),
        page="screens",
    ),
    Focus("audio", "g.audio.stop", ("stop effect", "stop sound")),
    Focus("audio", "g.audio.reserve", ("reserve channel",)),
    Focus("audio", "g.audio.intensity", ("mute channel", "music layer", "mute music")),
    Focus("particles", "g.burst", ("dust", "spark", "confetti", "particle burst"), page="effects"),
    Focus("lighting", "g.lighting.tint", ("dark", "illumination", "glow", "daylight", "dusk"), page="effects"),
    Focus("projectiles", "g.shots.fire", ("fire bullet", "launch projectile", "piercing shot")),
    Focus("pointer", "g.hotspot", ("cursor icon", "cursor target", "click target", "click object", "cursor hover")),
    Focus("puzzle", "g.puzzle.plate", ("crate switch", "pressure plate", "stand switch")),
    Focus("save", None, ("plugin field version", "plugin save", "saved plugin state"), page="plugin-api"),
    Focus("save", "g.save.migrate", ("migrate", "save upgrade", "old save", "save version"), page="saves"),
    Focus("shooter", "g.shooter", ("autoscroll", "auto scroll", "scroll space"), page="shooter"),
    Focus("tasks", "g.task", ("cancel script", "stop script", "background task"), page="tasks"),
    Focus(
        "tasks", "g.sequence", ("parallel command", "parallel cutscene", "parallel walk", "walk camera"), page="scenes"
    ),
    Focus("world", None, ("return stack", "room stack", "push room"), page="scenes"),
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
        ),
        page="terrain",
    ),
    Focus("motion", "actor.movement", ("move after release", "stop slide", "inertia", "acceleration", "friction")),
)


_FORMS = {
    "gamepad": "controller",
    "joypad": "controller",
    "automatically": "auto",
    "scrolling": "scroll",
    "colour": "color",
    "walking": "walk",
    "sliding": "slide",
    "moving": "move",
    "pressing": "press",
    "typing": "type",
    "larger": "large",
    "bigger": "large",
    "releasing": "release",
    "showing": "show",
    "displaying": "display",
    "changing": "change",
    "firing": "fire",
}


def positive(query):
    """Do not point at a call the user excluded from a compound request."""
    return re.sub(
        r"\b(?:no|not|without|never|avoid|exclude|remove)\b[^,.;]*?(?=\b(?:and|but|instead)\b|[,.;]|$)", " ", query
    )


def focus(words, guidance):
    """Prefer the most specific supported match, preserving stable order for ties."""
    words = {_FORMS.get(word, word) for word in words}
    best, strength = None, 0
    for item in FOCUS:
        for cue in item.cues:
            tokens = cue.split()
            if len(tokens) > strength and words.issuperset(tokens) and item.supported(guidance):
                best, strength = item, len(tokens)
    return best
