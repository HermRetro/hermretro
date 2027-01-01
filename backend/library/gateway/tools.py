from __future__ import annotations

import json
import stat
from pathlib import Path

from ... import game
from ...hermes import host
from ...system import engines
from ...hermes.declare import Tool
from ...build import pipeline
from .. import games as library
from . import component_tools
from ...game import game_card, layout, licence
from ...hermes.tool_args import tool_error, tool_project

logger = host.logger  # one logger for the Hermes side of the backend

# Shared helpers (the data folder, the profile, the library, the broker client) stay in backend.hermes.host and are
# looked up there at call time, so one patch of host.<name> reaches every module.


SCRIPT_NAME = "chromatic_project_script"
SCRIPT_TOOL = {
    "name": SCRIPT_NAME,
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


def _load_script():
    from .project_script import handle

    return handle


PRESENT_TOOL = {
    "name": "chromatic_present_game",
    "description": (
        "Show the playable build to the user beside the chat. Call after testing completed changes. Builds "
        "never open automatically. Present locally even with missing fields or art. Benchmarks require a "
        "complete card including cover art. Requires a fresh "
        "chromatic_rom_build and all bound checks and planned F1 passed on this build. Run "
        "chromatic_playtest after rebuilds with a test plan. On delivery submit chromatic_build_report "
        "once after presenting, or first for replay error evidence or a passing finishRun for unbound F1. "
        "Use unfinished for unverified requested progression or "
        "early previews. Never reload with drive_preview. Only if the player is missing for the user, open "
        "the returned studio.playerUrl with desktop_preview (action open) or share that URL when desktop "
        "tools are unavailable."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "note": {
                "type": "string",
                "maxLength": library.MAX_NOTE_CHARS,
                "description": "Optional short line shown to the user above the player, e.g. what to try.",
            },
            pipeline.OVERRIDE: {
                "type": "string",
                "minLength": 1,
                "maxLength": pipeline.MAX_OVERRIDE,
                "description": "Only for an early playable preview. "
                "Give the reason in a few words. The game is shown as it is (the last intact "
                "playable copy when this build has none), marked unfinished for the user with what is not verified.",
            },
            "project": {
                "type": "string",
                "maxLength": 4096,
                "description": "Optional absolute project folder. Default: this chat's current project.",
            },
        },
        "additionalProperties": False,
    },
}


def _load_present():
    from .present import present_game_handler

    return present_game_handler


COVER_RULES = (
    f"The cover is pixel art, drawn in the game's own palette or painted and reduced (hermretro:pixel-art says how), "
    f"never an unchanged copy of an image under assets/: exactly {game_card.COVER_WIDTH}x"
    f"{game_card.COVER_HEIGHT}, every pixel opaque, {game_card.MIN_COVER_COLOURS} to {game_card.MAX_COVER_COLOURS} "
    f"colours, a plain 8-bit or palette PNG (not interlaced) of at most {game_card.MAX_COVER_BYTES // 1024} KB."
)

GAME_INFO_TOOL = {
    "name": "chromatic_game_info",
    "description": (
        "Read or update the game card, cover, genres and controls. "
        "Call it with no fields to see what is missing. Required to publish: title, tagline, description, 1 to "
        f"{game_card.MAX_GENRES} genres and a cover; no placeholder words (TODO, TBD, lorem ipsum, coming soon). "
        "The cover's rules are on the cover field; pass the path of its PNG and it is copied into the project. A call with any invalid field changes nothing "
        "and lists the problems. Never touches game sources or a device."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "title": {
                "type": "string",
                "minLength": game_card.LIMITS["title"][0],
                "maxLength": game_card.LIMITS["title"][1],
                "description": "The game's name as players see it.",
            },
            "tagline": {
                "type": "string",
                "minLength": game_card.LIMITS["tagline"][0],
                "maxLength": game_card.LIMITS["tagline"][1],
                "description": f"{game_card.LIMITS['tagline'][0]} to {game_card.LIMITS['tagline'][1]} characters: one "
                "line that sells the game, e.g. 'Walk a tabby through a sunny meadow.'",
            },
            "description": {
                "type": "string",
                "minLength": game_card.LIMITS["description"][0],
                "maxLength": game_card.LIMITS["description"][1],
                "description": f"{game_card.LIMITS['description'][0]} to "
                f"{game_card.LIMITS['description'][1]} characters: what the game is "
                "and what you do in it.",
            },
            "about": {
                "type": "string",
                "maxLength": game_card.LIMITS["about"][1],
                "description": "Optional longer notes: story, how to play, tips.",
            },
            "genres": {
                "type": "array",
                "maxItems": game_card.MAX_GENRES,
                "items": {"type": "string", "enum": list(game_card.GENRES)},
                "description": f"1 to {game_card.MAX_GENRES} genres, the game's categories (at least one to publish), "
                "the best fit first. Choose them yourself, and change them when the game becomes a different kind of "
                "game; when the card's genresByUser is true, the user chose them: leave genres out unless the user "
                "asks for others.",
            },
            "genresFromUser": {
                "type": "boolean",
                "description": "With genres: true when the user named these genres. The card then keeps them as the "
                "user's choice (genresByUser).",
            },
            "tags": {
                "type": "array",
                "maxItems": game_card.MAX_TAGS,
                "items": {"type": "string", "maxLength": game_card.MAX_TAG_CHARS},
                "description": "Optional short free-form tags, e.g. 'cozy', 'animals'.",
            },
            "controls": {
                "type": "object",
                "maxProperties": game_card.MAX_CONTROLS,
                "additionalProperties": {"type": "string", "maxLength": game_card.MAX_CONTROL_CHARS},
                "description": "After testing, give each used button (D-pad or Up, Down, Left, Right, A, B, Start, Select) its short action. Replace the full map when controls change, e.g. {\"D-pad\": \"walk\", \"A\": \"pounce\"}.",
            },
            "license": {
                "type": "string",
                "enum": list(licence.LICENSES),
                "description": "The game's licence; hermretro writes LICENSE from it. A game made here starts with "
                f"{licence.DEFAULT}; set another only when the user asks for it. Publishing needs one.",
            },
            "cover": {
                "type": "string",
                "maxLength": 4096,
                "description": "Path of the cover PNG you made (absolute, or relative to the project). " + COVER_RULES,
            },
            "project": {
                "type": "string",
                "maxLength": 4096,
                "description": "Optional absolute project folder. Default: this chat's current project.",
            },
        },
        "additionalProperties": False,
    },
}

