from __future__ import annotations

import re
import time

from ..game import project
from ..system.errors import CodedError

__all__ = [
    "DRAWINGS",
    "KEPT",
    "answered",
    "begin",
    "carry",
    "delivered",
    "open_stage",
    "own",
    "owned",
    "playing",
    "public",
    "refusal",
    "retry_request",
    "recover",
    "sound_stage",
    "upcoming",
]

STAGES = ("brief", "style", "art", "title", "cover", "level", "levels")
GUIDED = ("brief", "style", "art", "level", "levels", "presentation")
PICKED = ("style", "title", "cover")
BUTTONS = ("D-pad", "Up", "Down", "Left", "Right", "A", "B", "Start", "Select")
WRITERS = ("user", "agent", "open")
TASK_STATES = ("done", "now", "next", "failed")

_AUTHORING = (
    "asset_import",
    "asset_update",
    "asset_delete",
    "sprite_edit",
    "graphics_grid",
    "graphics_reduce",
    "graphics_to_c",
    "palette_create",
    "palette_update",
    "palette_assign",
    "palette_paint",
    "music_compose",
    "scene_create",
    "scene_update",
    "scene_delete",
    "scene_apply",
    "actor_create",
    "actor_update",
    "actor_delete",
    "trigger_create",
    "trigger_update",
    "trigger_delete",
    "tilemap_atlas_create",
    "tilemap_create",
    "tilemap_edit",
    "tilemap_compile",
    "script_edit",
    "script_transition",
    "dialogue_update",
    "variable_set",
    "variable_delete",
    "settings_update",
    "project_resource",
    "engine_field_update",
    "collision_edit",
    "game_info",
    "component_add",
    "component_remove",
    "component_save",
)
_SOURCES = ("write_file", "patch", "chromatic_project_script")
DRAWINGS = ("art", "docs", "scratch")
KEPT = "The user is playing the first level. Until they answer, write only in art/, docs/ or scratch/."
WAITS_FOR = {
    "chromatic_project_create": ("brief",),
    "chromatic_project_create_blank": ("brief",),
    **{f"chromatic_{name}": () for name in _AUTHORING},
    **dict.fromkeys((*_SOURCES, "terminal", "chromatic_rom_build"), ()),
    "chromatic_build_report": (*STAGES, "presentation"),
    "chromatic_present_game": tuple(stage for stage in (*STAGES, "presentation") if stage != "level"),
}


class StageError(CodedError):
    pass


def begin(record: dict, profile: str | None) -> None:
    record["stages"] = {"approved": [], "profile": profile, "guided": True}


def own(bound, profile: str | None) -> dict | None:
    plan = state(bound)
    return plan if plan and plan["profile"] in (None, profile) else None


def owned(bound, profile: str | None) -> bool:
    return own(bound, profile) is not None


def carry(entry: dict, record: dict) -> None:
    if isinstance(record.get("stages"), dict) and "stages" not in entry:
        entry["stages"] = record["stages"]


def state(bound) -> dict | None:
    record = bound.get("stages") if isinstance(bound, dict) else None
    if not isinstance(record, dict) or not isinstance(record.get("approved"), list):
        return None
    finished = record.get("finishedAt")
    sequence = order(record)
    delegated = record.get("delegated")
    audio = record.get("audio")

    return {
        "guided": record.get("guided") is True,
        "delegated": [stage for stage in sequence[1:] if isinstance(delegated, list) and stage in delegated],
        "audio": audio if isinstance(audio, dict) else {},
        "choices": record.get("choices") if isinstance(record.get("choices"), list) else [],
        "profile": record.get("profile") if isinstance(record.get("profile"), str) else None,
        "approved": [stage for stage in sequence if stage in record["approved"]],
        "shown": record.get("shown") if record.get("shown") in sequence else None,
        "review": record.get("review") if isinstance(record.get("review"), int) else 0,
        "held": record.get("held") is True,
        "retryTool": record.get("retryTool"),
        "closed": record.get("closed") is True,
        "finishedAt": finished if isinstance(finished, (int, float)) else None,
        "questions": _strings(record.get("questions"), 5, 300),
        "sheet": record.get("sheet") if isinstance(record.get("sheet"), list) else [],
        "cards": record.get("cards") if isinstance(record.get("cards"), dict) else {},
        "picked": record.get("picked") if isinstance(record.get("picked"), dict) else {},
        "tasks": record.get("tasks") if isinstance(record.get("tasks"), list) else [],
    }


def order(plan: dict) -> tuple[str, ...]:
    return GUIDED if plan.get("guided") is True else STAGES


