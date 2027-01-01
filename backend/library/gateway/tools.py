from __future__ import annotations

import json
import stat
from pathlib import Path

from ... import game
from ... import runs
from ... import player as player_server
from ...hermes import host
from ...hermes.declare import Tool
from ...build import modes, pipeline, plan_stages
from .. import games as library
from ..access import Access
from ...system import engines
from . import component_tools, project_script
from ...game import freshness, game_card, layout, layout_check, licence, organization, play
from ...game import direct_play
from ...hermes.tool_args import tool_error, tool_project

logger = host.logger  # one logger for the Hermes side of the backend

# Shared helpers (the data folder, the profile, the library, the broker client) stay in backend.hermes.host and are
# looked up there at call time, so one patch of host.<name> reaches every module.


# What a game cannot be shown without, for the LAYOUT refusal, by whether it is written in C.
LAYOUT_PARTS = {True: "the game's gbdk.json, its src/ folder", False: "the game's .gbsproj, its project/ folder"}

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


def present_game_handler(args: dict, **kwargs) -> str:
    """``chromatic_present_game``: record the presentation; the desktop opens the emulator tab when it
    sees this tool complete. Reads files and the library only: no engine call, no device."""
    try:
        args = args if isinstance(args, dict) else {}
        conversation_id = str(kwargs.get("conversation_id") or "")
        session_id = str(kwargs.get("session_id") or "")
        if host.is_child(session_id):
            return tool_error("Only the main conversation can show the game to the user.", "PARENT_ONLY")
        note = args.get("note")
        if note is not None and not isinstance(note, str):
            return tool_error("note must be a string.", "INVALID_ARGUMENTS")
        root, error = tool_project("chromatic_present_game", args, kwargs)
        if error or root is None:  # narrows root to str for pyright: tool_project gives one or the other
            return error or tool_error("chromatic_present_game: no project folder.", "NO_PROJECT")
        unfinished, why = pipeline.override(args.get(pipeline.OVERRIDE))
        if why:
            return tool_error(why, "INVALID_ARGUMENTS")
        registry = host.registry()
        entry = registry.entry_for(root) or {}
        profile = host.profile_identity()
        mode = modes.recorded(entry, profile)
        if not mode:
            return tool_error(modes.INVALID, "INVALID_MODE")
        stages = plan_stages.own(entry, profile)
        if reason := plan_stages.refusal(stages, "chromatic_present_game"):
            return tool_error(reason, "REVIEW_REQUIRED")
        if plan_stages.open_stage(stages) and not unfinished:
            return tool_error("Use unfinished for a playable review.", "REVIEW_REQUIRED")
        if not unfinished and (reason := plan_stages.delivery_refusal(stages)):
            return tool_error(reason, "REVIEW_REQUIRED")
        sources = freshness.source_digest(Path(root))  # one walk of the sources for the whole call
        direct = direct_play.playable(Path(root), entry.get("lastBuild"))
        fresh, stale, next_step = (
            (True, None, None)
            if direct is not None
            else play.playable_freshness(Path(root), entry.get("lastBuild"), entry.get("lastWebExport"), sources)
        )
        # Asked for as it is, an intact copy of an earlier build is shown, marked as not the sources as they stand.
        if not fresh and not (unfinished and play.playable_intact(Path(root))):
            return tool_error(stale or "The playable copy is not this build.", "BUILD_FIRST", next_step)
        benchmark = runs.session_of([conversation_id, session_id]) is not None
        held = pipeline.gate(
            "chromatic_present_game", Path(root), entry.get("lastBuild"), sources=sources, benchmark=benchmark
        )
        # Older Build It games may still have a plan. Native chat has no plan tools.
        if (
            held
            and held["code"] == "PLAYTEST_FIRST"
            and not benchmark
            and Access(engines.recorded(entry), mode=mode).native_chat
        ):
            held = None
        if held and not unfinished:
            return json.dumps(held)
        shown_unfinished = None
        # Freshness and automatic checks cannot establish every requested gameplay goal.
        if unfinished:
            shown_unfinished = {
                "request": unfinished,
                "notVerified": held["reasons"] if held else [],
                **({"notCurrent": stale} if not fresh else {}),
            }
        try:
            layout.ensure(Path(root))
        except OSError:
            pass
        checked = layout_check.check(Path(root))
        problems = checked["problems"]
        if problems:
            return tool_error(
                "The game folder is not in the game layout: " + " ".join(item["message"] for item in problems),
                "LAYOUT",
                f"Restore what is missing ({LAYOUT_PARTS[game.project.written_in_c(Path(root))]} and a readable game.json), then "
                "call chromatic_present_game again. Never edit the id in game.json or anything in .hermretro/.",
            )
        card = game_card.status(Path(root), strict=True)
        if benchmark and not card["complete"]:
            return json.dumps(
                {
                    "ok": False,
                    "code": "GAME_INFO_INCOMPLETE",
                    "error": "The game card is not finished, so the game is not shown yet. Missing: "
                    + ", ".join(card["missing"])
                    + ".",
                    "missing": card["missing"],
                    "problems": card["problems"],
                    "nextStep": "Complete all missing fields with chromatic_game_info, including any missing "
                    "cover for this benchmark, then call chromatic_present_game again.",
                }
            )
        chat = None
        if conversation_id:
            chat = {
                "conversationId": conversation_id,
                "sessionId": session_id or conversation_id,
                "profile": host.profile_identity(),
            }
        # How the game's art/ is organized: fix these as the game goes on (hermretro:pixel-art).
        organization_warnings = [item for item in checked["warnings"] if item["code"] in organization.CODES]
        if benchmark:
            # A benchmark run's game passed the same checks, and stays with its run: no library, shelf or player.
            return json.dumps({"ok": True, "recorded": True, "note": "The game is kept with this run."})
        presented = registry.present(root, chat=chat, note=note, unfinished=shown_unfinished, preview=bool(unfinished))
        if presented is None:
            return tool_error(f"{root} is not an existing project folder.", "PROJECT_NOT_FOUND")
        # Missing publishing metadata is advisory for a playable local game.
        advice = {}
        if not card["complete"]:
            advice = {
                "missing": card["missing"],
                "problems": card["problems"],
                "nextStep": "Already presented. Use chromatic_game_info for missing details. Keep existing art.",
            }
        record = presented["presentation"]
        url = player_server.get_server(host.game_root).play_url(record["gameId"], Path(root), direct=direct)
        return json.dumps(
            {
                "ok": True,
                "studio": {
                    "gameId": record["gameId"],
                    "playerUrl": url,
                    "title": record["title"],
                    "note": record["note"],
                    "presentedAt": record["t"],
                    **({"preview": True} if unfinished else {}),
                    # Presented by the game's own Build conversation: the Build page plays it, nothing opens beside.
                    "buildConversation": (host.bound_game(conversation_id, session_id) or {}).get("id")
                    == record["gameId"],
                },
                "message": "Shown to the user beside the chat"
                + (", marked unfinished (the Build card says what is not verified)." if shown_unfinished else "."),
                **({"unfinished": shown_unfinished} if shown_unfinished else {}),
                **advice,
                **(
                    {
                        "nextStep": "Ask now via chromatic_plan_ask, or chromatic_plan_review stage level. Wait for the player."
                    }
                    if unfinished
                    and fresh
                    and stages
                    and stages.get("live")
                    and not stages.get("finish")
                    and "level" not in stages["delegated"]
                    else {}
                ),
                **({"organization": organization_warnings} if organization_warnings else {}),
            }
        )
    except Exception as error:  # a handler must never raise
        logger.exception("chromatic_present_game failed")
        return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")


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
    Tool(project_script.SCHEMA, project_script.handle),
    Tool(PRESENT_TOOL, present_game_handler, step_words=("Handing you the game", "Handed you the game")),
    Tool(GAME_INFO_TOOL, game_info_handler, step_words=("Writing the game card", "Wrote the game card")),
)
