"""Consequential boundaries in a live game, independent of optional progress reports."""

from __future__ import annotations

import re
from pathlib import PurePath

from . import decision_types

__all__ = ["observes", "record", "sample"]

# Only creation and expansion are gated. Keep inspection, drafts, debugging,
# changes to existing work and isolated builds available at every boundary.
_CREATE = {"scene_create", "tilemap_create", "tilemap_compile"}
_AUTHOR = {"scene_apply", "scene_update", "asset_import", "script_edit"}
_EXPAND = _CREATE | {"asset_import", "actor_create", "trigger_create", "component_add"}
_AREAS = {
    "cover": "cover boxart",
    "start": "title titlescreen start menu",
    "ending": "ending endings finale",
    "layout": "level levels layout course route track map board world dungeon",
    "look": "palette style scenery background",
    "cast": "cast character hero rival",
}
_WORDS = {word: area for area, names in _AREAS.items() for word in names.split()}


def _area(label):
    if not isinstance(label, str):
        return None
    key = decision_types.key(label)
    if key in _AREAS or key == "name":
        return key
    return next((_WORDS[w] for w in re.findall("[a-z]+", key) if w in _WORDS), None)


def observes(plan, tool):
    """Skip library I/O after recording each milestone, including during long emulator runs."""
    if not plan or not plan.get("live") or plan.get("held") or plan.get("finish"):
        return False
    work = plan.get("activity", {})
    if tool == "emulator_step":
        return bool(plan.get("prototype") and "playtest" in plan["required"] and "level" not in plan["delegated"])
    if tool in _CREATE:
        return not work.get("scene")
    return tool in _AUTHOR and not work.get("authored")


def drafts(paths):
    """A single output batch of distinct PNG alternatives can prompt a comparison."""
    groups = {}
    for path in paths:
        if not isinstance(path, str) or not path.lower().endswith(".png"):
            continue
        stem = PurePath(path).stem.lower()
        head, _, tail = re.sub(r"[- ]", "_", stem).partition("_")
        if head not in _WORDS or not tail or tail.isdecimal():
            continue
        # Related parts of one asset, such as hero_left and hero_right, are not choices.
        if re.search(r"(?:^|_)(sheet|atlas|tiles|bg|mask|left|right|up|down|idle|walk|run|frame)\d*(?:_|$)", tail):
            continue
        groups.setdefault((PurePath(path).parent, head), set()).add(tail)
    return [_WORDS[head] for (_, head), files in groups.items() if len(files) >= 2]


def record(plan, tool, changed):
    """Return updated activity only when a new milestone needs to survive the turn."""
    if not plan or not plan.get("live") or plan.get("held") or plan.get("finish"):
        return None
    old = plan.get("activity", {})
    work = old.copy()
    if tool in _CREATE:
        work["scene"] = True
    elif tool == "project_script":
        ready = list(dict.fromkeys([*work.get("ready", []), *drafts(changed)]))
        if ready:
            work["ready"] = ready
    elif tool in _AUTHOR:
        work["authored"] = True
    if work != old:
        return work
    return None


def _settled(plan):
    labels = [*plan.get("delegatedTopics", []), *plan.get("resolvedTopics", [])]
    labels.extend(r.get("subject") or r["topic"] for r in plan["decisions"] if r["kind"] == "question")
    answered = {_area(label) for label in labels}
    for row in plan["decisions"]:
        if row["kind"] == "question":
            answered.update(row.get("areas", ()))
    return answered


def opportunity(plan):
    if not plan or not plan.get("live") or plan.get("finish"):
        return None
    ready = plan.get("activity", {}).get("ready", [])
    if not ready:
        return None
    settled = _settled(plan)
    return next((area for area in ready if area not in settled), None)


def boundary(plan, tool, args):
    if not plan or not plan.get("live") or plan.get("finish") or plan.get("previewDue"):
        return None
    name = tool.removeprefix("chromatic_")
    args = args if isinstance(args, dict) else {}
    if name not in _EXPAND and name not in ("rom_build", "game_info"):
        return None
    if args.get("dryRun") or (name == "rom_build" and args.get("sourcePath")):
        return None
    work = plan.get("activity", {})
    if name == "game_info":
        areas = {key for key, field in (("cover", "cover"), ("name", "title")) if args.get(field)}
    else:
        source = args.get("sourcePath") or args.get("assetPath") or ""
        areas = {_area(args.get("name")), _area(PurePath(str(source)).stem)} - {None}
    pending = next((s for s in plan.get("openTopics", []) if _area(s) in areas), None)
    if pending:
        return f"Reserved by the player. Use chromatic_plan_ask for {pending} before committing it."
    ready = opportunity(plan)
    if ready and (name == "rom_build" or ready in areas or (name in _EXPAND and not areas)):
        return f"Compare the {ready} alternatives now with chromatic_plan_ask. Use the project files."
    if name in _EXPAND and "direction" in plan["required"] and (plan.get("prototype") or work.get("scene")):
        return "Before expanding, ask one major choice via chromatic_plan_ask. Use real project alternatives."
    if (
        name in ("scene_create", "tilemap_create")
        and args.get("name")
        and "layout" in areas
        and work.get("scene")
        and "layout" not in _settled(plan)
    ):
        return "Before adding more levels, compare real layout alternatives with chromatic_plan_ask."
    return None


def sample(plan, when):
    """Present and reserve a verified build in the same registry transaction."""
    plan.update(
        shown="level",
        held=True,
        offer={"tuning": []},
        sample=when,
        capture={},
        review=plan["review"] + 1,
        questions=[],
        choices=[],
    )
