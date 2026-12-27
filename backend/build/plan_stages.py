from __future__ import annotations

import re
import time
from contextlib import nullcontext

from ..game import project
from . import pipeline, plan_choices, plan_interview, plan_topics
from .plan_interview import remaining as interview_pending
from .plan_requirements import SOURCES, delivery_refusal, required, sample_time, settle, waits_for
from .plan_fields import StageError, TASK_STATES, rows, sheet_rows, strings

__all__ = [
    "DRAWINGS",
    "KEPT",
    "answered",
    "begin",
    "interview_pending",
    "can_work_ahead",
    "carry",
    "delivered",
    "open_stage",
    "own",
    "draft_only",
    "public",
    "refusal",
    "required",
    "delivery_refusal",
    "retry_request",
    "recover",
    "sound_stage",
]

STAGES = ("brief", "style", "art", "title", "cover", "level", "levels")
_OLD_GUIDED = ("brief", "style", "art", "level", "levels", "presentation")
GUIDED = (*_OLD_GUIDED, "title", "cover", "proposal", "compare", "sound")

DRAWINGS = ("art", "docs", "scratch")
KEPT = "The user is reviewing this build. Until they answer, write only in art/, docs/ or scratch/."
WAITS_FOR = waits_for(GUIDED)


def begin(record: dict, profile: str | None) -> None:
    record["stages"] = {
        "approved": [],
        "profile": profile,
        "guided": True,
        "required": ["playtest"],
        "openTopics": [],
        "interview": [],
    }


def own(bound, profile: str | None) -> dict | None:
    plan = state(bound)
    return plan if plan and plan["profile"] in (None, profile) else None


def carry(entry: dict, record: dict) -> None:
    if isinstance(record.get("stages"), dict) and "stages" not in entry:
        entry["stages"] = record["stages"]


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
    plan_interview.restore(plan, record)
    if "direction" in need and any(row.get("kind") == "question" for row in plan["decisions"]):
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
    return GUIDED if plan.get("guided") is True else STAGES


def open_stage(plan: dict | None) -> str | None:
    """The current card, independent of the work still needed before delivery."""
    if not plan:
        return None
    if plan.get("guided"):
        if "brief" not in plan["approved"]:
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


def draft_only(plan: dict | None) -> bool:
    """Preserve the build and source while comparing real drafts or playing a sample."""
    return bool(
        plan
        and plan["guided"]
        and plan["held"]
        and (plan.get("questions") or plan["shown"] in ("compare", "level", "sound"))
    )


def _design_question(plan):
    if not plan["questions"] or not plan["choices"] or "brief" not in plan["approved"] or plan["sample"]:
        return False
    previews = [option.get("preview") for group in plan["choices"] for option in group]
    return bool(previews) and all(
        preview and not {"play", "line", "draft"}.intersection(preview) for preview in previews
    )


def can_work_ahead(plan: dict) -> bool:
    return bool(
        plan["guided"]
        and (plan["shown"] not in (None, "brief") or _design_question(plan))
        and not plan.get("retryTool")
        and not plan.get("editing")
    )


def _ahead(plan: dict, tool: str) -> bool:
    """Work a waiting card's decision cannot undo. A reviewed build stays as the user plays it."""
    if not can_work_ahead(plan) or WAITS_FOR[tool]:
        return False
    return not draft_only(plan) or tool in SOURCES


def refusal(plan: dict | None, tool: str, args=None) -> str | None:
    if tool not in WAITS_FOR:
        return None
    current = open_stage(plan)
    if current is None:
        if tool == "chromatic_build_report":
            if isinstance(args, dict) and pipeline.override(args.get(pipeline.OVERRIDE))[0]:
                return None
            return delivery_refusal(plan)
        return None
    if plan["held"]:
        if _ahead(plan, tool):
            return None
        return f"The user has not answered yet, so {tool} changed nothing. End your turn and wait for them."
    if pending := interview_pending(plan):
        return "Wait for approval of the brief. First use chromatic_plan_ask for " + ", ".join(pending) + "."
    if current not in WAITS_FOR[tool] and not (plan["guided"] and current == "brief"):
        return None
    return (
        f"{tool} waits for the user's approval of the {current} review, so it changed nothing. Finish that stage, "
        "show it with chromatic_plan_review and end your turn."
    )


def delivered(bound, plan: dict | None) -> bool:
    if not plan or plan.get("held") or plan["finishedAt"] is None or not isinstance(bound, dict):
        return False
    delivery = project.last_delivery(bound)
    return delivery is not None and delivery >= plan["finishedAt"]


