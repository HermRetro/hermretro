"""Expose the isolated project helper to game chats."""

import json
from pathlib import Path

from ...hermes import host
from ...hermes.tool_args import tool_error
from .. import access, project_scripts

SCHEMA = {
    "name": project_scripts.NAME,
    "description": (
        "Run an offline Python helper from scratch/ or art/ in this game's copy. "
        "Use project-relative paths. New and changed source and artwork files return to the game. "
        "Deletions, managed files and changes from failed scripts are discarded."
    ),
    "parameters": {
        "type": "object",
        "additionalProperties": False,
        "required": ["script"],
        "properties": {
            "script": {"type": "string", "description": "Project-relative .py file under scratch/ or art/."},
            "args": {"type": "array", "items": {"type": "string"}, "maxItems": 32},
        },
    },
}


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
