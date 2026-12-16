"""The active assignment for a new Build conversation, including after a compaction."""

import json

from ...hermes import workflow as instructions
from ...build import workflow


def assignment(plan):
    if not plan["version"]:
        return workflow.assignment(plan)
    detail = workflow.details(plan)
    stage = detail["stage"]
    task = detail["nextStep"]
    if plan["held"]:
        return task
    if stage == "brief":
        if plan["mode"] == "plan":
            task = "Use hermretro:game-planning. " + task
    elif detail["reviewRequired"]:
        task = instructions.stage_guidance(plan["approved"], stage, plan["engine"])
    elif stage == "deliver":
        task += " " + instructions.BUILD_REPORT_GUIDANCE
    elif stage in ("style", "art", "title", "cover"):
        task += " Use hermretro:pixel-art."
    if stage == "level" and "cover" in detail["choices"]:
        task = "Set the approved cover with chromatic_game_info first. " + task

    scope = {key: detail[key] for key in ("brief", "requirements", "choices", "tuning") if detail[key]}
    return (
        f"First build ({plan['mode']}, revision {plan['revision']}). Current stage: {stage}. {task} "
        "Recover the assignment with chromatic_work_status. For a scope change propose a replacement brief "
        "with chromatic_plan_review and wait. "
        + ("Approved game data: " + json.dumps(scope, ensure_ascii=False) if scope else "")
    )
