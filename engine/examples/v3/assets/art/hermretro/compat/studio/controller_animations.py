"""Resolve controller animation overrides on the actual player sheets used in each room."""

from .catalog import items
from .project_options import ANIMATIONS, SWITCHES

CLIP_NAMES = {"WALL_SLIDE": "slide", "LADDERS": "climb"}


def enabled(style, action, options):
    if action == "WALL_SLIDE":
        return options["FEAT_PLATFORM_WALL_JUMP"] and options["FEAT_PLATFORM_JUMP"]
    switch = f"FEAT_{style}_{action}"
    return switch not in SWITCHES or options[switch]


def track(clips, motion):
    if motion in ("fall", "float", "slide", "dash", "knockback") and motion not in clips and "jump" in clips:
        return clips["jump"]
    if motion == "walk" and motion not in clips:
        return clips.get("run", clips["idle"])
    return clips.get(motion, clips["idle"])


class ControllerAnimations:
    def __init__(self, sprites):
        self.sprites = sprites
        self.rules = {}
        self.pending = {}

    def prepare(self, fields):
        for style, actions in ANIMATIONS.items():
            if style not in fields.scenes:
                continue
            for action in actions:
                key = f"{style}_{action}_ANIM"
                name = fields.configured[key]
                if name and enabled(style, action, fields.configured):
                    motion = CLIP_NAMES.get(action, action.lower())
                    self.rules.setdefault(style, {})[motion] = (key, name)
                    self.pending[key] = (fields.sources[key], name)

    def load(self, scene, uid, facing, state_name=""):
        platform = scene["type"] == "PLATFORM"
        body, clips = self.sprites.load(scene, uid, facing, directional=True, platform=platform, state_name=state_name)
        if self.rules and "jump" in clips:
            # Keep the default descent when a controller overrides only takeoff.
            clips["fall"] = clips["jump"]
        rules = self.rules.get(scene["type"])
        # Explicit script states keep precedence. A sheet swap back to the
        # default state restores the overrides of the new sheet.
        if state_name or not rules or not uid:
            return body, clips
        game = self.sprites.game
        game.motion.enabled = True
        game.motion.tuning.expressions["STUDIO_POSES"] = 1
        states = items(self.sprites.catalog.get("sprite", uid).get("states"), "sprite states", limit=64)
        available = {s.get("name") for s in states if isinstance(s.get("name"), str)}
        if "run" in rules:
            clips["walk"] = track(clips, "walk")
        for motion, (key, name) in rules.items():
            if name not in available:
                clips.setdefault(motion, clips["idle"])
                continue
            self.pending.pop(key, None)
            _, choice = self.sprites.load(scene, uid, facing, directional=True, platform=platform, state_name=name)
            clips[motion] = track(choice, motion)
        return body, clips

    def finish(self):
        for key, (path, name) in self.pending.items():
            self.sprites.catalog.diag.block(path, f"{key}: no player sheet has animation state {name!r}")
