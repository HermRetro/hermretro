from __future__ import annotations

import os
from pathlib import Path

from ... import runs
from ...system import engines
from ...hermes import host, workflow
from .. import access, bindings, workspace
from ...build import plan_stages
from . import file_guard, studio_commands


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
        message = file_guard.refusal(named, host.registry(), host.profile_identity(), ids)
    return {"action": "block", "message": message} if message else None


def guard_patch(tool_name=None, args=None, conversation_id=None, session_id=None, **_kwargs):
    if tool_name != "patch":
        return None
    try:
        ids = [str(value) for value in (conversation_id, session_id) if value]
        scope = access.resolve(host.registry(), host.profile_identity(), ids)
        named = file_guard.targets(args)
        if (
            scope.root
            and named
            and all(workspace.allowed(scope.root, scope.engine, path, write=True, entry=entry) for path, entry in named)
        ):
            return None
    except Exception:
        host.logger.warning("Could not establish patch ownership", exc_info=True)
    return {"action": "block", "message": "Patch only regular source files in this game."}


def game_context(source_guidance):
    def build_context(session_id=None, is_first_turn=False, **_kwargs):
        if not isinstance(session_id, str) or not session_id:
            return None
        try:
            profile = host.profile_identity()
            kind, bound = host.registry().binding_for(profile, [session_id])
            if kind and plan_stages.owned(bound, profile) and plan_stages.public(bound):
                plan_stages.answered(host.registry(), bindings.plan_in(profile, ids=[session_id]))
        except Exception:
            return None
        if kind not in ("game", "pending"):
            return None
        context = workflow.context(kind, bound, profile, is_first_turn)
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
            engine = access.resolve(host.registry(), host.profile_identity(), [parent]).engine
            if not engine:
                return {"context": "[hermretro] No parent project is available. Stop authoring."}
            return {"context": "[hermretro] Assist the parent game chat. " + workflow.KIND_RULES[engine]}
        try:
            if runs.session_of([session_id]) is not None:
                return None
            registry, profile = host.registry(), host.profile_identity()
            trial = os.environ.get("HERMRETRO_BENCH_ENGINE")
            if trial in engines.FORMATS and (seed := os.environ.get("HERMRETRO_REPAIR_PROJECT")):
                # Only the local benchmark launcher names an existing game. Never use model arguments here.
                root = Path(seed)
                if not access.compatible(root, trial):
                    return {"context": "[hermretro] Invalid repair project. Stop authoring."}
                if registry.binding_for(profile, [session_id])[0] is None:
                    registry.upsert(seed, engine=trial, claim=(profile, session_id, (), False))
                return None
            made_in = registry.chat_kind(
                profile, session_id, lambda: trial if trial in engines.FORMATS else bindings.kind(ctx)
            )
        except Exception:
            return None
        if made_in is None:  # Already bound. build_context owns this turn.
            return None
        return {
            "context": f"[hermretro] For a new game in this chat, use {bindings.NEW_PROJECT[made_in]} after approval. "
            + workflow.KIND_RULES[made_in]
        }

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
