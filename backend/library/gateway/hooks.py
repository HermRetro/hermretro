from __future__ import annotations


from ... import runs
from ...hermes import host, workflow
from ...system import engines
from .. import access, bindings, file_guard, write_guard
from ...build import modes, plan_stages
from . import studio_commands


def guard_game_record(tool_name=None, args=None, conversation_id=None, session_id=None, **_kwargs):
    if not isinstance(args, dict):
        return None
    named = []
    if tool_name == "terminal":
        message, named = studio_commands.inspect_terminal(args.get("command"))
    elif tool_name in ("read_file", "search_files"):
        message = studio_commands.read_refusal(args)
    elif tool_name in file_guard.FILE_WRITE_TOOLS:
        message, named = None, file_guard.targets(args)
    else:
        return None
    if not message and named:
        ids = [str(value) for value in (conversation_id, session_id) if value]
        message = write_guard.refusal(named, host.registry(), host.profile_identity(), ids)
    return {"action": "block", "message": message} if message else None


def guard_patch(tool_name=None, args=None, conversation_id=None, session_id=None, **_kwargs):
    if tool_name != "patch":
        return None
    message = "Patch only regular source files in this game."
    try:
        ids = [str(value) for value in (conversation_id, session_id) if value]
        scope = access.resolve(host.registry(), host.profile_identity(), ids)
        if engines.of(scope.engine).game_plugins and file_guard.unsupported_move(args):
            return {
                "action": "block",
                "message": "Use *** Move File: /absolute/source -> /absolute/destination inside this game.",
            }
        named = file_guard.targets(args)
        if named and all(scope.writable(path, entry=entry) for path, entry in named):
            return None
        if plan_stages.draft_only(scope.stages):
            message = plan_stages.KEPT
    except Exception:
        host.logger.warning("Could not establish patch ownership", exc_info=True)
    return {"action": "block", "message": message}


def game_context(source_guidance):
    def build_context(session_id=None, is_first_turn=False, user_message=None, **_kwargs):
        retry = plan_stages.retry_request(user_message)
        unavailable = {"action": "block", "message": "That Guided review is no longer available."} if retry else None
        if not isinstance(session_id, str) or not session_id or host.is_child(session_id):
            return unavailable
        try:
            profile = host.profile_identity()
            registry = host.registry()
            find = bindings.plan_in(profile, ids=[session_id])
            kind, bound = registry.binding_for(profile, [session_id])
            mode = modes.recorded(bound, profile) if kind else None
            if kind and not mode:
                return {"context": "[hermretro] " + modes.INVALID}
            if retry:
                if mode != modes.GUIDED:
                    return unavailable
                return {"context": plan_stages.recover(registry, find, retry)}
            plan = plan_stages.own(bound, profile) if kind else None
            if (
                plan
                and not plan["closed"]
                and (not plan["guided"] or plan["retryTool"] or plan_stages.delivered(bound, plan))
            ):
                plan_stages.answered(registry, find)
                kind, bound = registry.binding_for(profile, [session_id])
        except Exception:
            return unavailable
        if kind not in ("game", "pending"):
            return None
        source = bindings.standalone_workspace(bound) if kind == "pending" else None
        context = workflow.context(kind, bound, profile, is_first_turn, workspace=source)
        if kind == "game":
            context += source_guidance(bound.get("projectRoot"))
        return {"context": context}

    return build_context


def make_chat_context(ctx):
    def chat_context(session_id=None, **_kwargs):
        """Keep the kind chosen on the first turn. Runs and child chats get their own instructions."""
        if not isinstance(session_id, str) or not session_id:
            return None
        if host.is_child(session_id):
            parent = host.parent_session(session_id)
            parent_access = access.resolve(host.registry(), host.profile_identity(), [parent])
            if not parent_access.engine:
                return {"context": "[hermretro] No parent project is available. Stop authoring."}
            mode = {modes.BUILD: "Build It", modes.GUIDED: "Guided", modes.UNATTENDED: "Unattended"}[parent_access.mode]
            stage = plan_stages.open_stage(parent_access.stages)
            return {
                "context": f"[hermretro] Assist the parent game chat. Mode: {mode}. "
                + (f"Stage: {stage}. Leave decisions to the parent. " if stage else "")
                + workflow.rules(parent_access.engine, parent_access.components)
            }
        try:
            if runs.session_of([session_id]) is not None:
                return None
            registry, profile = host.registry(), host.profile_identity()
            made_in = registry.chat_kind(profile, session_id, bindings.kind)
            if made_in is None:  # Already bound. build_context owns this turn.
                return None
            choice = engines.of(made_in)
            if choice.release and choice.release.operations:
                release = access.resolve(registry, profile, [session_id]).release
                return {"context": workflow.portable_context(release, creating=True) if release else engines.RECOVERY}
            source = access.resolve(registry, profile, [session_id]).workspace if choice.native_chat else None
        except Exception:
            return None
        start = workflow.preview(workflow.BUILD_START, made_in)
        rules = workflow.rules(made_in)
        if source:
            return {"context": f"[hermretro] {rules} {start} {workflow.standalone(source)}"}
        return {"context": f"[hermretro] For a new game in this chat, use {choice.new_project}. {start} {rules}"}

    return chat_context


def follow_rotation(session_id=None, old_session_id=None, **_kwargs):
    """A compaction that moved the conversation into a new session: its game, New Game record or kept kind is found
    under the new id too, before that session's first turn, whose hooks know only that id."""
    try:
        if session_id and host.rotate_child(old_session_id, session_id):
            return None
        if session_id and old_session_id and runs.session_of([old_session_id]):
            runs.batches.follow_session(old_session_id, session_id)
            return None
        host.registry().note_alias(host.profile_identity(), str(old_session_id or ""), str(session_id or ""))
    except Exception:
        return None


HOOKS = (
    ("pre_tool_call", guard_game_record, False),
    ("pre_tool_call", guard_patch, False),
    ("pre_llm_call", make_chat_context, True),
    ("post_compaction", follow_rotation, False),
)
