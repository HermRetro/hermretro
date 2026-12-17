from __future__ import annotations

import time

from . import workflow
from .engines import ENGINES

__all__ = [
    "StageError",
    "answered",
    "begin",
    "carry",
    "delivered",
    "open_stage",
    "own",
    "owned",
    "public",
    "refusal",
    "state",
]

STAGES = workflow.REVIEWS
PICKED = ("style", "title", "cover")
BUTTONS = ("D-pad", "Up", "Down", "Left", "Right", "A", "B", "Start", "Select")
WRITERS = ("user", "agent", "open")
TASK_STATES = ("done", "now", "next")

_AUTHORING = (
    "asset_import",
    "asset_update",
    "asset_delete",
    "sprite_edit",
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
    "engine_field_update",
    "collision_edit",
    "game_info",
)
WAITS_FOR = {
    "chromatic_project_create": ("brief",),
    "chromatic_project_create_blank": ("brief",),
    **{f"chromatic_{name}": () for name in _AUTHORING},
    "write_file": (),
    "patch": (),
    "chromatic_build_report": STAGES,
}


class StageError(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def begin(record: dict, profile: str | None) -> None:
    workflow.begin(record, profile)


def own(bound, profile: str | None) -> dict | None:
    plan = state(bound)
    return plan if plan and plan["profile"] in (None, profile) else None


def owned(bound, profile: str | None) -> bool:
    return own(bound, profile) is not None


def carry(entry: dict, record: dict) -> None:
    for key in ("workflow", "stages"):
        if key in record and key not in entry:
            entry[key] = record[key]


def state(bound) -> dict | None:
    if isinstance(bound, dict) and "workflow" in bound:
        work = bound["workflow"]
        if (
            isinstance(work, dict)
            and type(work.get("version")) is int
            and work["version"] == 1
            and work.get("mode") in ("build", "plan")
            and isinstance(work.get("engine"), str)
            and work["engine"] in ENGINES
            and all(isinstance(work.get(k), dict) for k in ("completed", "cards", "requirements", "picked"))
            and all(
                isinstance(work.get(k), list)
                for k in ("approved", "skipped", "sheet", "questions", "receipts", "history", "tasks")
            )
            and all(type(work.get(k)) is int and work[k] >= 0 for k in ("review", "revision"))
            and all(type(work.get(k)) is bool for k in ("held", "closed"))
            and "profile" in work
            and "shown" in work
            and ("brief" not in work or isinstance(work["brief"], dict))
            and ("verify" not in work["completed"] or isinstance(work.get("proof", {}).get("coverage"), dict))
        ):
            return work
        return {"version": 0, "profile": None, "closed": False}
    record = bound.get("stages") if isinstance(bound, dict) else None
    if not isinstance(record, dict) or not isinstance(record.get("approved"), list):
        return None
    finished = record.get("finishedAt")
    return {
        "profile": record.get("profile") if isinstance(record.get("profile"), str) else None,
        "approved": [stage for stage in STAGES if stage in record["approved"]],
        "shown": record.get("shown") if record.get("shown") in STAGES else None,
        "review": record.get("review") if isinstance(record.get("review"), int) else 0,
        "held": record.get("held") is True,
        "closed": record.get("closed") is True,
        "finishedAt": finished if isinstance(finished, (int, float)) else None,
        "questions": _strings(record.get("questions"), 5, 300),
        "sheet": record.get("sheet") if isinstance(record.get("sheet"), list) else [],
        "cards": record.get("cards") if isinstance(record.get("cards"), dict) else {},
        "picked": record.get("picked") if isinstance(record.get("picked"), dict) else {},
        "tasks": record.get("tasks") if isinstance(record.get("tasks"), list) else [],
    }


def open_stage(plan: dict | None) -> str | None:
    if plan and "version" in plan:
        if not plan["version"]:
            return None
        stage = workflow.current(plan)
        return stage if stage in workflow.reviews(plan) else None
    return next((stage for stage in STAGES if stage not in plan["approved"]), None) if plan else None


def public(bound) -> dict | None:
    plan = state(bound)
    if plan is None or plan["closed"]:
        return None
    if plan.get("version") == 0:
        return None
    return {
        "all": list(STAGES),
        "approved": plan["approved"],
        "shown": plan["shown"],
        "review": plan["review"],
        "questions": plan["questions"],
        "building": open_stage(plan) is None,
        **(workflow.status(plan) if "version" in plan else {}),
    }


def refusal(plan: dict | None, tool: str) -> str | None:
    if plan and "version" in plan and not plan["closed"]:
        if plan["version"] != 1:
            return workflow.assignment(plan)
        if plan["held"]:
            return f"The user has not answered yet, so {tool} changed nothing. End your turn and wait for them."
        if tool == "chromatic_build_report" and workflow.current(plan) != "deliver":
            return "Finish the current assignment before reporting. Read chromatic_work_status."
        if workflow.current(plan) == "brief":
            return f"{tool} waits for the user's approval of the brief. Show it with chromatic_plan_review."
        return None
    current = open_stage(plan)
    if current is None or tool not in WAITS_FOR:
        return None
    if plan["held"]:
        return f"The user has not answered yet, so {tool} changed nothing. End your turn and wait for them."
    if current not in WAITS_FOR[tool]:
        return None
    return (
        f"{tool} waits for the user's approval of the {current} review, so it changed nothing. Finish that stage, "
        "show it with chromatic_plan_review and end your turn."
    )


def delivered(bound, plan: dict | None) -> bool:
    if plan and "version" in plan:
        return workflow.current(plan) == "done"
    presented = bound.get("presented") if isinstance(bound, dict) else None
    if not plan or plan["finishedAt"] is None or not isinstance(presented, dict) or presented.get("unfinished"):
        return False
    shown = presented.get("t")
    return isinstance(shown, (int, float)) and shown >= plan["finishedAt"]


def _change(registry, find, change, *, bound: bool = False) -> dict:
    with registry.locked():
        data = registry.load()
        found = find(data)
        plan = state(found)
        if plan is None or plan["closed"]:
            raise StageError("NO_PLAN", "This game has no planning session.")
        if plan.get("version") == 0:
            raise StageError("UNSUPPORTED", workflow.assignment(plan))
        change(plan, found) if bound else change(plan)
        found["workflow" if "version" in plan else "stages"] = plan
        registry.save(data)

    from . import documents

    documents.sync(registry, found)
    return plan


def ask(registry, find, questions, sheet) -> dict:
    asked = _strings(questions, 5, 300)
    if not asked or len(asked) != len(questions):
        raise StageError("INVALID", "questions is one to five questions, each up to 300 characters.")
    noted = _sheet(sheet)

    def change(plan):
        if plan.get("mode") == "build":
            raise StageError("NO_PLAN", "Build it takes a brief directly.")
        if open_stage(plan) is None or plan["held"]:
            raise StageError("NO_STAGE", "There is no open question step.")
        plan.update(questions=asked, held=True, shown=None)
        _note(plan, noted)

    return _change(registry, find, change)


def _current(plan: dict, stage) -> None:
    if "version" in plan:
        if plan.get("version") != 1 or plan["held"] or workflow.current(plan) == "done":
            raise StageError("NO_STAGE", "No new review can be shown now.")
        if stage == "brief":
            return
    current = open_stage(plan)
    if current is None:
        raise StageError("NO_STAGE", "Every stage is approved: there is nothing left to review.")
    if stage != current:
        raise StageError("WRONG_STAGE", f"The stage to show now is {current}.")


def expect(registry, find, stage):
    found = find(registry.load())
    plan = state(found)
    if plan is None or plan["closed"]:
        raise StageError("NO_PLAN", "This game has no planning session.")
    _current(plan, stage)
    return found


def show(registry, find, stage, card: dict, sheet, expected=None) -> dict:
    noted = _sheet(sheet)

    def change(plan, bound):
        if expected is not None and expected != bound:
            raise StageError("STALE", "The project changed. Read the current assignment again.")
        _current(plan, stage)
        plan["cards"] = {**plan["cards"], stage: card}
        plan.update(shown=stage, review=plan["review"] + 1, held=True, questions=[])
        _note(plan, noted)

    return _change(registry, find, change, bound=True)


def answered(registry, find) -> None:
    def change(plan, bound):
        if plan.get("brief") and plan["shown"] == "brief":
            plan["cards"]["brief"] = plan["brief"]
        plan.update(held=False, questions=[], shown=None)
        if delivered(bound, plan):
            plan["closed"] = True

    _change(registry, find, change, bound=True)


def approve(registry, find, stage, review, *, rest: bool = False, pick=None) -> dict:
    def change(plan):
        replacing = "version" in plan and stage == "brief"
        if (
            not stage
            or stage != plan["shown"]
            or (not replacing and stage != open_stage(plan))
            or type(review) is not int
            or review != plan["review"]
        ):
            raise StageError("STALE", "That review is not the one waiting for you.")
        options = plan["cards"].get(stage, {}).get("options") or []
        if stage in PICKED:
            if not isinstance(pick, int) or isinstance(pick, bool) or not 0 <= pick < len(options):
                raise StageError("NO_PICK", "Pick one of the options first.")
            plan["picked"] = {**plan["picked"], stage: pick}
        if "version" in plan:
            workflow.approve(plan, stage, rest)
            plan.update(shown=None, held=False)
            return
        plan["approved"] = list(STAGES) if rest else [*plan["approved"], stage]
        plan.update(shown=None, held=False)
        if open_stage(plan) is None:
            plan["finishedAt"] = time.time()

    return _change(registry, find, change)


def progress(registry, find, tasks) -> dict:
    listed = rows(tasks, 12, {"name": 60, "state": TASK_STATES}, "tasks")
    if not listed:
        raise StageError("INVALID", "tasks lists at least one task.")

    def change(plan):
        if open_stage(plan) is not None or "version" in plan:
            raise StageError("NOT_BUILDING", "The build's tasks are listed once every stage is approved.")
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


def brief_card(value) -> dict:
    value = value if isinstance(value, dict) else {}
    title, summary = text(value.get("title"), 60), text(value.get("summary"), 600)
    plays = _strings(value.get("plays"), workflow.MAX_REQUIREMENTS, 200)
    controls = rows(value.get("controls") or [], 10, {"action": 40, "button": BUTTONS}, "brief.controls")
    if not title or not summary or not plays or not controls:
        raise StageError("INVALID", "brief needs a title, a summary, plays (line by line) and controls.")
    if not isinstance(value.get("plays"), list) or len(plays) != len(value["plays"]) or len(set(plays)) != len(plays):
        raise StageError("INVALID", "Give one distinct, nonempty line per requirement.")
    if type(value.get("otherLevels", True)) is not bool:
        raise StageError("INVALID", "otherLevels must be a boolean.")
    return {
        **({"otherLevels": value["otherLevels"]} if "otherLevels" in value else {}),
        "title": title,
        "summary": summary,
        "plays": plays,
        "controls": controls,
        "details": rows(value.get("details") or [], 12, {"name": 30, "text": 300}, "brief.details"),
    }