def open_stage(plan: dict | None) -> str | None:
    return (
        next(
            (
                stage
                for stage in order(plan)
                if stage not in plan["approved"] and stage not in plan.get("delegated", [])
            ),
            None,
        )
        if plan
        else None
    )


def public(bound) -> dict | None:
    plan = state(bound)
    if plan is None or plan["closed"]:
        return None
    return {
        "all": list(order(plan)),
        "guided": plan["guided"],
        "delegated": plan["delegated"],
        "approved": plan["approved"],
        "shown": plan["shown"],
        "review": plan["review"],
        "questions": plan["questions"],
        "building": open_stage(plan) is None,
    }


def upcoming(plan: dict) -> str | None:
    """The stage to work on once the shown card is approved."""
    return open_stage({**plan, "approved": [*plan["approved"], plan["shown"]]})


def playing(plan: dict | None) -> bool:
    return bool(plan and plan["guided"] and plan["held"] and plan["shown"] == "level")


def _ahead(plan: dict, tool: str) -> bool:
    """Work a waiting card's decision cannot undo. The first level's build stays as the user plays it."""
    if not plan["guided"] or plan["shown"] in (None, "brief") or WAITS_FOR[tool]:
        return False
    return not playing(plan) or tool in _SOURCES


def refusal(plan: dict | None, tool: str) -> str | None:
    current = open_stage(plan)
    if current is None or tool not in WAITS_FOR:
        return None
    if plan["held"]:
        if _ahead(plan, tool):
            return None
        return f"The user has not answered yet, so {tool} changed nothing. End your turn and wait for them."
    if current not in WAITS_FOR[tool]:
        return None
    return (
        f"{tool} waits for the user's approval of the {current} review, so it changed nothing. Finish that stage, "
        "show it with chromatic_plan_review and end your turn."
    )


def delivered(bound, plan: dict | None) -> bool:
    if not plan or plan["finishedAt"] is None or not isinstance(bound, dict):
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
        change(plan, found) if bound else change(plan)
        found["stages"] = plan
        registry.save(data)
        return plan


def ask(registry, find, questions, sheet, choices=None) -> dict:
    asked = _strings(questions, 5, 300)
    if not asked or len(asked) != len(questions):
        raise StageError("INVALID", "questions is one to five questions, each up to 300 characters.")
    noted = _sheet(sheet)

    def change(plan):
        if open_stage(plan) is None:
            raise StageError("NO_STAGE", "All reviews are complete: there is nothing left to ask about.")
        if plan.get("retryTool") and (plan["held"] or plan["retryTool"] != "chromatic_plan_ask"):
            raise StageError("WRONG_STAGE", "That Guided question is no longer missing.")
        _answered_first(plan)
        plan.update(questions=asked, choices=choices or [], held=True, shown=None, review=plan["review"] + 1)
        _note(plan, noted)

    return _change(registry, find, change)


def _answered_first(plan: dict) -> None:
    if plan["guided"] and plan["held"]:
        waiting = f"the {plan['shown']} card" if plan["shown"] else "your questions"
        raise StageError("WAITING", f"The user has not answered {waiting} yet.")


def _current(plan: dict, stage) -> None:
    current = open_stage(plan)
    if current is None:
        raise StageError("NO_STAGE", "All reviews are complete: there is nothing left to review.")
    _answered_first(plan)
    if stage != current:
        raise StageError("WRONG_STAGE", f"The stage to show now is {current}.")


def expect(registry, find, stage, sheet):
    plan = state(find(registry.load()))
    if plan is None or plan["closed"]:
        raise StageError("NO_PLAN", "This game has no Guided session.")
    _current(plan, stage)
    return plan, _sheet(sheet)


def sound_stage(plan: dict) -> str | None:
    """The approved card the chosen sounds belong to. An older session may still have some on its art."""
    approved = (stage for stage in ("level", "art") if stage in plan["approved"])
    return next((stage for stage in approved if plan["cards"].get(stage, {}).get("sounds")), None)


def sound_card(bound, review, stored):
    plan = state(bound)
    card = plan["cards"].get(plan["shown"], {}) if plan else {}
    if not plan or not plan["guided"] or plan["closed"] or not card.get("sounds"):
        raise StageError("STALE", "That sound review is no longer open.")
    _guard(plan, review, stored, bound)
    return card


