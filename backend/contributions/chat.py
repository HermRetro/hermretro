"""The contribution tool is deliberately unable to approve its own draft."""

import json
from pathlib import Path

from .. import runs
from ..publish import publish_github
from ..hermes import host
from ..hermes.tool_args import tool_error
from . import monitor, service


def handle(args, **kwargs):
    conversation, session = (str(kwargs.get(k) or "") for k in ("conversation_id", "session_id"))
    if host.is_child(session) or runs.session_of([conversation, session]) is not None:
        return tool_error("Use the game's main Build chat.", "PARENT_ONLY")
    bound = host.bound_game(conversation, session)
    if not bound or not bound.get("projectRoot"):
        return tool_error("Open this downloaded game in Build.", "GAME_CHAT_ONLY")
    root = Path(bound["projectRoot"])
    try:
        action = args.get("action")
        if action == "preview":
            result = service.propose(root, args, (bound.get("session") or {}).get("storedId"))
        elif action == "read":
            result = service.inspect_file(root, args)
        elif action in ("pause", "resume", "setup", "cancel"):
            result = service.change(root, "dismiss" if action == "cancel" else action)
        elif action in ("status", "refresh"):
            if action == "refresh":
                monitor.refresh(root, force=True)
            result = service.view(root, include_files=True, login=args.get("account"))
            result.pop("draft", None)
            result["events"] = result["events"][-5:]
            result["merged"] = [p["number"] for p in result["pulls"] if p["state"] == "merged"]
            result["pulls"] = [p for p in result["pulls"] if p["state"] == "open" or p["number"] == args.get("number")]
        else:
            return tool_error("Choose a contribution action.", "INVALID_ARGUMENTS")
        return json.dumps(result)
    except publish_github.GitHubError as error:
        if error.code in ("GH_MISSING", "GH_SIGNED_OUT"):
            service.change(root, "setup")
            return tool_error(error.message, error.code, "Use the GitHub setup in Build chat, then preview again.")
        return tool_error(error.message, error.code)
    except BlockingIOError:
        return tool_error("A contribution is being updated. Try again.", "GAME_BUSY")
    except Exception as error:
        return tool_error(
            getattr(error, "message", None) or "Could not read this contribution. Check the game and try again.",
            getattr(error, "code", "CONTRIBUTION_ERROR"),
        )
