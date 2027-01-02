"""Register approval requirements and the full schema without loading publish and export code."""

from ...hermes.declare import Tool
from ...game import licence, release
from .. import publish_github

NAME = "chromatic_game_publish"
SKILL = "hermretro:hermretro-game-uploading"
ACTIONS = ("check", "push", "preview", "export")
APPROVAL_ACTIONS = ("push", "export")
FIELDS = {
    "action",
    "repo",
    "changes",
    "bump",
    "license",
    "copyright",
    "mode",
    "review",
    "destination",
    "format",
    "name",
    "account",
}
MAX_CHANGES_CHARS = 300

PUBLISH_TOOL = {
    "name": NAME,
    "description": (
        f"Export a local copy or publish this game on GitHub. Load {SKILL} first. Use preview for offline folder/ZIP export or check for GitHub. "
        "Source includes the current ROM when available. Game only requires a current ROM. "
        "Show the reviewed files, warnings and destination. After confirmation call export or push with just the "
        "review returned by preview or check. Push creates a missing public repository only after approval."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "action": {
                "type": "string",
                "enum": list(ACTIONS),
                "description": "preview then export locally, or check then push to GitHub.",
            },
            "review": {"type": "string", "description": "One-use review from preview or check."},
            "mode": {
                "type": "string",
                "enum": ["source", "game", "web", "pocket"],
                "description": "Default source. Updates keep their mode. Local only: web (index.html) and pocket (HermRetro Engine game.pocket).",
            },
            "format": {"type": "string", "enum": ["folder", "zip"]},
            "destination": {"type": "string"},
            "name": {"type": "string"},
            "account": {"type": "string"},
            "repo": {
                "type": "string",
                "maxLength": 140,
                "description": "Optional owner/name for a new repository. An update uses the recorded one.",
            },
            "changes": {
                "type": "string",
                "maxLength": MAX_CHANGES_CHARS,
                "description": "This version's changelog line (one line, step 4). Pass it in the first check: a review needs it.",
            },
            "bump": {
                "type": "string",
                "enum": list(release.VERSION_PARTS),
                "description": "An update's version: patch (the default: 0.0.1 to 0.0.2), minor or major.",
            },
            "license": {
                "type": "string",
                "enum": list(licence.LICENSES),
                "description": "Only when the user chose another licence than the game's (MIT by default).",
            },
            "copyright": {
                "type": "string",
                "maxLength": publish_github.MAX_NAME_CHARS,
                "description": "Only when the user chose another copyright name than their GitHub name.",
            },
        },
        "required": ["action"],
        "additionalProperties": False,
    },
}


def _load_publish():
    from .publish_tools import publish_handler

    return publish_handler


TOOLS = (
    Tool(
        PUBLISH_TOOL,
        load=_load_publish,
        approval_actions=APPROVAL_ACTIONS,
        step_words=("Preparing to share", "Prepared to share"),
    ),
)
