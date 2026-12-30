"""Stable studio rules and the current game's instructions. Skills own the detailed procedures."""

import json
from pathlib import Path

from ..build import modes, pipeline, plan_stages, authoring as build_authoring
from ..game import project
from ..library import Access, bindings
from ..system import engines
from . import authoring

NO_BATCH = "Never batch local tools in tool_call. "
STEP_BATCH = "Never batch local tools in tool_call, except up to ten chromatic_emulator_step. "
SYSTEM_PROMPT_SECTION = (
    f"Use chromatic_* for Game Boy, one project per chat. {NO_BATCH}"
    "Follow the selected engine. Keep that kind even when blocked. Inspect or clarify if unknown. "
    "Omit destinationPath unless requested. Never edit build/, .hermretro/, LICENSE or game.json. Use chromatic_game_info. "
    "Run Python script files from scratch/ or art/ with chromatic_project_script. No terminal. Never change skills unless asked. "
    "Check the active selection after compaction. "
    "If Hermes explicitly reports chromatic_* unknown or missing before execution, tool_search its exact name. "
    "Retry once only on exact match. Report unresolved failures. Never replay after timeout, denial or uncertain execution. "
    "Answer questions without changing the game. Keep the selected mode. "
    "Finish agreed work. Use hermretro:rom-debugging for gameplay checks.\n"
    "Follow hermretro:game-delivery for delivery.\n"
    "Never publish or operate hardware without a specific request and approval each time. "
    "Only the user presses Install on Chromatic."
)


def rules(engine, components=True):
    return authoring.of(engine, components).rules


CONVERSATION = (
    "Mode: Build It. Answer questions and discuss ideas without editing. Act on clear requests directly. "
    "Choose sensible defaults. Ask only when a missing decision materially changes the game. "
)
BUILD_START = CONVERSATION
BUILD_BOUND = CONVERSATION + "Continue the requested game from chat and existing work. "
EDIT_GAME = CONVERSATION + "Change only what was requested. Preserve existing cover art and scope unless asked. "


def preview(text, engine):
    show = (
        "chromatic_web_preview for GB Studio or chromatic_present_game with unfinished for standalone C"
        if "web_preview" in engines.of(engine).tools
        else "chromatic_present_game with unfinished"
    )
    return (
        f"{text}Show an early playable build via {show} after testing it. "
        "Update at meaningful safe points. Never interrupt play, saves or recordings. "
        "Continue iterating and verify the latest ROM before final delivery."
    )


PLAN_START = (
    "Mode: Guided. Stage: brief. Use hermretro:game-planning and its review guide. "
    "Consult hermretro:game-design for mechanics. Defer authoring until approval. Ask unresolved questions with chromatic_plan_ask "
    "or show the brief with chromatic_plan_review and stop. Create no project until they approve the brief on the Build page."
)
PLAN_PROJECT = "Create the project and write the approved brief, backlog and test plan before authoring. "
PLAN_BUILD = (
    "Mode: Guided. The user completed the reviews. Follow hermretro:game-planning. Keep chromatic_plan_progress current, "
    "finish the whole brief, bind observed checks as you play and replay on the final ROM before delivery."
)
GUIDED_PROJECT = "Create the project. HermRetro keeps docs/game/GAME-BRIEF.md. Write no other planning documents. "
_ONWARD = (
    "Hermes drops a call identical to another in the same response, so give a repeated hold a different sampleCount. "
    "Note every problem on the way and fix them in one rebuild. After a fix, retry only what it changed. "
)
_GUIDED_BUILD = (
    "Mode: Guided. The user completed the reviews. Keep chromatic_plan_progress current and finish the whole brief, "
    "with the chosen title and the chosen cover set by chromatic_game_info. {sound}Play each remaining level to its exit once in a temporary build that starts there. "
    "{onward}Then restore the real start, build, confirm the levels connect and the ending returns to play, and deliver. "
    "This is enough when the user asked you to test the game to its finish: replay no level that passed or that they approved. "
    "F1 and its continuous final-ROM run are only for a TEST-PLAN.md or a user who asks for one run from start to end. "
    "Report the levels you played in tested and any gap in untested."
)
GUIDED_EDIT = (
    "Mode: Guided. Initial reviews complete. Preserve the approved brief, choices and test plan. "
    "Discuss only decisions affected by the request. Confirm changes to approved choices with the user. "
    "Keep checks current and verify the revision."
)

_UNATTENDED = (
    "Nobody will answer during this run, so do not ask questions or wait for approval. "
    "Use hermretro:game-planning references/documents.md. Decide the design, "
    "approve your own brief and build the entire game. {check} "
    "Fix defects, replay planned checks and follow hermretro:game-delivery for the build report. Do not use hardware tools."
)

