"""Project-first Guided sessions. The user owns decisions, not an authoring sequence."""

import re

from . import plan_interview, plan_topics
from .decision_types import key as decision_key, kind
from .plan_fields import StageError, TOPIC_LENGTH, text

REVIEWS = ("level", "sound")
IDENTITY = ("name", "cover", "start")


def start(profile):
    return {
        "profile": profile,
        "guided": True,
        "live": True,
        "approved": [],
        "required": ["direction", "playtest"],
        "openTopics": [],
    }


PLAY_NOW = "The player has a fresh sample. Ask with chromatic_plan_ask or review level before expanding."


def restore(plan, record, sample):
    plan["live"] = True
    if subject := text(record.get("refreshSubject"), TOPIC_LENGTH):
        plan["refreshSubject"] = subject
    reviewed = record.get("reviewedSample")
    if reviewed:
        plan["reviewedSample"] = reviewed
    if sample and sample != reviewed and not plan["finish"] and "level" not in plan["delegated"]:
        plan["previewDue"] = True


def subject(plan, topics, count):
    if count != 1 or not isinstance(topics, list) or len(topics) != 1 or not (name := text(topics[0], TOPIC_LENGTH)):
        raise StageError("INVALID", "Ask one major choice with one short topic from this game.")
    key = decision_key(name)
    if key in {decision_key(s) for s in plan.get("delegatedTopics", [])}:
        raise StageError("DELEGATED", "The player left this decision to you.")
    saved = {decision_key(row["subject"]): row["subject"] for row in plan_interview.decisions(plan).values()}
    if key in saved and not plan["editing"] and saved[key] != plan.get("refreshSubject"):
        raise StageError("SETTLED", "Use the player's existing choice.")
    match = next((s for s in plan_topics.pending(plan) if decision_key(s) == key), name)
    return [key if key in IDENTITY else saved.get(key, match)]


def preferences(plan, topics, finish):
    if plan["held"] and (topics is not None or finish is not None):
        raise StageError("WAITING", "Answer the current decision first.")
    if topics is not None:
        selected = plan_topics.labels(topics)
        saved = {decision_key(s) for s in plan_interview.decisions(plan)}
        active = {decision_key(s) for s in selected}
        if len(active) != len(selected):
            raise StageError("INVALID", "Reserve each decision once.")
        if active & saved:
            raise StageError("SETTLED", "Revisit that decision instead.")
        prior = [*plan.get("openTopics", []), *plan.get("delegatedTopics", [])]
        plan["delegatedTopics"] = [s for s in prior if decision_key(s) not in active][-24:]
        plan["openTopics"] = selected
    if finish is not None:
        plan["finish"] = finish is True


def check_focus(plan, tasks, bound):
    """A declared design fork cannot disappear when the agent replaces its task list."""
    if plan["finish"]:
        return
    opened = {decision_key(s) for s in plan_topics.pending(plan)}
    current = {decision_key(task["name"]) for task in tasks if task["state"] in ("now", "choose")}
    build = bound.get("lastBuild") or {}
    if (
        "direction" in plan["required"]
        and build.get("ok")
        and build.get("sha256")
        and not any(t["state"] == "choose" for t in tasks)
    ):
        working = {decision_key(task["name"]) for task in plan["tasks"] if task["state"] == "now"}
        if working and current.isdisjoint(working):
            raise StageError(
                "DECISION_REQUIRED",
                "Before leaving the prototype, ask one major design question or mark the next choice choose.",
            )
    for old in plan["tasks"]:
        key = decision_key(old["name"])
        if old["state"] == "now" and key in opened and key not in current:
            raise StageError("DECISION_REQUIRED", f"Ask about {old['name']} before moving on.")


def review(plan, bound, stage, card, sample):
    if not bound.get("projectRoot"):
        raise StageError("WRONG_STAGE", "Create and select this game first.")
    if plan.get("previewDue") and stage != "level":
        raise StageError("DECISION_REQUIRED", PLAY_NOW)
    if stage == "level" and not sample:
        raise StageError("INVALID", "Show the current playable game with unfinished first.")
    if stage == "sound" and not card.get("sounds"):
        raise StageError("INVALID", "Use sound captured from this game.")
    if sample and stage == "level":
        if sample == plan.get("reviewedSample"):
            raise StageError("STALE", "Present the current build before the next playtest.")
        plan["sample"] = sample


def choose_preview(root, topics, bases, media=None):
    if not root:
        raise StageError("WRONG_STAGE", "Create and select this game before comparing its content.")
    # Render existing project content locally. Never accept the legacy illustration language.
    topic = kind(topics[0], media)
    base = bases[0] if bases else ""
    if topic == "name":
        if base:
            raise StageError("INVALID", "For name use Name|effect only.")
        return
    if base.startswith(("scene:", "colors:", "ink:")) or base == "given":
        raise StageError("INVALID", "Use project PNGs, tiles, game text, or clips from the current build.")
    if topic == "play" and not re.match(r"(?:play|tune):[0-9]+:0*(?:[1-9][0-9]+)(?: |$)", base):
        raise StageError("INVALID", "Compare mechanics using play: or tune: clips of 10–150 frames. Ask when playable.")
    if base == "lines" and topic in ("visual", "cover", "start"):
        raise StageError("INVALID", "Use project artwork or actual play for this decision.")
    if topic == "cover" and base.startswith(("strip:", "play:", "tune:", "path:")):
        raise StageError("INVALID", "Use the actual cover PNGs.")


def live_decision(plan):
    """Naming does not replace shaping the game. Explicit delegation is a decision too."""
    if plan["questions"]:
        return decision_key(plan["subjects"][0]) not in IDENTITY
    return plan["shown"] == "sound" and any(len(group) > 1 for group in plan["offer"].get("sounds", {}).values())