def _change(registry, find, change, *, bound: bool = False) -> dict:
    with registry.locked():
        data = registry.load()
        found = find(data)
        plan = state(found)
        if plan is None or plan["closed"]:
            raise StageError("NO_PLAN", "This game has no Guided session.")
        commit = change(plan, found) if bound else change(plan)
        found["stages"] = plan
        with commit or nullcontext():
            registry.save(data)
        return plan


def ask(registry, find, questions, sheet, choices, prepare, *, topics=None, depends=None) -> dict:
    asked = strings(questions, 5, 300)
    if not asked or len(asked) != len(questions):
        raise StageError("INVALID", "questions is one to five questions, each up to 300 characters.")
    if len({q.casefold() for q in asked}) < len(asked):
        raise StageError("INVALID", "Ask each question once.")
    noted = sheet_rows(sheet)

    def check(plan):
        if not plan or plan["closed"]:
            raise StageError("NO_PLAN", "This game has no Guided session.")
        if not plan["guided"] and open_stage(plan) is None:
            raise StageError("NO_STAGE", "All reviews are complete: there is nothing left to ask about.")
        if plan.get("retryTool") and (plan["held"] or plan["retryTool"] != "chromatic_plan_ask"):
            raise StageError("WRONG_STAGE", "That Guided question is no longer missing.")
        _available(plan)

    # The emulator can take time. Never hold the library lock while drawing or replaying.
    initial = find(registry.load())
    snapshot = state(initial)
    check(snapshot)
    subjects = plan_topics.questions(snapshot, topics, len(asked))
    needs = plan_interview.dependencies(snapshot, subjects, depends)
    if snapshot["guided"]:
        plan_choices.validate(snapshot, asked, choices, subjects, opening=plan_interview.active(snapshot))
        prepare(initial)

    def change(plan, bound):
        check(plan)
        if (
            plan["review"] != snapshot["review"]
            or (bound.get("session") or bound).get("storedId") != (initial.get("session") or initial).get("storedId")
            or any(bound.get(key) != initial.get(key) for key in ("projectRoot", "engine", "kind", "lastBuild"))
        ):
            raise StageError("WRONG_STAGE", "The decision changed while preparing the previews.")
        sample = sample_time(bound) if "playtest" in required(plan) else None
        plan.update(
            questions=asked,
            **({"depends": needs} if needs else {}),
            subjects=subjects,
            choices=choices or [],
            held=True,
            shown=None,
            sample=sample,
            review=plan["review"] + 1,
        )
        _note(plan, noted)

    return _change(registry, find, change, bound=True)


def _available(plan: dict, stage=None) -> None:
    if plan["guided"] and plan["held"]:
        waiting = f"the {plan['shown']} card" if plan["shown"] else "your questions"
        raise StageError("WAITING", f"The user has not answered {waiting} yet.")
    if plan["guided"] and (plan["finish"] or stage in plan["delegated"]):
        raise StageError("DELEGATED", "The user delegated this decision.")


def _current(plan: dict, stage) -> None:
    current = open_stage(plan)
    _available(plan, stage)
    if stage == "brief":
        plan_interview.check(plan)
    if stage not in order(plan):
        raise StageError("INVALID", "Choose a supported review.")
    if current is None and not plan["guided"]:
        raise StageError("NO_STAGE", "All reviews are complete: there is nothing left to review.")
    if current and stage != current:
        raise StageError("WRONG_STAGE", f"The stage to show now is {current}.")


def expect(registry, find, stage, sheet):
    plan = state(find(registry.load()))
    if plan is None or plan["closed"]:
        raise StageError("NO_PLAN", "This game has no Guided session.")
    _current(plan, stage)
    return plan, sheet_rows(sheet)


def sound_stage(plan: dict) -> str | None:
    """The approved card the chosen sounds belong to. An older session may still have some on its art."""
    approved = (stage for stage in ("sound", "level", "art") if stage in plan["approved"])
    return next((stage for stage in approved if plan["cards"].get(stage, {}).get("sounds")), None)


def sound_card(bound, review, stored):
    plan = state(bound)
    card = plan["offer"] if plan and plan["held"] else {}
    if not plan or not plan["guided"] or plan["closed"] or not card.get("sounds"):
        raise StageError("STALE", "That sound review is no longer open.")
    _guard(plan, review, stored, bound)
    return card


