from __future__ import annotations

from ...hermes import host
from .. import plan_stages


def guard_plan_stage(tool_name=None, conversation_id=None, session_id=None, args=None, **_kwargs):
    ids = [str(value) for value in (conversation_id, session_id) if value]
    if tool_name not in plan_stages.WAITS_FOR or not ids:
        return None
    profile = host.profile_identity()
    kind, bound = host.registry().binding_for(profile, ids)
    plan = plan_stages.own(bound, profile) if kind else None
    if (
        plan
        and plan.get("version") == 1
        and tool_name == "chromatic_build_report"
        and isinstance(args, dict)
        and args.get("unfinished")
        and not plan["held"]
        and plan["revision"]
    ):
        return None
    message = plan_stages.refusal(plan, tool_name)
    return {"action": "block", "message": message} if message else None


HOOKS = (("pre_tool_call", guard_plan_stage, False),)
