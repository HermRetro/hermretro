from __future__ import annotations

import json
from pathlib import Path

from ... import game, runs
from ... import player as player_server
from ...hermes import host
from ...build import modes, pipeline, plan_stages
from ..access import Access
from ...system import engines
from ...game import direct_play, freshness, game_card, layout, layout_check, organization, play
from ...hermes.tool_args import tool_error, tool_project

logger = host.logger


# What a game cannot be shown without, for the LAYOUT refusal, by whether it is written in C.
LAYOUT_PARTS = {True: "the game's gbdk.json, its src/ folder", False: "the game's .gbsproj, its project/ folder"}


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
