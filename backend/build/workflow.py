"""First builds. Only the Build page can approve a review. Skipping it leaves the work due."""

from __future__ import annotations

from dataclasses import dataclass
import time

from .engines import ENGINES


__all__ = ["assignment", "details"]


MAX_REQUIREMENTS = 32


@dataclass(frozen=True)
class Stage:
    name: str
    task: str
    review: str = "plan"
    needs_rom: bool = False


STAGES = (
    Stage(
        "brief",
        "Propose the game with chromatic_plan_review (stage brief). Put each testable promise in plays, "
        "including counts, controls, recovery and win conditions. Use only as many lines as needed. Include exclusions in details. "
        "Set otherLevels false for a single level or endless game.",
        "always",
    ),
    Stage("style", "Build a real gameplay screen in the chosen style.", needs_rom=True),
    Stage("art", "Produce original PNG sprites and backgrounds under assets/. Starter art does not count."),
    Stage("title", "Build the title screen with the finished art.", needs_rom=True),
    Stage("cover", "Set an original cover with chromatic_game_info."),
    Stage(
        "level",
        "Prove the core loop, recovery and objective before expanding. Try a blocked or losing move where applicable.",
        needs_rom=True,
    ),
    Stage("levels", "Lay out the remaining levels."),
    Stage(
        "build",
        "Finish every approved requirement. Keep docs/game/TEST-PLAN.md current with one or more "
        "checks (T1, T2...) per requirement. Set the game card, cover and controls. Build the final ROM.",
        "never",
        True,
    ),
    Stage(
        "verify",
        "Playtest controls, visuals, mechanics and recovery. Bind recordings and replay with chromatic_playtest. "
        "Assert state when available. Give visualReason for each visual-only coverage row. "
        "Fix failures. Match the test plan exactly. Use distinct observations when sharing a visual checkpoint. Only prove completion for "
        "an open F1 or on request.",
        "never",
        True,
    ),
    Stage("deliver", "Deliver this verified ROM.", "never", True),
)
BY_NAME = {stage.name: stage for stage in STAGES}
REVIEWS = tuple(stage.name for stage in STAGES if stage.review != "never")


def begin(record: dict, profile: str | None) -> None:
    # A separate key prevents a still-running old gateway normalising away new fields.
    record["workflow"] = {
        "version": 1,
        "plannedChecks": True,
        "profile": profile,
        "engine": record["kind"],
        "mode": "plan" if record["plan"] else "build",
        "revision": 0,
        "approved": [],
        "skipped": [],
        "completed": {},
        "history": [],
        "requirements": {},
        "shown": None,
        "review": 0,
        "held": False,
        "closed": False,
        "questions": [],
        "sheet": [],
        "cards": {},
        "picked": {},
        "tasks": [],
        "receipts": [],
    }


def sequence(plan: dict) -> list[str]:
    return [name for name in BY_NAME if name != "levels" or plan.get("brief", {}).get("otherLevels", True)]


def current(plan: dict) -> str:
    if plan.get("version") != 1:
        return "unsupported"
    return next((name for name in sequence(plan) if name not in plan["completed"]), "done")


def reviews(plan: dict) -> list[str]:
    return [
        name
        for name in sequence(plan)
        if BY_NAME[name].review == "always"
        or (BY_NAME[name].review == "plan" and plan["mode"] == "plan" and name not in plan["skipped"])
    ]


def requirements(record: dict) -> dict:
    """Restore approved play order after the registry serializes maps with sorted keys."""
    ids = {line: key for key, line in record["requirements"].items()}
    return {ids[line]: line for line in record.get("brief", {}).get("plays", []) if line in ids}


def _choice_names(plan):
    return {name: plan["cards"][name]["options"][index]["name"] for name, index in plan["picked"].items()}


def approve(plan: dict, stage: str, rest: bool) -> None:
    if stage == "brief":
        brief = plan["cards"]["brief"]
        previous = {text: key for key, text in plan["requirements"].items()}
        requirements = {}
        for line in brief["plays"]:
            if line not in previous:
                plan["serial"] = plan.get("serial", 0) + 1
                previous[line] = f"R{plan['serial']}"
            requirements[previous[line]] = line
        if plan["revision"]:
            # Older workflows did not retain selections when replacing the brief.
            if plan["history"]:
                plan["history"][-1]["choices"] = _choice_names(plan)
            plan["revisedAt"] = time.time()
            # Verification retries replace the latest result, never the baseline for this revision.
            if "verifiedScope" in plan:
                plan["previousScope"] = plan["verifiedScope"]
        plan.update(brief=brief, revision=plan["revision"] + 1, requirements=requirements)
        plan["history"].append({"revision": plan["revision"], "brief": brief, "requirements": requirements})
        plan.update(approved=[], completed={}, picked={}, cards={"brief": brief}, receipts=[], tasks=[], skipped=[])
        plan["history"] = plan["history"][-16:]
        plan.pop("proof", None)
        plan.pop("needsReport", None)
    if stage in plan["picked"] and plan["history"]:
        plan["history"][-1]["choices"] = _choice_names(plan)
    plan["approved"].append(stage)
    plan["completed"][stage] = {"review": plan["review"]}
    if rest and plan["mode"] == "plan":
        plan["skipped"] = [name for name in REVIEWS if name in sequence(plan) and name not in plan["approved"]]


