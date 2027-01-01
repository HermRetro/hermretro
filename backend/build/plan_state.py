"""Read the current Guided record and restore saved sessions from earlier releases."""

from __future__ import annotations

from ..game import project
from . import plan_choices, plan_interview, plan_live, plan_topics
from .plan_fields import strings
from .plan_requirements import sample_time

STAGES = ("brief", "style", "art", "title", "cover", "level", "levels")
_OLD_GUIDED = ("brief", "style", "art", "level", "levels", "presentation")
GUIDED = (*_OLD_GUIDED, "title", "cover", "proposal", "compare", "sound")


def state(bound) -> dict | None:
    record = bound.get("stages") if isinstance(bound, dict) else None
    if not isinstance(record, dict) or not isinstance(record.get("approved"), list):
        return None
    finished = record.get("finishedAt")
    guided = record.get("guided") is True
    delegated = record.get("delegated")
    delegated = delegated if isinstance(delegated, list) else []
    closed = record.get("closed") is True
    # Formerly the first message after delivery closed Guided. Reopen only complete
    # sessions, never turn an inconsistent record into permission to build.
    if (
        closed
        and not record.get("held")
        and all(s in record["approved"] or s in delegated and s != "brief" for s in (_OLD_GUIDED if guided else STAGES))
    ):
        closed, guided = False, True
    sequence = GUIDED if guided else STAGES
    need = record["required"] if guided and isinstance(record.get("required"), list) else []
    plan = {
        "guided": guided,
        # Older sessions held all edits and asked for another choice after brief approval.
        "required": [key for key in ("direction", "playtest") if key in need],
        "editing": record.get("editing") is True or "edit" in need,
        "delegated": [s for s in sequence[1:] if s in delegated],
        "finish": record.get("finish") is True,
        "profile": record.get("profile") if isinstance(record.get("profile"), str) else None,
        "approved": list(dict.fromkeys(s for s in record["approved"] if s in sequence)),
        "shown": record.get("shown") if record.get("shown") in sequence else None,
        "review": record.get("review") if type(record.get("review")) is int else 0,
        "held": record.get("held") is True,
        "sample": record.get("sample") if record.get("held") else None,
        "retryTool": record.get("retryTool"),
        "closed": closed,
        "finishedAt": finished if type(finished) in (int, float) else None,
        "questions": strings(record.get("questions"), 5, 300),
    }
    for key in ("choices", "sheet", "tasks", "decisions", "history"):
        plan[key] = record[key] if isinstance(record.get(key), list) else []
    for key in ("cards", "picked", "audio", "offer", "capture"):
        plan[key] = record[key] if isinstance(record.get(key), dict) else {}
    plan_topics.restore(plan, record)
    if guided and record.get("live") is True:
        plan_live.restore(plan, record, sample_time(bound))
        plan["activity"] = record["activity"].copy() if isinstance(record.get("activity"), dict) else {}
        last = bound.get("lastBuild") or {}
        if (
            last.get("ok")
            and last.get("sha256")
            and last.get("sources")
            and (not plan["activity"].get("starter") or last.get("sources") != plan["activity"]["starter"])
        ):
            plan["prototype"] = True
    plan_interview.restore(plan, record)
    if not plan.get("live") and "direction" in need and any(row.get("kind") == "question" for row in plan["decisions"]):
        plan["required"].remove("direction")
    if plan["held"] and plan["shown"] and "offer" not in record:
        plan["offer"] = plan["cards"].get(plan["shown"], {})
    if guided and "decisions" not in record:
        # Old "finish for me" saved every remaining review as skipped for that build.
        if record.get("closed") or delivered(bound, plan):
            plan["delegated"] = []
        plan_choices.migrate(plan)
    return plan


def order(plan: dict) -> tuple[str, ...]:
    if plan.get("live"):
        return plan_live.REVIEWS
    return GUIDED if plan.get("guided") is True else STAGES


def open_stage(plan: dict | None) -> str | None:
    """The current card, independent of the work still needed before delivery."""
    if not plan:
        return None
    if plan.get("guided"):
        if not plan.get("live") and "brief" not in plan["approved"]:
            return "brief"
        return (plan.get("shown") or "questions") if plan.get("held") else None
    return next((s for s in STAGES if s not in plan["approved"] and s not in plan.get("delegated", [])), None)


def public(bound) -> dict | None:
    plan = state(bound)
    if plan is None or plan["closed"]:
        return None
    return {
        "all": list(order(plan)),
        "guided": plan["guided"],
        "continuous": plan["guided"],
        "finish": plan["finish"],
        "delegated": plan["delegated"],
        "approved": plan["approved"],
        "shown": plan["shown"],
        "review": plan["review"],
        "questions": plan["questions"],
        "openTopics": plan_topics.pending(plan),
        "delegatedTopics": plan.get("delegatedTopics", []),
        "subjects": plan.get("subjects", []),
        **plan_interview.public(plan),
        "trySample": bool(plan["questions"] and plan["sample"] and sample_time(bound) == plan["sample"]),
        "building": open_stage(plan) is None,
    }


def delivered(bound, plan: dict | None) -> bool:
    if not plan or plan.get("held") or plan["finishedAt"] is None or not isinstance(bound, dict):
        return False
    delivery = project.last_delivery(bound)
    return delivery is not None and delivery >= plan["finishedAt"]
