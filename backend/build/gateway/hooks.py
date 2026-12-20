from __future__ import annotations

from ...hermes import host
from .. import plan_stages


_READ_ONLY = {"tool_describe", "tool_search", "skill_view", "skills_list", "read_file", "search_files"}


def guard_plan_stage(tool_name=None, conversation_id=None, session_id=None, args=None, **_kwargs):
    ids = [str(value) for value in (conversation_id, session_id) if value]
    if host.is_child(session_id):
        ids = [host.parent_session(session_id)]
    if not ids or tool_name in _READ_ONLY:
        return None
    profile = host.profile_identity()
    kind, bound = host.registry().binding_for(profile, ids)
    plan = plan_stages.own(bound, profile) if kind else None
    if plan and plan["retryTool"]:
        # Deferred calls can reach the hook wrapped, individually, or both.
        target = tool_name
        if tool_name == "tool_call":
            calls = args.get("calls") if isinstance(args, dict) else None
            target = (
                calls[0].get("name")
                if isinstance(calls, list) and len(calls) == 1 and isinstance(calls[0], dict)
                else None
            )
        lookup = isinstance(target, str) and target in _READ_ONLY
        if not lookup and (target != plan["retryTool"] or plan["held"]):
            return {
                "action": "block",
                "message": "Only the missing Guided card can be retried. Leave the game unchanged.",
            }
    message = plan_stages.refusal(plan, tool_name)
    return {"action": "block", "message": message} if message else None


HOOKS = (("pre_tool_call", guard_plan_stage, False),)