def status(plan: dict) -> dict:
    stage = current(plan)
    # Show exactly the reviews this click will leave, without changing the approved assignment yet.
    proposed = {**plan, "brief": plan["cards"]["brief"], "skipped": []} if plan["shown"] == "brief" else plan
    return {
        "stage": stage,
        "reviewRequired": stage in reviews(plan),
        "all": reviews(proposed),
        "building": stage not in reviews(plan) and not plan["shown"],
        **{key: plan[key] for key in ("version", "mode", "engine", "revision", "skipped")},
    }


def _reference(stage, engine):
    """One starting point per task. Keep detailed engine recipes out of the regular prompt."""
    c = engine == "gbdk"
    author = "c-game-development" if c else "game-development"
    if stage in ("style", "title", "cover"):
        return "pixel-art"
    if stage == "art":
        return f"{author}/references/" + ("art.md" if c else "tools/art.md")
    if stage in ("level", "levels"):
        return "game-planning/references/solvability.md"
    if stage == "build":
        return f"{author}/references/building.md"
    if stage == "verify":
        return "rom-debugging/references/plan-replay.md"
    return None


def assignment(plan: dict) -> str:
    stage = current(plan)
    task = _assignment(plan, stage)
    if stage == "unsupported" or plan["held"]:
        return task
    if stage == "style":
        task += " Write docs/game/TEST-PLAN.md. The studio maintains the brief, backlog, decisions and results."
    if stage in ("style", "build", "verify") and plan.get("plannedChecks"):
        task += " Use a TEST-PLAN.md table with ID | Requirement | When | Then. List R IDs separated by commas and an observable outcome."
    if stage in ("level", "verify"):
        state = (
            "expect.symbols (named unsigned bytes)" if plan["engine"] == "gbdk" else "expect.scene or expect.variables"
        )
        task += f" Use {state} for gameplay checks."
    guide = _reference(stage, plan["engine"])
    if guide:
        skill, _, file = guide.partition("/")
        reference = f', file_path="{file}"' if file else ""
        task += f' If needed, use skill_view("hermretro:{skill}"{reference}).'
    return task


def _assignment(plan: dict, stage: str) -> str:
    if stage == "unsupported":
        return "This workflow version needs a compatible hermretro. Stop and tell the user."
    if plan["held"]:
        return "End your turn and wait for the user."
    if stage == "done":
        return "Delivery is complete."
    task = BY_NAME[stage].task
    if stage == "brief":
        discussion = (
            "Ask unresolved questions with chromatic_plan_ask first and wait for answers. "
            if plan["mode"] == "plan"
            else "Decide open details yourself and propose a concise brief. "
        )
        return discussion + task + " Stop for approval on the Build page. Create nothing yet."
    if stage == "deliver":
        missing = [
            tool for tool in ("chromatic_present_game", "chromatic_build_report") if tool not in plan["receipts"]
        ]
        if plan.get("needsReport"):
            missing.reverse()
        return (
            task
            + " Call "
            + " then ".join(missing)
            + ". If evidence is needed report first. Do not repeat accepted calls."
        )
    if stage in ("build", "verify") and plan.get("revisedAt"):
        task += " Add or update checks for new requirements and replay them after the revision."
    if stage in reviews(plan):
        return (
            ENGINES[plan["engine"]].review[stage]
            + ". Submit this stage with chromatic_plan_review and wait for the user."
        )
    return (
        task + f" Call chromatic_work_submit with stage {stage}, revision {plan['revision']} and a summary. "
        "Follow the returned nextStep immediately without waiting for a user response."
    )


def details(plan: dict) -> dict:
    choices = {name: plan["cards"][name]["options"][index] for name, index in plan["picked"].items()}
    progress = status(plan)
    # The page uses building to keep its progress panel visible after delivery.
    # A builder asking for its assignment has no further work at that point.
    if progress["stage"] == "done":
        progress["building"] = False
    return {
        **progress,
        "brief": plan.get("brief"),
        "requirements": requirements(plan),
        "choices": choices,
        "completed": plan["completed"],
        "receipts": plan["receipts"],
        "nextStep": assignment(plan),
        "coverage": plan.get("proof", {}).get("coverage", {}),
        "evidence": plan.get("proof", {}).get("evidence", {}),
        "tuning": plan["cards"].get("level", {}).get("tuning", []) if "level" in plan["approved"] else [],
    }
