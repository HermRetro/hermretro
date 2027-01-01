"""Recognize changes in the work, independently of the game genre or the order of authoring.

Signals only guide the model. A match cannot approve, reserve or block anything.
Only explicit decisions live in the game's plan.
"""

from __future__ import annotations

import re

_TOOLS = {
    "chromatic_scene_create": "layout",
    "chromatic_tilemap_create": "layout",
    "chromatic_tilemap_atlas_create": "layout",
    "chromatic_tilemap_edit": "layout",
    "chromatic_palette_create": "look",
    "chromatic_sprite_edit": "cast",
    "chromatic_actor_create": "cast",
    "chromatic_dialogue_preview": "writing",
    "chromatic_dialogue_update": "writing",
    "chromatic_music_compose": "sound",
    "chromatic_rom_build": "build",
    "chromatic_web_build": "build",
    "chromatic_graphics_grid": "draft",
    "chromatic_asset_import": "draft",
    "chromatic_asset_update": "draft",
    "vision_analyze": "draft",
}
_FILES = {"chromatic_project_script", "write_file", "patch"}
_PLAY = {"chromatic_emulator_step", "chromatic_emulator_replay", "chromatic_emulator_observe"}
_PROGRESS = "chromatic_plan_progress"
_SIGNALS = {
    "presentation": "cover title titlescreen menu",
    "sound": "music sound soundtrack sfx",
    "writing": "dialogue dialog story writing conversations scriptwriting narrative ending",
    "progression": "progression campaign unlocks rewards upgrades",
    "layout": (
        "layout layouts level levels course courses circuit circuits map maps tilemap track tracks "
        "route routes room rooms maze board dungeon arena terrain"
    ),
    "cast": "hero character characters cast rival rivals enemies sprites sprite protagonist",
    "look": "palette palettes colors colours background backgrounds scenery style art artwork",
    "play": "handling movement controls mechanics physics feel combat scoring rules pacing gameplay plays",
}
_AREAS = {word: area for area, terms in _SIGNALS.items() for word in terms.split()}
_WORD = re.compile("[A-Z]?[a-z]+|[A-Z]+(?![a-z])")
_HINTS = {
    "layout": "Compare layouts with tiles:8 sheet.png or map PNGs.",
    "look": "Compare the game's palettes or scenery.",
    "cast": "Compare actual character drafts.",
    "play": "Compare actual inputs, moments or settings.",
    "progression": "Compare progression with actual rewards or routes.",
    "writing": "Offer alternate in-game lines.",
    "sound": "Compare actual ROM excerpts with chromatic_plan_review.",
    "presentation": "Compare original title or cover drafts.",
}
_REVIEWS = {
    "style": "look",
    "levels": "layout",
    "sound": "sound",
    "presentation": "presentation",
    "title": "presentation",
    "cover": "presentation",
}


def _area(text):
    if not isinstance(text, str):
        return None
    for match in _WORD.finditer(text):
        if area := _AREAS.get(match[0].lower()):
            return area
    return None


def _decided_area(subject):
    # A course theme does not settle routes. A broad word anywhere in a label is
    # useful for a hint, but only a specific subject should silence later hints.
    if subject == "look":
        return "look"
    words = _WORD.findall(subject or "")
    return _AREAS.get(words[-1].lower()) if words else None


def _files(args, result, name, reserved):
    changed = result.get("changed", result.get("files_modified"))
    paths = changed if isinstance(changed, list) else [args.get("path")]
    # Look at names only. Never parse game code, or use the project/parent folder's name.
    fallback = None
    for path in paths[:16]:
        if not isinstance(path, str) or path.lower().endswith((".md", ".txt", ".log")):
            continue
        if area := _area(path.rsplit("/", 1)[-1]):
            if area in reserved:
                return area
            if fallback in (None, "draft"):
                fallback = area
        elif not fallback and path.lower().endswith(".png"):
            fallback = "draft"
    if name == "chromatic_project_script" and changed is None:
        return "draft"
    return fallback


def _signal(name, args, result, reserved):
    if name in _FILES:
        return _files(args, result, name, reserved)
    if name == _PROGRESS:
        tasks = args.get("tasks")
        if isinstance(tasks, list):
            for task in tasks:
                if not isinstance(task, dict) or task.get("state") not in ("now", "choose"):
                    continue
                if area := _area(task.get("name")):
                    return area
        return None
    area = _TOOLS.get(name)
    if area == "draft" or name == "chromatic_scene_create":
        for field in ("name", "kind", "assetPath", "sourcePath"):
            value = args.get(field)
            if isinstance(value, str) and (specific := _area(value.rsplit("/", 1)[-1])):
                return specific
    return area


def relevant(name):
    return isinstance(name, str) and (name in _TOOLS or name in _FILES or name in _PLAY or name == _PROGRESS)