ON_ITS_OWN = _UNATTENDED.format(check="Test controls, visuals, mechanics and recovery.")


def unattended(engine):
    if engines.of(engine).open_design:
        return _UNATTENDED.format(
            check="Verify the requested behavior and exclusions on the ROM. Use observation, input or both."
        )
    return ON_ITS_OWN


_GUIDED_STAGES = {
    "style": "Draw three 160x144 PNG mockups of one gameplay screen in distinct styles, within the hardware's tile and palette limits. Change no scenes, code or ROM for them.",
    "art": "Make the art the first level needs in the approved style, and check it in the game. Leave later levels' art, music and effects for their stages.",
    "level": "Finish the first level with its music and effects. {sound}Play it to its exit once. {onward}Then present that ROM as unfinished for the user to play. Pass levelName, short yes/no playtest questions, and a capture of each music track and effect.",
    "levels": "Draw one PNG map per remaining level. Build none of them yet.",
    "presentation": "Draw three title screens and three covers. Build only the chosen title.",
}
_MEANWHILE = {
    "style": "set up the first level's controls, movement and rules with placeholder art",
    "art": "build the first level's gameplay, music and effects",
    "level": "draw the remaining level maps, title screens and covers with scripts that write only in art/, docs/ or scratch/, and leave the rest of the project and the ROM as they are",
    "levels": "draw the title screens and covers",
    "presentation": "build the remaining levels",
}


# The review IDs belong to existing Guided sessions. They need not describe
# the structure of the game. A working sample can be a system observed at rest.
_OPEN_STAGES = {
    "style": "Draw three 160x144 PNG studies of the requested experience within hardware limits. Change no game files or ROM for them.",
    "art": "Check the art or procedural rendering the experience needs in the approved style.",
    "level": "Build a representative experience. {sound}{onward}Present the tested ROM as unfinished. Give levelName, short yes/no observations and any audio captures. No exit is required.",
    "levels": "Draw maps only for remaining planned layouts. Otherwise submit options:[] and follow nextStep.",
    "presentation": "Draw three title treatments and three covers. Respect the intended opening, including an immediate start with no title screen.",
}
_OPEN_MEANWHILE = {
    "style": "prepare the agreed behavior independently of the style choice",
    "art": "develop the agreed behavior without changing the work under review",
    "level": "prepare any remaining maps, title treatments and covers only in art/, docs/ or scratch/. Keep the reviewed game and ROM unchanged",
    "levels": "prepare title treatments and covers",
    "presentation": "finish the remaining approved features",
}
_OPEN_BUILD = (
    "Mode: Guided. Reviews complete. Keep chromatic_plan_progress current. Finish the approved experience, "
    "honor the presentation choices and set the selected cover with chromatic_game_info. "
    "Preserve omissions and any immediate start. {sound}{onward}Verify the final ROM from its real start. "
    "Check requested behavior over time or across choices. Report evidence and gaps. Use F1 for a planned or "
    "requested continuous run. No invented exit, ending or restart."
)


def _played(text, engine):
    chosen = authoring.of(engine)
    return text.format(sound=chosen.sound, onward=f"{chosen.playing} {_ONWARD}")


def guided_build(engine: str | None) -> str:
    return _played(_OPEN_BUILD if engines.of(engine).open_design else _GUIDED_BUILD, engine)


def meanwhile(stages: dict, engine: str | None) -> str | None:
    """What to do while a card waits, and what follows an approval that arrives mid-turn without a new context."""
    if stages["shown"] not in _MEANWHILE or not stages["guided"] or stages.get("retryTool"):
        return None
    following = plan_stages.upcoming(stages)
    tasks = _OPEN_MEANWHILE if engines.of(engine).open_design else _MEANWHILE
    return (
        f"The user is reviewing this card. Meanwhile {tasks[stages['shown']]}, then end your turn. "
        "Show nothing else until they answer. Their approval may arrive as a message while you work. "
        "Then: " + (stage_guidance(following, engine, guided=True) if following else guided_build(engine))
    )


