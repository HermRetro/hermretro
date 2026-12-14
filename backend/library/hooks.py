from __future__ import annotations

import stat
from pathlib import Path

from .. import catalog
from .. import runs
from ..hermes import host, workflow
from ..hermes.declare import on_studio_start
from ..catalog import bindings, plan_stages
from . import file_guard
from .publish import hooks as publish_hooks, reviews
from .workflow import hooks as workflow_hooks
from .contributions import monitor, chat as contributions
from ..catalog import start_cleanup as _start_install_review_cleanup


@on_studio_start
def start_install_review_cleanup() -> None:
    _start_install_review_cleanup()
    reviews.prune_expired()
    monitor.schedule()


def guard_game_record(tool_name=None, args=None, conversation_id=None, session_id=None, **_kwargs):
    if tool_name not in file_guard.FILE_WRITE_TOOLS or not isinstance(args, dict):
        return None
    ids = [str(value) for value in (conversation_id, session_id) if value]
    message = file_guard.refusal(args, host.registry(), host.profile_identity(), ids)
    return {"action": "block", "message": message} if message else None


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
        if kind == "game":
            root = bound.get("projectRoot")
            title = bound.get("title") or Path(root or "").name
            made_in = "gbdk" if root and catalog.project.written_in_c(Path(root)) else "gbstudio"
            stages = plan_stages.own(bound, profile)
            guidance = _game_guidance(bound, root, is_first_turn, stages, made_in)
            report = "" if plan_stages.open_stage(stages) else " " + workflow.BUILD_REPORT_GUIDANCE
            return {
                "context": (
                    f"[hermretro] This is the Build conversation of the game \"{title}\" "
                    f"({bound.get('projectRoot')}). The game is selected for you on the first chromatic "
                    "call. This conversation works on this one game: do not create or open other "
                    "projects here; for another game the user uses New Game or picks it on the "
                    "hermretro Build page. "
                    + workflow.KIND_RULES[made_in]
                    + " "
                    + workflow.SHOW_ART_CONTEXT
                    + " "
                    + guidance
                    + report
                    + source_guidance(root)
                )
            }
        if kind == "pending":
            name = bound.get("name")
            called = f" called \"{name}\"" if name else ""
            made_in = bindings.new_game_kind(bound)
            if bound.get("plan") and plan_stages.state(bound):
                start = ("Their message is the idea. " if is_first_turn else "") + _plan_guidance(bound, made_in)
            elif is_first_turn:
                start = "Their message is the idea. " + workflow.BUILD_START
            else:
                start = workflow.BUILD_CONTINUE
            return {
                "context": (
                    f"[hermretro] The user started a new Game Boy Color game{called} with New Game on the "
                    "hermretro Build page. "
                    + workflow.KIND_RULES[made_in]
                    + " When approved, create exactly one new project "
                    f"({bindings.NEW_PROJECT[made_in]}). " + start
                )
            }
        return None

    return build_context


def make_chat_context(ctx):
    def chat_context(session_id=None, **_kwargs):
        """Keep the kind chosen on the first turn. Runs and child chats get their own instructions."""
        if not isinstance(session_id, str) or not session_id or host.is_child(session_id):
            return None
        try:
            if runs.session_of([session_id]) is not None:
                return None
            made_in = host.registry().chat_kind(host.profile_identity(), session_id, lambda: bindings.kind(ctx))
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
        host.registry().note_alias(host.profile_identity(), str(old_session_id or ""), str(session_id or ""))
    except Exception:
        return None


def _plan_guidance(pending: dict, made_in: str) -> str:
    stages = plan_stages.state(pending)
    current = plan_stages.open_stage(stages)
    if current in (None, "brief"):
        return workflow.PLAN_START if current else workflow.PLAN_PROJECT + workflow.PLAN_BUILD
    return workflow.PLAN_PROJECT + workflow.stage_guidance(stages["approved"], current, made_in)


def _game_guidance(game: dict, root: str | None, first: bool, stages: dict | None, made_in: str) -> str:
    current = plan_stages.open_stage(stages)
    if current:
        return workflow.stage_guidance(stages["approved"], current, made_in)
    if stages and stages["finishedAt"] and not stages["closed"] and not plan_stages.delivered(game, stages):
        return workflow.PLAN_BUILD
    presented = game.get("presented")
    if isinstance(presented, dict) and isinstance(presented.get("t"), (int, float)):
        return workflow.EDIT_GAME

    session = game.get("session")
    session = session if isinstance(session, dict) else {}
    plan = game.get("initialPlan", session.get("plan"))
    if plan is True:
        return workflow.PLAN_BOUND
    if plan is False:
        return workflow.BUILD_BOUND
    if session.get("edit") is True or first or not root:
        return workflow.EDIT_GAME

    # A legacy New Game bound the chat before writing its plans or making its first build.
    # Earlier plans or activity belong to an existing game, even if later turns updated its notes.
    bound_at = session.get("createdAt")
    activity = (game.get(key) for key in ("lastBuild", "lastWebExport"))
    if isinstance(bound_at, (int, float)) and not any(
        isinstance(record, dict) and isinstance(record.get("t"), (int, float)) and record["t"] < bound_at
        for record in activity
    ):
        docs = Path(root, "docs", "game")
        for name, guidance in (("GAME-BRIEF.md", workflow.PLAN_BOUND), ("FIRST-BUILD.md", workflow.BUILD_BOUND)):
            try:
                info = (docs / name).stat(follow_symlinks=False)
            except OSError:
                continue
            if stat.S_ISREG(info.st_mode) and info.st_mtime >= bound_at:
                return guidance
    return workflow.EDIT_GAME


build_context = game_context(contributions.guidance)

HOOKS = (
    *publish_hooks.HOOKS,
    ("pre_tool_call", guard_game_record, False),
    *workflow_hooks.HOOKS,
    ("pre_llm_call", build_context, False),
    ("pre_llm_call", make_chat_context, True),
    ("post_compaction", follow_rotation, False),
)