def needs_arguments(name, result):
    """Avoid decoding scripts, large tool inputs and diffs when the result has everything we need."""
    if name in _FILES:
        return name != "chromatic_project_script" and "files_modified" not in result
    return name in (_PROGRESS, "chromatic_scene_create") or _TOOLS.get(name) == "draft"


class DesignCues:
    """One hint per distinct part of the game per turn. Keep unrelated changes quiet."""

    def __init__(self, plan):
        self.edit = plan.get("editing")
        settled = {label.casefold() for label in plan.get("delegatedTopics", ())}
        if not self.edit:
            settled.update(label.casefold() for label in plan.get("resolvedTopics", ()))
        self.topics = [name for name in plan.get("openTopics", ()) if name.casefold() not in settled]
        self.sample = "playtest" in plan.get("required", ()) and "level" not in plan.get("delegated", ())
        self.live = plan.get("live")
        self.passive = self.live or plan.get("cards", {}).get("brief", {}).get("controls") == []
        self.reserved = {}
        for name in self.topics:
            if area := _area(name):
                self.reserved.setdefault(area, name)
        self.skip = {_REVIEWS.get(stage) for stage in plan.get("delegated", ())}
        self.skip.update(_decided_area(name) for name in plan.get("delegatedTopics", []))
        if not self.edit:
            self.skip.update(_decided_area(name) for name in plan.get("resolvedTopics", []))
            for row in plan.get("decisions", []):
                if row.get("kind") in ("question", "compare"):
                    self.skip.add(_decided_area(row.get("subject") or row.get("topic")))
                else:
                    self.skip.add(_REVIEWS.get(row.get("kind")))
        self.seen = set()
        self.suggested = set()
        self.incidental = 0

    def wants_result(self, name):
        # The rest of a long emulator run may include hundreds of large image results.
        if name in _PLAY:
            return "tested" not in self.seen and bool(self.topics or self.sample)
        return True

    def _tested(self, name, result):
        if result.get("genuineEmulatorFrames") is False or result.get("diverged"):
            return None
        advanced = result.get("advancedFrames")
        if name == "chromatic_emulator_observe":
            # A passive scene can be ready without input. A handling choice needs actual play.
            if not self.passive or "play" in self.reserved or not result.get("genuineEmulatorFrames"):
                return None
        elif name == "chromatic_emulator_replay":
            replay = result.get("replay")
            if not isinstance(replay, dict) or replay.get("status") != "matched" or not replay.get("replayedActions"):
                return None
        elif type(advanced) is not int or advanced <= 0:
            return None
        self.seen.add("tested")
        topic = self.reserved.get("play")
        if topic:
            sample = "present unfinished then " if self.sample else ""
            return f"If playable, {sample}use chromatic_plan_ask now for {topic}. Compare real play: or tune: clips."
        if self.sample:
            return (
                "Once playable, present unfinished now. Pair a major open choice with real examples via "
                "chromatic_plan_ask, else review level."
            )
        return "If play reveals an open decision, compare real alternatives now via chromatic_plan_ask."

    def notice(self, name, args, result):
        if name in _PLAY:
            return self._tested(name, result)
        if self.edit and not self.topics and name in ("patch", "chromatic_dialogue_update", "chromatic_sprite_edit"):
            return None
        area = _signal(name, args, result, self.reserved)
        if not area or area in self.seen:
            return None
        self.seen.add(area)
        if area == "build":
            prompt = "Test open choices in play." if self.topics else ""
            if self.sample:
                prompt += " Verify before presenting unfinished."
            return prompt.strip() or None
        if area == "draft":
            for topic in self.topics:
                if topic not in self.suggested and _area(topic) not in ("play", "sound"):
                    self.suggested.add(topic)
                    return f"If drafts show {topic}, compare them now via chromatic_plan_ask."
            if self.live and not self.edit and self.incidental == 0:
                self.incidental += 1
                return "At the first meaningful visual fork, compare real project alternatives with chromatic_plan_ask."
            return None
        if name == _PROGRESS and result.get("nextStep"):
            return None
        if area in self.reserved:
            if self.reserved[area] in self.suggested:
                return None
            self.suggested.add(self.reserved[area])
            if area == "play":
                return f"Save {self.reserved[area]} for tested inputs. Use chromatic_plan_ask when playable."
            if area == "sound":
                return f"Ask about {self.reserved[area]} now. {_HINTS[area]}"
            return f"Use chromatic_plan_ask now for {self.reserved[area]}. {_HINTS[area]}"
        if area in self.skip or self.incidental >= 2:
            return None
        self.incidental += 1
        if self.live:
            return f"Before expanding, ask about unresolved {area} decisions now. {_HINTS[area]}"
        return f"Major choice still open? Ask before committing. {_HINTS[area]}"
