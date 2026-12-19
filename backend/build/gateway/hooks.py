from __future__ import annotations

from ...hermes import host
from .. import plan_stages


def guard_plan_stage(tool_name=None, conversation_id=None, session_id=None, **_kwargs):
    ids = [str(value) for value in (conversation_id, session_id) if value]
    if host.is_child(session_id):
        ids = [host.parent_session(session_id)]
    if tool_name not in plan_stages.WAITS_FOR or not ids:
        return None
    profile = host.profile_identity()
    kind, bound = host.registry().binding_for(profile, ids)
    message = plan_stages.refusal(plan_stages.own(bound, profile), tool_name) if kind else None
    return {"action": "block", "message": message} if message else None


HOOKS = (("pre_tool_call", guard_plan_stage, False),)