def stage_guidance(stage: str, engine: str | None = None, *, guided: bool = False) -> str:
    stages = _OPEN_STAGES if engines.of(engine).open_design else _GUIDED_STAGES
    if guided and stage in stages:
        return (
            f"Mode: Guided. Stage: {stage}. {_played(stages[stage], engine)} Follow hermretro:game-planning references/review.md "
            "for this stage only. Show the card with chromatic_plan_review as soon as its work is ready and follow nextStep. "
            "No build report. Only the user approves a stage, on the Build page."
        )
    art = " Use hermretro:pixel-art." if stage in {"art", "style", "cover", "title", "presentation"} else ""
    if stage == "level":
        if engines.of(engine).open_design:
            art += " Present a working sample as unfinished. Supply levelName and short yes/no observations. Apply feedback and rebuild for review."
        else:
            art += " Present the playable test build as unfinished. Supply levelName and short yes/no playtest questions. Apply feedback, rebuild and offer the level again before continuing."
    return (
        f"Mode: Guided. Stage: {stage}. Follow hermretro:game-planning references/review.md for this stage only.{art} "
        "Call chromatic_plan_review and follow nextStep. Stop for a card with no build report. Only the user approves a stage, on the Build page."
    )


def _waiting(stages, engine):
    return (
        meanwhile(stages, engine)
        or f"Mode: Guided. Stage: {plan_stages.open_stage(stages)}. End your turn and wait for the user to respond."
    )


def _stage_or_build(stages, engine):
    current, guided = plan_stages.open_stage(stages), stages["guided"]
    if current:
        return stage_guidance(current, engine, guided=guided)
    return guided_build(engine) if guided else PLAN_BUILD


def _cue(option):
    return {k: v for k, v in option.items() if k not in ("solo", "inGame")}


def _selection(groups, picks, keys, *, sound=False):
    if not isinstance(picks, dict) or not isinstance(groups, dict):
        return {}
    result = {}
    for key in keys:
        index = picks.get(key)
        options = groups.get(key)
        if sound and index in ("off", "auto"):
            result[key] = "choose and implement for the user" if index == "auto" else "off"
        elif sound and isinstance(index, list) and isinstance(options, list):
            result[key] = [_cue(options[i]) for i in index if type(i) is int and 0 <= i < len(options)]
        elif isinstance(options, list) and type(index) is int and 0 <= index < len(options):
            option = options[index]
            if isinstance(option, dict) and isinstance(option.get("name"), str):
                result[key] = _cue(option) if sound else {"option": index + 1, "name": option["name"]}
    return result


def choices(stages: dict | None, root: str | None = None) -> str:
    """Restore approved decisions, including revisions newer than the project documents."""
    if not stages or stages["closed"]:
        return ""
    approved = []
    delegated = stages.get("delegated", [])
    prefix = (
        " Complete delegated work in order before the next applicable review or delivery, without asking for approval: "
        + ", ".join(delegated)
        + "."
        if delegated
        else ""
    )
    if stages.get("guided"):
        prefix += " Guided order: brief, style, art, level, levels, presentation. Reconcile revised decisions with existing documents and game files."
    for stage in stages["approved"]:
        card = stages["cards"].get(stage)
        card = card if isinstance(card, dict) else {}
        decision = stage
        if stage == "brief" and isinstance(card.get("summary"), str):
            if stages.get("guided"):
                decision += "=" + json.dumps(card, ensure_ascii=False, separators=(",", ":"))
            elif not root or not Path(root, "docs", "game", "GAME-BRIEF.md").is_file():
                decision += "=" + json.dumps(card["summary"][:600], ensure_ascii=False)
        elif stage == "presentation":
            decision += "=" + json.dumps(_selection(card, stages["picked"].get(stage), ("title", "cover")))
        elif stage in ("art", "level"):
            if stages.get("audio") and stage == plan_stages.sound_stage(stages):
                if card.get("audioRom"):
                    prefix += " Retain the approved audio assets and playback code exactly, omit muted cues and remove any preview-only triggers."
                decision += "=" + json.dumps(
                    _selection(card["sounds"], stages["audio"], ("music", "effects"), sound=True)
                )
            rows = card.get("tuning")
            tuning = [
                (row["name"][:30], row["value"][:30])
                for row in (rows if isinstance(rows, list) else [])[:8]
                if isinstance(row, dict) and all(isinstance(row.get(k), str) for k in ("name", "value"))
            ]
            if tuning:
                decision += "=" + json.dumps(tuning, ensure_ascii=False, separators=(",", ":"))
        else:
            options = card.get("options")
            pick = stages["picked"].get(stage)
            if isinstance(options, list) and type(pick) is int and 0 <= pick < len(options):
                option = options[pick]
                if isinstance(option, dict) and isinstance(option.get("name"), str):
                    decision += f"={json.dumps(option['name'][:40], ensure_ascii=False)} (option {pick + 1})"
        approved.append(decision)
    return prefix + (" Approved: " + ", ".join(approved) + "." if approved else "")


def _after_engine_label(engine: str, text: str) -> str:
    """Keep the established prompts intact. The runtime guide needs its name only in standalone rules."""
    chosen = engines.of(engine)
    return text.removeprefix(chosen.name + ". ") if chosen.runtime_version else text