def show(registry, find, stage, card: dict, noted, *, revision=None) -> dict:

    def change(plan):
        _current(plan, stage)
        if plan.get("retryTool") and (
            plan["held"] or plan["retryTool"] != "chromatic_plan_review" or (stage == "levels" and not card["options"])
        ):
            raise StageError("WRONG_STAGE", "Recovery can only show the missing review.")
        if revision is not None and plan["review"] != revision:
            raise StageError("WRONG_STAGE", "The review changed. Check the current stage.")
        if stage == "style" and plan["guided"]:
            previous = plan["cards"].get(stage, {}).get("previous")
            if previous:
                card["previous"] = previous
        plan["cards"][stage] = {} if stage == "art" and not plan["guided"] else card
        plan.update(shown=stage, review=plan["review"] + 1, held=True, questions=[], choices=[])
        if plan["guided"] and stage == "levels" and not card["options"]:
            plan.update(shown=None, held=False)
            plan["approved"].append(stage)
            _finish(plan)
        _note(plan, noted)

    return _change(registry, find, change)


# The page sends a fixed request, never the malformed reply or its arguments.
_RETRY = re.compile(r"Retry Guided (questions|review) \(([a-z]+), revision ([0-9]+)\)\.")


def retry_request(text):
    return _RETRY.fullmatch(text) if isinstance(text, str) else None


def _release(plan):
    plan.pop("retryTool", None)
    plan.update(held=False, questions=[], choices=[], shown=None)


def withdraw(registry, find, review, stored):
    """Take back a card or questions the user answers with a message while the agent still works."""

    def change(plan, bound):
        _guard(plan, review, stored, bound)
        _release(plan)

    return _change(registry, find, change, bound=True)


def answered(registry, find) -> None:
    def change(plan, bound):
        _release(plan)
        if delivered(bound, plan):
            plan["closed"] = True

    _change(registry, find, change, bound=True)


def recover(registry, find, retry) -> str:
    kind, stage, revision = retry.groups()

    def change(plan):
        if (
            not plan["guided"]
            or plan["held"]
            or plan["shown"]
            or plan["questions"]
            or open_stage(plan) != stage
            or str(plan["review"]) != revision
        ):
            raise StageError("STALE", "That Guided review has changed.")
        plan["retryTool"] = "chromatic_plan_ask" if kind == "questions" else "chromatic_plan_review"

    changed = _change(registry, find, change)
    task = (
        "Ask just one unresolved question with up to three short choices."
        if kind == "questions"
        else f"Show only the {stage} card. Reuse the existing work and required options. Keep labels short."
    )
    return (
        f"[hermretro] Recover the missing Guided card. {task} Use one native {changed['retryTool']} "
        "tool call. Omit the optional plan sheet. Never print tool markup or copy the previous payload. "
        "Do not edit, build, approve or advance the game. Stop after the call."
    )


def _finish(plan):
    if open_stage(plan) is None:
        plan["finishedAt"] = time.time()


def _pick(options, pick):
    if type(pick) is not int or not 0 <= pick < len(options):
        raise StageError("NO_PICK", "Pick one of the options first.")
    return pick


def _guard(plan, review, stored, bound):
    if type(review) is not int or review != plan["review"]:
        raise StageError("STALE", "That review is no longer current.")
    if plan["guided"]:
        session = bound.get("session") or bound
        if not stored or session.get("storedId") != stored:
            raise StageError("STALE", "The conversation changed.")


def _delegate(plan, later, skip):
    if not plan["guided"] or not isinstance(skip, list) or any(k not in later for k in skip):
        raise StageError("INVALID", "Only later reviews may be delegated.")
    plan["delegated"] = [k for k in plan["delegated"] if k not in later] + [k for k in later if k in skip]


def preferences(registry, find, review, stored, skip):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        if not plan["held"] or plan["shown"] != "brief" or open_stage(plan) != "brief":
            raise StageError("STALE", "That brief is no longer waiting for you.")
        _delegate(plan, GUIDED[1:], skip)
        plan["review"] += 1

    return _change(registry, find, change, bound=True)


def revisit(registry, find, stage, review, stored):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        if not plan["guided"] or stage not in plan["approved"] or not plan["shown"] or not plan["held"]:
            raise StageError("STALE", "Choose an earlier decision during a review.")
        card = plan["cards"].get(stage)
        if card is None or stage == "levels" and not card.get("options"):
            raise StageError("INVALID", "This stage has no saved review.")
        if stage == "style" and stage in plan["picked"]:
            card["previous"] = card["options"][plan["picked"][stage]]
        before = GUIDED[: GUIDED.index(stage)]
        if sound_stage(plan) not in before:
            plan["audio"] = {}
        plan["approved"] = [key for key in before if key in plan["approved"]]
        plan["delegated"] = [key for key in before if key in plan["delegated"]]
        plan["cards"] = {k: v for k, v in plan["cards"].items() if k in before or k == stage}
        plan["picked"] = {k: v for k, v in plan["picked"].items() if k in before}
        plan.update(shown=stage, review=review + 1, tasks=[], finishedAt=None, sheet=[], questions=[], choices=[])

    return _change(registry, find, change, bound=True)


