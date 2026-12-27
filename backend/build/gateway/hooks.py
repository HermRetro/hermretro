from __future__ import annotations

from ...hermes import host
from ... import library
from .. import plan_stages
from . import plan_documents, plan_previews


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
    target = tool_name
    if tool_name == "tool_call":
        # Deferred calls can reach the hook wrapped, individually, or both.
        calls = args.get("calls") if isinstance(args, dict) else None
        target = (
            calls[0].get("name") if isinstance(calls, list) and len(calls) == 1 and isinstance(calls[0], dict) else None
        )
        args = calls[0].get("arguments") if target else None
    if plan and plan["retryTool"]:
        lookup = isinstance(target, str) and target in _READ_ONLY
        if not lookup and (target != plan["retryTool"] or plan["held"]):
            return {
                "action": "block",
                "message": "Only the missing Guided card can be retried. Leave the game unchanged.",
            }
    message = plan_stages.refusal(plan, target, args)
    return {"action": "block", "message": message} if message else None


def keep_brief(tool_name=None, conversation_id=None, session_id=None, **_kwargs):
    if tool_name not in ("chromatic_project_create", "chromatic_project_create_blank"):
        return
    try:
        profile = host.profile_identity()
        registry = host.registry()
        ids = [str(value) for value in (conversation_id, session_id) if value]
        with registry.locked():
            data = registry.load()
            bound = library.bindings.plan_in(profile, ids=ids)(data)
            if not bound or not bound.get("projectRoot") or not (plan := plan_stages.own(bound, profile)):
                return
            if plan_previews.keep_drafts(bound, plan):
                registry.save(data)
            plan_documents.write(bound["projectRoot"], plan)
    except Exception:
        host.logger.warning("Could not keep the approved brief with its new game", exc_info=True)


HOOKS = (("pre_tool_call", guard_plan_stage, False), ("post_tool_call", keep_brief, False))