def restored(kind: str, bound: dict, profile: str) -> str:
    """Restore the same choices when the host compacts a turn mid-build."""
    space = bindings.standalone_workspace(bound) if kind == "pending" else None
    text = context(kind, bound, profile, resuming=True, workspace=space)
    access = Access(engines.recorded(bound), mode=modes.recorded(bound, profile))
    root = bound.get("projectRoot") if kind == "game" else None
    if root and not access.native_chat and not engines.of(access.engine).authoring_helpers:
        checks = pipeline.check_summary(Path(root))
        if checks:
            text += " Test plan on disk: " + json.dumps(checks, separators=(",", ":"))
    return text


def standalone(workspace: Path) -> str:
    """Before creation, this chat accepts a ROM for inspection or a single-file game for compilation."""
    return (
        "For a ROM attached in New Game, use chromatic_rom_inspect with the supplied attached/ path. "
        "Inspect it without creating a project or running it. "
        f"For a standalone C request, write {workspace}/main.c in this chat's workspace. "
        'Use chromatic_rom_build {"sourcePath":"main.c"} without creating a project first. '
        "The default is dmg. Use colorMode gbc or gbc-only for color. "
        "After the first build, use the selected game's chromatic_rom_build {}."
    )


def context(
    kind: str, bound: dict, profile: str, first: bool = False, *, resuming: bool = False, workspace: Path | None = None
) -> str:
    """A normal turn answers the previous hold. A mid-turn restore must preserve it."""
    mode = modes.recorded(bound, profile)
    if not mode:
        return "[hermretro] " + modes.INVALID
    stages = plan_stages.own(bound, profile)
    current = plan_stages.open_stage(stages)
    held = resuming and stages and stages["held"] and current
    if kind == "pending":
        engine = engines.recorded(bound)
        if not engine:
            return "[hermretro] Engine and project disagree. Stop authoring and check the project."
        name = bound.get("name")
        called = f' called "{name}"' if name else ""
        intro = f"[hermretro] New game{called}. Engine: {engines.of(engine).name}. "
        if stages:
            if held:
                return intro + _waiting(stages, engine) + choices(stages)
            if current == "brief":
                return intro + _after_engine_label(engine, authoring.of(engine).development) + " " + PLAN_START
            start = (GUIDED_PROJECT if stages["guided"] else PLAN_PROJECT) + _stage_or_build(stages, engine)
        else:
            start = preview(BUILD_START, engine)
            if workspace and engines.of(engine).native_chat:
                return f"{intro}{rules(engine)} {start} {standalone(workspace)}"
        return (
            f"{intro}{_after_engine_label(engine, rules(engine))} "
            f"For a new game request create exactly one new project ({engines.of(engine).new_project}). "
            + start
            + choices(stages)
        )
    root = bound.get("projectRoot")
    title = bound.get("title") or Path(root or "").name
    kind_on_disk = (project.game_kind(Path(root)) if root else None) or bound.get("kind", "gbstudio")
    engine = engines.recorded({**bound, "kind": kind_on_disk})
    if engine is None:
        return "[hermretro] Engine and project disagree. Stop authoring and check the project."
    if stages and not current and (stages["closed"] or plan_stages.delivered(bound, stages)):
        guidance = GUIDED_EDIT
    elif stages:
        guidance = (_waiting if held else _stage_or_build)(stages, engine) + choices(stages, root)
    else:
        pending = bindings.initial_plan(bound) is False and not bindings.first_build_delivered(bound)
        guidance = preview(BUILD_BOUND if pending else EDIT_GAME, engine)
    if engines.of(engine).authoring_helpers and root and not current:
        guidance = " ".join(filter(None, (guidance, build_authoring.progress(Path(root), bound.get("lastBuild")))))
    if engines.of(engine).game_plugins and root and not current:
        access = Access(engine, Path(root))
        files = [
            name for name in ("play-routes.json", "README.md", "src/main.c") if access.readable(str(Path(root) / name))
        ]
        if files:
            guidance += (
                " Existing files include " + ", ".join(files) + ". Read the current file in full before replacing it. "
                "For smaller edits anchor each patch on unique lines."
            )
    if resuming and stages and stages.get("tasks") and not stages.get("closed") and not current:
        guidance += " Guided tasks: " + json.dumps(stages["tasks"][:12], ensure_ascii=False, separators=(",", ":"))
    return (
        f'[hermretro] Selected game: "{title}" ({root}). Engine: {engines.of(engine).name}. Do not create or open another project. '
        + _after_engine_label(engine, rules(engine))
        + " "
        + guidance
    )