def approve(
    registry, find, stage, review, *, rest=False, pick=None, stored=None, delegate=False, skip=None, audio=None
):
    def change(plan, bound):
        _guard(plan, review, stored, bound)
        if not stage or stage != plan["shown"] or stage != open_stage(plan) or not plan["held"]:
            raise StageError("STALE", "That review is not the one waiting for you.")
        sequence = order(plan)
        later = sequence[sequence.index(stage) + 1 :]
        if skip is not None:
            _delegate(plan, later, skip)
        card = plan["cards"][stage]
        if delegate:
            if not plan["guided"] or stage == "brief":
                raise StageError("INVALID", "The brief requires approval.")
            plan["delegated"].append(stage)
        else:
            if stage in PICKED:
                plan["picked"][stage] = _pick(card["options"], pick)
            if stage == "presentation":
                indices = pick if isinstance(pick, dict) else {}
                plan["picked"][stage] = {k: _pick(card[k], indices.get(k)) for k in ("title", "cover")}
            if plan["guided"] and card.get("sounds"):
                selected = audio if isinstance(audio, dict) else {}
                for kind, options in card["sounds"].items():
                    choice = selected.get(kind, list(range(len(options))) if stage == "level" else None)
                    if any("notes" in option for option in options):
                        plan["audio"][kind] = "off" if choice == "off" else _pick(options, choice)
                    elif isinstance(choice, list):
                        if not choice or len(choice) > len(options):
                            raise StageError("NO_PICK", "Keep sounds or select silence.")
                        kept = sorted({_pick(options, index) for index in choice})
                        if len(kept) != len(choice):
                            raise StageError("INVALID", "Choose each sound once.")
                        plan["audio"][kind] = kept
                    else:
                        plan["audio"][kind] = choice if choice in ("off", "auto") else _pick(options, choice)
            plan["approved"].append(stage)
        if rest:
            if plan["guided"]:
                plan["delegated"] = [key for key in sequence if key not in plan["approved"]]
            else:
                plan["approved"] = list(sequence)
        _release(plan)
        _finish(plan)

    return _change(registry, find, change, bound=True)


def progress(registry, find, tasks) -> dict:
    listed = rows(tasks, 12, {"name": 60, "state": TASK_STATES}, "tasks")
    if not listed:
        raise StageError("INVALID", "tasks lists at least one task.")

    def change(plan):
        if open_stage(plan) is not None:
            raise StageError("NOT_BUILDING", "The build's tasks are listed once all reviews are complete.")
        plan["tasks"] = listed

    return _change(registry, find, change)


def _note(plan: dict, noted) -> None:
    if noted is not None:
        plan["sheet"] = noted


def text(value, limit: int) -> str | None:
    found = " ".join(value.split()) if isinstance(value, str) else ""
    return found if 0 < len(found) <= limit else None


def _strings(value, most: int, limit: int) -> list[str]:
    if not isinstance(value, list) or len(value) > most:
        return []
    return [found for found in (text(item, limit) for item in value) if found]


def rows(value, most: int, fields: dict, what: str) -> list[dict]:
    if not isinstance(value, list) or len(value) > most:
        raise StageError("INVALID", f"{what} is a list of up to {most}.")
    listed = []
    for item in value:
        item = item if isinstance(item, dict) else {}
        row = {}
        for key, rule in fields.items():
            found = text(item.get(key), rule) if isinstance(rule, int) else item.get(key)
            if found is None or (isinstance(rule, tuple) and found not in rule):
                raise StageError("INVALID", f"Each of {what} needs a valid {key}.")
            row[key] = found
        listed.append(row)
    return listed


def _sheet(value) -> list[dict] | None:
    if value is None:
        return None
    return rows(value, 30, {"section": 30, "text": 120, "by": WRITERS}, "plan")


def brief_card(value, *, allow_passive=False) -> dict:
    value = value if isinstance(value, dict) else {}
    title, summary = text(value.get("title"), 60), text(value.get("summary"), 600)
    plays = _strings(value.get("plays"), 8, 200)
    controls = rows(value.get("controls") or [], 10, {"action": 40, "button": BUTTONS}, "brief.controls")
    passive = allow_passive and value.get("controls") == []
    if not title or not summary or not plays or not (controls or passive):
        raise StageError("INVALID", "brief needs a title, a summary, plays (line by line) and controls.")
    return {
        "title": title,
        "summary": summary,
        "plays": plays,
        "controls": controls,
        "details": rows(value.get("details") or [], 12, {"name": 30, "text": 300}, "brief.details"),
    }
