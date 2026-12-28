"""Bookkeeping for a live game. Observe successful work and offer a verified sample once."""

from __future__ import annotations

import re
from pathlib import Path

from ..build import pipeline, plan_activity, plan_stages
from ..game import direct_play, freshness, play
from . import bindings


def record(registry, profile, ids, root, tool, changed=()):
    if tool == "project_script" and not any(name.lower().endswith(".png") for name in changed):
        return
    find = bindings.plan_in(profile, ids=ids)
    with registry.locked():
        data = registry.load()
        bound = find(data)
        if not bound or bound.get("projectRoot") != root:
            return
        work = plan_activity.record(plan_stages.own(bound, profile), tool, changed)
        if work is not None:
            bound["stages"]["activity"] = work
            registry.save(data)


def start(registry, entry):
    if not entry or not entry.get("stages", {}).get("live"):
        return
    # Once, before the agent's first edit. Never offer the untouched template.
    digest = freshness.source_digest(Path(entry["projectRoot"]))
    if not digest:
        return
    with registry.locked():
        data = registry.load()
        current = data["games"].get(entry["id"])
        if current and current.get("session") == entry.get("session") and current.get("stages") == entry.get("stages"):
            current["stages"].setdefault("activity", {})["starter"] = digest
            registry.save(data)


def _eligible(plan):
    return bool(
        plan
        and plan.get("live")
        and not (plan["held"] or plan["closed"] or plan["retryTool"] or plan.get("previewDue"))
        and "playtest" in plan_stages.required(plan)
    )


def _input(hold):
    return isinstance(hold, dict) and (
        hold.get("buttons")
        or re.search(r"\b(?:a|b|start|select|left|right|up|down)\b", str(hold.get("inputs", "")), re.I)
    )


def observe_input(registry, profile, ids, root, args, result, chat):
    """A changing display after controller input is evidence for a playtest, never approval."""
    if (
        result.get("genuineEmulatorFrames") is not True
        or result.get("diverged")
        or type(result.get("advancedFrames")) is not int
        or result["advancedFrames"] <= 0
        or (result.get("execution") or {}).get("status", "completed") != "completed"
        or not result.get("romSha256")
    ):
        return
    frames = [
        s["sha256"]
        for s in result.get("samples", ())
        if isinstance(s, dict) and re.fullmatch("[a-f0-9]{64}", str(s.get("sha256", "")))
    ]
    if not frames:
        return
    kind, entry = registry.binding_for(profile, ids)
    if kind != "game" or entry.get("projectRoot") != root:
        return
    plan = plan_stages.own(entry, profile)
    build = entry.get("lastBuild") or {}
    if not _eligible(plan) or not plan.get("prototype") or build.get("sha256") != result["romSha256"]:
        return
    work = plan["activity"]
    # Older sessions lack a starter digest. Wait for an observed authoring change.
    if not (work.get("starter") or work.get("authored") or work.get("scene")):
        return
    first = work.get("frame", {})
    if first.get("rom") != build["sha256"]:
        first = {}
    pressed = bool(result.get("appliedButtons") or _input(args) or any(_input(step) for step in args.get("route", ())))
    # Compare with the most recent idle display, not an old boot screen. A
    # single sampled hold without a previous frame cannot demonstrate change.
    if not pressed or not any(f != first.get("image", frames[0]) for f in frames):
        if first.get("image") != frames[-1]:
            with registry.locked():
                data = registry.load()
                current = bindings.plan_in(profile, ids=ids)(data)
                if current and current.get("lastBuild") == build and current.get("stages") == entry["stages"]:
                    current["stages"].setdefault("activity", {})["frame"] = {
                        "rom": build["sha256"],
                        "image": frames[-1],
                    }
                    registry.save(data)
        return

    path = Path(root)
    sources = freshness.source_digest(path)
    if not sources or pipeline.rom_state(path, build, sources)["problem"]:
        return
    web = entry.get("lastWebExport")
    if direct_play.playable(path, build) is None and not play.playable_freshness(path, build, web, sources)[0]:
        return

    def reserve(current, when):
        if any(
            current.get(k) != entry.get(k) for k in ("session", "lastBuild", "lastWebExport", "stages", "presented")
        ):
            return False
        plan_activity.sample(plan, when)
        current["stages"] = plan
        return True

    return registry.present(
        root, chat=chat, preview=True, unfinished={"request": "Playtest", "notVerified": []}, reserve_sample=reserve
    )
