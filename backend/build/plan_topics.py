"""The user chooses what stays open. Topics describe this game, never an authoring sequence."""

from __future__ import annotations

from . import plan_choices, plan_interview
from .decision_types import key as decision_key
from .plan_fields import TOPIC_LENGTH, StageError, text

LIMIT = 6
# A caller that predates topics can still show a useful, editable brief in a new chat.
DEFAULTS = ("How it plays", "Art direction", "Game feel")


def labels(values):
    if not isinstance(values, list) or len(values) > LIMIT:
        raise StageError("INVALID", f"Give up to {LIMIT} major design topics.")
    names = [text(value, TOPIC_LENGTH) for value in values]
    if not all(names) or len({name.casefold() for name in names}) != len(names):
        raise StageError("INVALID", f"Use distinct topic names of 1–{TOPIC_LENGTH} characters.")
    return names


def restore(plan, record):
    # No new obligations for a game whose brief was approved in an older version.
    for key in ("openTopics", "delegatedTopics", "resolvedTopics"):
        values = record.get(key)
        if isinstance(values, list):
            plan[key] = [name for name in values if text(name, TOPIC_LENGTH)]
    subjects = record.get("subjects")
    if isinstance(subjects, list) and len(subjects) == len(plan["questions"]):
        plan["subjects"] = [text(name, TOPIC_LENGTH) or "" for name in subjects]


def pending(plan):
    return plan.get("openTopics", []) if plan and not plan.get("finish") else []


def _reserve(plan, opened, value):
    name = text(value, TOPIC_LENGTH)
    if not name:
        raise StageError("INVALID", f"Keep the decision name within {TOPIC_LENGTH} characters.")
    normalize = decision_key if plan.get("live") else str.casefold
    key = normalize(name)
    if key in opened:
        return False
    delegated = plan.get("delegatedTopics", [])
    if any(key == normalize(item) for item in delegated):
        raise StageError("DELEGATED", "The user delegated this decision.")
    if not plan.get("editing"):
        settled = [*plan.get("resolvedTopics", [])]
        settled.extend(
            row.get("subject") or row["topic"] for row in plan["decisions"] if row["kind"] in ("compare", "question")
        )
        if any(key == normalize(item) for item in settled):
            raise StageError("SETTLED", "The user already decided this.")
    # A revision of the brief must still fit every open and delegated topic.
    if len(opened) + (0 if plan.get("live") else len(delegated)) >= LIMIT:
        raise StageError("INVALID", "Ask an existing topic first or ask the new question directly.")
    opened[key] = name
    plan["openTopics"] = list(opened.values())
    return True


def focus(plan, tasks):
    """Return the active choice and whether the agent discovered a new one while working."""
    choosing = [task for task in tasks if task["state"] == "choose"]
    for task in choosing:
        task["state"] = "now"
    if not plan["guided"] or plan.get("finish"):
        return None, False
    if len(choosing) > 1:
        raise StageError("INVALID", "Mark just the current decision choose.")
    normalize = decision_key if plan.get("live") else str.casefold
    opened = {normalize(name): name for name in pending(plan)}
    added = bool(choosing) and _reserve(plan, opened, choosing[0]["name"])
    active = None
    for task in tasks:
        name = opened.get(normalize(task["name"]))
        if name and task["state"] == "done":
            raise StageError("DECISION_REQUIRED", f"Ask {name} before marking it done.")
        if name and task["state"] == "now" and (not active or task in choosing):
            active = name
    return active, added


def propose(plan, card):
    if not plan["guided"]:
        return
    if "topics" not in card:
        if "openTopics" not in plan:
            return
        card["topics"] = [] if "brief" in plan["approved"] or plan_interview.active(plan) else list(DEFAULTS)
    suggested = labels(card["topics"])
    # A revision cannot silently drop work the user reserved, or ask again about a settled decision.
    settled = {name.casefold() for name in plan.get("resolvedTopics", [])}
    if "interview" in plan:
        settled.update(plan_interview.decisions(plan))
    previous = [*pending(plan), *plan.get("delegatedTopics", [])]
    seen = settled | {name.casefold() for name in previous}
    card["topics"] = (previous + [name for name in suggested if name.casefold() not in seen])[:LIMIT]


def choose(plan, card, selection):
    """Only a Desktop approval can change which proposed topics the user wants to decide."""
    if selection is None and "topics" not in card:
        return
    draft = card.pop("draftTopics", None)
    if selection is None and draft is not None:
        selection = draft
    proposed = card.get("topics", [])
    skipped = {s.casefold() for s in plan.get("delegatedTopics", [])}
    if selection is None:
        selection = [s for s in proposed if s.casefold() not in skipped]
    selected = labels(selection)
    active = {s.casefold() for s in selected}
    known = {s.casefold() for s in proposed}
    added = [s for s in selected if s.casefold() not in known]
    card["topics"] = labels([*proposed, *added])
    plan["openTopics"] = selected
    plan["delegatedTopics"] = [s for s in proposed if s.casefold() not in active]
    # An old game can opt in by reviewing a new brief.
    plan["required"] = [key for key in plan["required"] if key != "direction"]


def questions(plan, values, count):
    """Bind one named topic to each question. Never guess from a label, subject or game genre."""
    if plan_interview.active(plan):
        return plan_interview.subjects(plan, values, count)
    if (values is None or values == []) and not pending(plan):
        return []
    if not isinstance(values, list) or len(values) != count:
        raise StageError("INVALID", "Give one topic per question, or an empty string for another decision.")
    offered = {s.casefold(): s for s in pending(plan)}
    result = []
    for value in values:
        if value == "":
            result.append("")
            continue
        name = offered.get((text(value, TOPIC_LENGTH) or "").casefold())
        if not name or name in result:
            raise StageError("INVALID", "Use each open topic once. Open: " + (", ".join(offered.values()) or "none"))
        result.append(name)
    return result


def _review_subjects(plan, delegate):
    stage, card = plan["shown"], plan["offer"]
    topic = card.get("topic", "")
    if delegate:
        return [topic]
    # Sound studio can delegate groups independently, including inside a playtest.
    groups = card.get("sounds", {})
    subjects = [kind for kind in groups if plan["audio"].get(kind) == "auto"]
    all_delegated = stage == "sound" and bool(groups) and len(subjects) == len(groups)
    if "effects" in subjects:
        subjects.append("Sound effects")
    if all_delegated or plan_choices.alternatives(stage, card):
        subjects.append(topic)
    return subjects


def settle(plan, *, delegate=False):
    if plan["questions"]:
        subjects = plan.get("subjects", [])
        # A player can answer the saved decision directly while waiting for fresh examples.
        if plan.get("refreshSubject") in subjects:
            plan.pop("refreshSubject", None)
    else:
        subjects = _review_subjects(plan, delegate)
    key = decision_key if plan.get("live") else str.casefold
    decided = {key(name) for name in subjects if name}
    resolved = [s for s in pending(plan) if key(s) in decided]
    if resolved:
        plan["openTopics"] = [s for s in pending(plan) if s not in resolved]
        # Keep this independent of later edits replacing a style, sound or other saved review.
        plan["resolvedTopics"] = [*plan.get("resolvedTopics", []), *resolved][-24:]
