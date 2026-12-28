"""Decision dependencies and compatibility with games that started with an interview."""

from __future__ import annotations

from . import decision_types, plan_choices
from .plan_fields import TOPIC_LENGTH, StageError, text

# The other subjects belong to the game. Only the player can settle one, including a supplied direction.
CORE = ("play", "look", "name", "cover", "start")


def active(plan):
    return bool(plan and plan.get("guided") and "interview" in plan and "brief" not in plan.get("approved", ()))


def restore(plan, record):
    # A missing key means an earlier session, including an interview already in progress on upgrade.
    if not plan.get("live"):
        if "interview" not in record or not plan["guided"]:
            return
        extra = record["interview"]
        plan["interview"] = [s for s in extra if text(s, TOPIC_LENGTH)] if isinstance(extra, list) else []
    needs = record.get("depends")
    if plan["held"] and isinstance(needs, list) and len(needs) == len(plan["questions"]):
        plan["depends"] = needs


def decisions(plan):
    return {
        row["subject"].casefold(): row
        for row in plan.get("decisions", ())
        if row["kind"] == "question" and row.get("subject")
    }


def remaining(plan):
    if not active(plan):
        return []
    picked = decisions(plan)
    return [key for key in (*CORE, *plan["interview"]) if key.casefold() not in picked]


def title(plan):
    row = decisions(plan).get("name")
    return row["value"] if row and row["by"] == "user" else None


def check(plan):
    if missing := remaining(plan):
        raise StageError("INTERVIEW", "Ask before the brief. Still open: " + ", ".join(missing))


def subjects(plan, labels, count):
    if not isinstance(labels, list) or len(labels) != count or not all(text(item, TOPIC_LENGTH) for item in labels):
        raise StageError("INVALID", "Give each opening question a topic. Still open: " + ", ".join(remaining(plan)))
    offered = {key.casefold(): key for key in (*CORE, *plan["interview"])}
    clean = [text(label, TOPIC_LENGTH) for label in labels]
    keys = {label.casefold() for label in clean}
    if len(keys) != count:
        raise StageError("INVALID", "Use distinct topics for different decisions.")
    if keys.intersection(decisions(plan)):
        raise StageError("SETTLED", "That decision is already settled. Still open: " + ", ".join(remaining(plan)))
    return [offered.get(label.casefold(), label) for label in clean]


def dependencies(plan, keys, depends):
    """Only point backwards to real answers, never speculative branches in this batch."""
    if depends is None:
        if (subject := plan.get("refreshSubject")) and keys == [subject]:
            saved = decisions(plan).get(subject.casefold())
            if saved and saved.get("depends"):
                return [saved["depends"]]
        return []
    if not (active(plan) or plan.get("live")) or not isinstance(depends, list) or len(depends) != len(keys):
        raise StageError("INVALID", "Give one list of earlier topics per question in depends.")
    normalize = decision_types.key if plan.get("live") else str.casefold
    known = {normalize(k): v for k, v in decisions(plan).items()}
    result = []
    for items in depends:
        if not isinstance(items, list) or len(items) > 8:
            raise StageError("INVALID", "Use up to eight earlier topics, or [] for an independent choice.")
        matches = [known.get(normalize(text(item, TOPIC_LENGTH) or "")) for item in items]
        if plan.get("live") and any(item and normalize(item["subject"]) == normalize(keys[0]) for item in matches):
            raise StageError("INVALID", "A decision cannot depend on itself.")
        if not all(matches):
            raise StageError("INVALID", "Depend only on answered topics. Ask dependent questions next round.")
        result.append(list(dict.fromkeys(item["subject"] for item in matches)))
    return result


def reopen(plan, record, draft):
    """Keep a proposed brief while the player inspects a previous choice. Never approve it here."""
    if active(plan) and plan["shown"] == "brief":
        if draft is not None:
            plan["offer"]["draftTopics"] = draft
    else:
        plan["offer"] = {}
    plan.update(shown=None, questions=[record["topic"]], choices=[record["options"]])
    plan["subjects"] = [record.get("subject", "")]
    if record.get("depends"):
        plan["depends"] = [record["depends"]]


def returning(plan):
    return bool(active(plan) and plan["held"] and plan["questions"] and plan["offer"] and not remaining(plan))


def answer(plan, bound, values):
    before = decisions(plan)
    plan_choices.answers(plan, values)
    if "interview" not in plan and not plan.get("live"):
        return
    _changed(plan, before)
    # A title typed in New Game is only a starting point. Keep both the switcher and
    # project instructions current, including when the player delegates a previous pick.
    if active(plan) and not bound.get("projectRoot") and ("name" in before or "name" in plan.get("subjects", ())):
        bound["name"] = title(plan)


def _changed(plan, before):
    """An explicit change only reopens downstream questions, including transitive dependencies."""
    after = decisions(plan)
    changed_keys = {key for key, row in before.items() if key in after and plan_choices.changed(row, after[key])}
    if "name" in changed_keys and "brief" in plan["cards"] and (name := title(plan)):
        plan["cards"]["brief"]["title"] = name
    if not changed_keys:
        return
    # Revisited answers move to the end of the list. Do not rely on their storage order.
    affected = set()
    while True:
        more = {
            key
            for key, row in after.items()
            if key not in changed_keys
            and any(parent.casefold() in changed_keys for parent in (*row.get("depends", ()), *row.get("uses", ())))
        }
        if not more:
            break
        affected.update(more)
        changed_keys.update(more)
    if not affected:
        return
    pending = plan["interview"] if active(plan) else plan["openTopics"]
    reserved = {key.casefold() for key in pending}
    if active(plan):
        reserved.update(CORE)
    for key, row in after.items():
        if key in affected:
            plan["decisions"].remove(row)
            plan_choices.archive(plan, row)
            if key not in reserved:
                pending.append(row["subject"])


def public(plan):
    if plan.get("live"):
        return {
            "live": True,
            "gameName": title(plan),
            "revisiting": bool(
                plan["questions"] and any(row["topic"] == plan["questions"][0] for row in decisions(plan).values())
            ),
        }
    if "interview" not in plan:
        return {}
    return {"interview": remaining(plan), "gameName": title(plan), **({"backToBrief": True} if returning(plan) else {})}


def brief(plan, card):
    if active(plan) and (name := title(plan)):
        card["title"] = name
