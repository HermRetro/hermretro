from __future__ import annotations

import json
import secrets
from pathlib import Path

from ...hermes import host
from ...hermes.declare import on_studio_start
from ...game import release
from . import reviews
from .tools import APPROVAL_ACTIONS

PUBLISH_TOOL = "chromatic_game_publish"


def approve_publish(tool_name=None, args=None, **kwargs):
    """A push to GitHub asks every time, whatever ``hardware_enabled`` says: the message names what goes out
    (``release.publish_preview``), and the rule key is this tool call's own, so neither "session" nor "always"
    covers another push. ``check`` changes nothing on GitHub and does not ask."""
    if tool_name != PUBLISH_TOOL or not isinstance(args, dict) or args.get("action") not in APPROVAL_ACTIONS:
        return None
    bound = None
    try:
        bound = host.bound_game(str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        root = Path(bound["projectRoot"]) if bound and isinstance(bound.get("projectRoot"), str) else None
        if args.get("review"):
            scope = (
                "chat",
                str(root),
                str(kwargs.get("conversation_id") or ""),
                str(kwargs.get("session_id") or ""),
                "export" if args["action"] == "export" else "publish",
            )
            planned = reviews.get(args["review"], scope).summary
        else:
            planned = release.publish_preview(root, args) if root is not None and root.is_dir() else {}
    except Exception:  # the prompt still asks; the tool refuses what it cannot read
        host.logger.debug("hermretro: could not read the publish for its approval", exc_info=True)
        planned = {}
    title = (bound or {}).get("title") or "this chat's game"
    contents = {"game": "Game only", "web": "Web game", "pocket": "Pocket"}.get(planned.get("mode"), "Source")
    message = (
        f"Publish {title} ({contents}) to GitHub, as public files anyone can read. "
        f"Account: {planned.get('login')}. Create repository: {bool(planned.get('create'))}. "
        f"ROM: {planned.get('rom') or 'none'}. Removed files: {planned.get('removed', 0)}. "
        f"Files changed on GitHub to replace: {planned.get('replaced', 0)}. Earlier versions remain public. "
        f"Repository: {planned.get('repo') or args.get('repo') or 'not named'}; "
        f"version: {planned.get('version') or 'unknown'}; licence: {planned.get('licence') or args.get('license')}; "
        f"changelog: {json.dumps(str(planned.get('changes') or args.get('changes') or ''))}; files: {planned.get('files', 'unknown')}."
    )
    if args["action"] == "export":
        files = planned.get("files")
        count = "1 file" if files == 1 else f"{files} files"
        message = f"Export {title} ({contents}, {count}) to {planned.get('path')}?"
    call = str(kwargs.get("tool_call_id") or "") or secrets.token_hex(16)
    return {"action": "approve", "message": message, "rule_key": f"hermretro:{PUBLISH_TOOL}:{call}"}


@on_studio_start
def prune_expired_reviews() -> None:
    reviews.prune_expired()


HOOKS = (("pre_tool_call", approve_publish, False),)
