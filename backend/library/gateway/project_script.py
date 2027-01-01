"""Expose the isolated project helper to game chats."""

import json
from pathlib import Path

from ...hermes import host
from ...hermes.tool_args import tool_error
from .. import access, project_scripts


def handle(args, session_id=None, conversation_id=None, **_kwargs):
    try:
        if host.is_child(session_id):
            raise ValueError("Only the parent game chat can run a helper.")
        ids = [value for value in (conversation_id, session_id) if value]
        registry, profile = host.registry(), host.profile_identity()
        scope = access.resolve(registry, profile, ids)
        output, changed = project_scripts.run(scope, registry, profile, ids, Path(args["script"]), args.get("args", []))
        return json.dumps({"ok": True, "output": output, "changed": changed})
    except project_scripts.ScriptError as error:
        return tool_error(str(error), error.code, error.hint)
    except (OSError, ValueError, TypeError, KeyError) as error:
        return tool_error(str(error), "SCRIPT_REFUSED")