def show(registry, find, stage, card: dict, noted, *, revision=None) -> dict:

    def change(plan, bound):
        _current(plan, stage)
        if plan.get("retryTool") and (
            plan["held"] or plan["retryTool"] != "chromatic_plan_review" or (stage == "levels" and not card["options"])
        ):
            raise StageError("WRONG_STAGE", "Recovery can only show the missing review.")
        if revision is not None and plan["review"] != revision:
            raise StageError("WRONG_STAGE", "The review changed. Check the current stage.")
        if stage == "brief":
            plan_interview.brief(plan, card)
            plan_topics.propose(plan, card)
        if stage == "level" and "playtest" in required(plan):
            plan["sample"] = sample_time(bound)
            if not plan["sample"]:
                raise StageError(
                    "INVALID", "Present the tested sample with chromatic_present_game and unfinished first."
                )
        if not plan["guided"]:
            plan["cards"][stage] = {} if stage == "art" else card
        plan["capture"] = {}
        plan.update(shown=stage, offer=card, review=plan["review"] + 1, held=True, questions=[], choices=[])
        if plan["guided"] and stage == "levels" and not card["options"]:
            _release(plan)
        _note(plan, noted)

    return _change(registry, find, change, bound=True)


# The page sends a fixed request, never the malformed reply or its arguments.
_RETRY = re.compile(r"Retry Guided (questions|review) \(([a-z]+), revision ([0-9]+)\)\.")


def retry_request(text):
    return _RETRY.fullmatch(text) if isinstance(text, str) else None


def _release(plan):
    plan.pop("retryTool", None)
    plan.pop("subjects", None)
    plan.pop("depends", None)
    if plan["guided"] and plan["held"]:
        # Expire other open windows before any decision indices can be reused.
        plan["review"] += 1
    plan.update(held=False, questions=[], choices=[], shown=None, offer={}, sample=None)


def withdraw(registry, find, review, stored):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        if not plan["held"]:
            raise StageError("STALE", "That decision is no longer open.")
        if plan["offer"].get("audioRom"):
            plan["capture"] = plan["offer"]
        _release(plan)
        _finish(plan)

    return _change(registry, find, change, bound=True)


def answer(registry, find, review, stored, values, select):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        if not plan["guided"] or not plan["held"] or not plan["questions"]:
            raise StageError("STALE", "These questions are no longer open.")
        plan_interview.answer(plan, bound, values)
        commit = select(bound, plan, values)
        settle(plan, bound)
        _release(plan)
        _finish(plan)
        return commit

    return _change(registry, find, change, bound=True)


def answered(registry, find) -> None:
    """Ordinary chat leaves a Guided card intact. A new request retires one-off instructions."""

    def change(plan, bound):
        if not plan["guided"]:
            _release(plan)
            if open_stage(plan) or not delivered(bound, plan):
                return
            # A pre-grouped game has no decision log until its first edit.
            plan.update(guided=True, delegated=[])
            plan_choices.migrate(plan)
        plan["retryTool"] = None
        if delivered(bound, plan):
            plan.update(
                tasks=[], finish=False, required=[], editing=True, finishedAt=time.time(), review=plan["review"] + 1
            )

    _change(registry, find, change, bound=True)


def recover(registry, find, retry) -> str:
    kind, stage, revision = retry.groups()

    def change(plan):
        if (
            not plan["guided"]
            or plan["held"]
            or plan["shown"]
            or plan["questions"]
            or (open_stage(plan) or "decision") != stage
            or str(plan["review"]) != revision
        ):
            raise StageError("STALE", "That Guided review has changed.")
        plan["retryTool"] = (
            "chromatic_plan_ask" if kind == "questions" or interview_pending(plan) else "chromatic_plan_review"
        )

    changed = _change(registry, find, change)
    task = (
        "Ask one unresolved question with two or three Name|effect|candidate choices from this game."
        + (" Open topics: " + ", ".join(interview_pending(changed)) if interview_pending(changed) else "")
        if changed["retryTool"] == "chromatic_plan_ask"
        else "Show only the missing review. Reuse the existing work. Keep labels short."
    )
    return (
        f"[hermretro] Recover the missing Guided card. {task} Use one native {changed['retryTool']} "
        "tool call. Omit the optional plan sheet. Never print tool markup or copy the previous payload. "
        "Do not edit, build, approve or advance the game. Stop after the call."
    )


def _finish(plan):
    if open_stage(plan) is None:
        plan["finishedAt"] = time.time()


def _guard(plan, review, stored, bound):
    if type(review) is not int or review != plan["review"]:
        raise StageError("STALE", "That review is no longer current.")
    if plan["guided"]:
        session = bound.get("session") or bound
        if not stored or session.get("storedId") != stored:
            raise StageError("STALE", "The conversation changed.")