_CARD_FIELDS = ("title", "tagline", "description", "about", "genres", "tags", "controls", "license")


def _readme_status(root: Path) -> str:
    """Only report absence when safe to create a file. Never follow or open a README here."""
    try:
        info = (root / "README.md").lstat()
    except FileNotFoundError:
        return "missing"
    except OSError:
        return "unavailable"
    return "present" if stat.S_ISREG(info.st_mode) and info.st_nlink == 1 else "unavailable"


def game_info_handler(args: dict, **kwargs) -> str:
    """``chromatic_game_info``: check and store the game card. Files only: no engine call, no device."""
    try:
        args = args if isinstance(args, dict) else {}
        if host.is_child(str(kwargs.get("session_id") or "")):
            return tool_error("Only the main conversation can change the game card.", "PARENT_ONLY")
        root, error = tool_project("chromatic_game_info", args, kwargs)
        if error or root is None:  # narrows root to str for pyright: tool_project gives one or the other
            return error or tool_error("chromatic_game_info: no project folder.", "NO_PROJECT")
        path = Path(root)
        from_user = args.get("genresFromUser")
        if from_user is not None and (not isinstance(from_user, bool) or "genres" not in args):
            return tool_error("genresFromUser is true or false, beside genres.", "INVALID_ARGUMENTS")
        title = game.project.project_title(path)
        game_card.scaffold(path, title)
        fields = {key: args[key] for key in _CARD_FIELDS if key in args}
        cover = args.get("cover")
        if cover is not None and (not isinstance(cover, str) or not cover.strip()):
            return tool_error("cover must be the path of a PNG.", "INVALID_ARGUMENTS")
        entry = host.registry().entry_for(root) or {}
        if fields or cover:
            build = entry.get("lastBuild") if isinstance(entry.get("lastBuild"), dict) else {}
            result = game_card.update(
                path,
                fields,
                cover_source=cover,
                build_sha=build.get("sha256"),
                default_title=title,
                genres_from_user=from_user,
            )
            if not result["ok"]:
                return json.dumps(
                    {
                        "ok": False,
                        "code": result.get("code", "INVALID_GAME_INFO"),
                        "problems": result["problems"],
                        "error": "Nothing was changed. " + " ".join(result["problems"]),
                        "nextStep": "Fix every listed problem and call chromatic_game_info again with all the fields "
                        "you meant to set: it stores all of them or none.",
                    }
                )
            state = result["status"]
            try:
                layout.ensure(path)  # the LICENSE follows the card's licence
            except OSError:
                pass
        else:
            state = game_card.status(path, strict=True)
        card = game_card.public(path) or {}
        card.pop("missing", None)
        return json.dumps(
            {
                "ok": True,
                "card": card,
                "file": str(game_card.card_path(path)),
                **({"readme": _readme_status(path)} if engines.of(engines.recorded(entry)).game_plugins else {}),
                "complete": state["complete"],
                "missing": state["missing"],
                "problems": state["problems"],
                "nextStep": "The game card is complete; you can present the game with chromatic_present_game."
                if state["complete"]
                else game_card.next_step(state["missing"]),
            }
        )
    except Exception as error:  # a handler must never raise
        logger.exception("chromatic_game_info failed")
        return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")


TOOLS = (
    *component_tools.TOOLS,
    Tool(
        {
            "name": "chromatic_engine_call",
            "description": "Call one operation on this game's engine.",
            "parameters": {
                "type": "object",
                "properties": {"operation": {"type": "string"}, "inputs": {"type": "object"}},
                "required": ["operation"],
                "additionalProperties": False,
            },
        },
        make=lambda ctx: host.make_tool_handler(ctx, {"name": "engine_call"}),
        step_words=("Running engine operation", "Ran engine operation"),
    ),
    Tool(SCRIPT_TOOL, load=_load_script),
    Tool(PRESENT_TOOL, load=_load_present, step_words=("Handing you the game", "Handed you the game")),
    Tool(GAME_INFO_TOOL, game_info_handler, step_words=("Writing the game card", "Wrote the game card")),
)