def _delegate(plan, skip):
    if not plan["guided"] or not isinstance(skip, list) or any(k not in GUIDED[1:] for k in skip):
        raise StageError("INVALID", "Choose only optional reviews.")
    plan["delegated"] = [k for k in GUIDED[1:] if k in skip]


def preferences(registry, find, review, stored, skip):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        _delegate(plan, skip)
        plan["finish"] = False
        plan["review"] += 1

    return _change(registry, find, change, bound=True)


def revisit(registry, find, stage, review, stored, *, decision=None, topics=None):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        if stage == "brief" and decision is None and plan_interview.returning(plan):
            draft = plan["offer"]
            _release(plan)
            plan.update(held=True, shown="brief", offer=draft)
            return
        if not plan["guided"] or plan["questions"]:
            raise StageError("STALE", "Finish the current questions first.")
        record = {}
        if decision is not None:
            if type(decision) is not int or not 0 <= decision < len(plan["decisions"]):
                raise StageError("STALE", "That decision is no longer available.")
            record = plan["decisions"][decision]
            if record["kind"] != stage:
                raise StageError("STALE", "The decision changed.")
        if stage == "question" and record:
            plan_interview.reopen(plan, record, None if topics is None else plan_topics.labels(topics))
        elif (stage in plan["approved"] or record.get("card")) and stage not in ("level", "sound", "art"):
            card = record.get("card") or plan["cards"].get(stage)
            if not card or stage == "levels" and not card.get("options"):
                raise StageError("INVALID", "This decision has no saved review.")
            if stage == "brief" and "topics" in card:
                card = {**card, "topics": [*plan_topics.pending(plan), *plan.get("delegatedTopics", [])]}
            plan.update(shown=stage, offer=card)
        else:
            raise StageError("STALE", "Ask for a fresh review of that work.")
        if delivered(bound, plan):
            plan.update(tasks=[], required=[], editing=True)
        plan.update(review=review + 1, held=True, finish=False, finishedAt=None, retryTool=None, sample=None)

    return _change(registry, find, change, bound=True)


def approve(
    registry,
    find,
    stage,
    review,
    *,
    rest=False,
    pick=None,
    stored=None,
    delegate=False,
    skip=None,
    audio=None,
    topics=None,
):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        if not stage or stage != plan["shown"] or stage != open_stage(plan) or not plan["held"]:
            raise StageError("STALE", "That review is not the one waiting for you.")
        if plan["sample"] and sample_time(bound) != plan["sample"]:
            raise StageError("STALE", "The build changed. Request a fresh playtest.")
        if skip is not None:
            _delegate(plan, skip)
        if stage == "brief" and plan["guided"]:
            plan_interview.check(plan)
            plan_topics.choose(plan, plan["offer"], topics)
            if plan_interview.active(plan) and not bound.get("projectRoot") and "title" in plan["offer"]:
                bound["name"] = plan["offer"]["title"]
        elif topics is not None:
            raise StageError("INVALID", "Choose topics in the Guided brief.")
        plan_choices.accept(plan, stage, plan["offer"], pick, audio, delegate)
        settle(plan, bound, delegate=delegate)
        if rest:
            if plan["guided"]:
                plan["finish"] = True
                plan["openTopics"] = []
            else:
                plan["approved"] = list(order(plan))
        _release(plan)
        _finish(plan)

    return _change(registry, find, change, bound=True)


def progress(registry, find, tasks, changes=None) -> tuple[dict, str | None, bool]:
    listed = rows(tasks, 12, {"name": 60, "state": TASK_STATES}, "tasks") if tasks is not None else None
    notes = rows(changes, 8, {"section": 60, "text": 240}, "changes") if changes is not None else []
    if not listed and not notes:
        raise StageError("INVALID", "Supply a task list or changed design details.")

    topic, added = None, False

    def change(plan):
        nonlocal topic, added
        if open_stage(plan) is not None or plan["retryTool"]:
            raise StageError("NOT_BUILDING", "Resolve the waiting decision first.")
        if listed is not None:
            topic, added = plan_topics.focus(plan, listed)
            plan["tasks"] = listed
        if notes:
            plan_choices.changes(plan, notes)
        if notes or added:
            plan["review"] += 1

    plan = _change(registry, find, change)
    return plan, topic, bool(notes or added)


def _note(plan: dict, noted) -> None:
    if noted is not None:
        plan["sheet"] = noted
