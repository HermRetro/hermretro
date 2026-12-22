"""Stable studio rules and the current game's instructions. Skills own the detailed procedures."""

import json
from pathlib import Path

from ..build import modes, plan_stages
from ..game import project
from ..system import engines
from ..library import bindings

SYSTEM_PROMPT_SECTION = (
    "Use chromatic_* for Game Boy, one project per chat. Never batch local tools in tool_call. "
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

ENGINE = engines.NAMES
DEVELOPMENT = {
    "gbstudio": "ModRetro. Work in the creator's genuine, editable GB Studio project. Use native events where they fit, or a project-local extension such as a custom C scene.",
    "hermretro": "HermRetro. Use hermretro:c-game-development. Optional chromatic_component_search by mechanic, chromatic_component_add to edit.",
    "gbdk": "From Scratch. This game is written in C as a standalone GBDK project.",
}
GAME_RULES = (
    f"{DEVELOPMENT['gbstudio']} Use hermretro:game-development. "
    "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools. "
    "Import art with chromatic_asset_import. Use chromatic_project_create_blank for a blank game or chromatic_project_create for a sample. "
    "Select the project before editing. Build with chromatic_rom_build. "
    "If the player is unavailable, retain its URL and state. Continue gameplay checks with chromatic_emulator_run "
    "on the intended exact ROM, then chromatic_emulator_step and chromatic_emulator_observe. "
    "Use chromatic_emulator_review for retained evidence. Close only temporary sessions you own."
)
C_GAME_RULES = (
    f"{DEVELOPMENT['gbdk']} Use hermretro:from-scratch. "
    "Write src/ and gbdk.json directly. Build only with chromatic_rom_build {} and playtest only with hermretro. Omit sourcePath."
)


def rules(engine, components=True):
    if engine == engines.HERMRETRO and not components:
        return "HermRetro. Use hermretro:c-game-development. Write original C without the component library. " + C_BUILD
    return KIND_RULES[engine]


C_BUILD = (
    "Try one visible mechanic with temporary art before large assets. Test via chromatic_emulator_run tryInput. "
    "Iterate in small modules. Patch existing code and generate repeated data locally. Optional chromatic_c_check for bank space. "
    "Build only with chromatic_rom_build {}. Omit sourcePath."
)
KIND_RULES = {
    "gbdk": C_GAME_RULES,
    "gbstudio": GAME_RULES,
    "hermretro": DEVELOPMENT["hermretro"] + " " + C_BUILD,
}

CONVERSATION = (
    "Mode: Build It. Answer questions and discuss ideas without editing. Act on clear requests directly. "
    "Choose sensible defaults. Ask only when a missing decision materially changes the game. "
)
PREVIEW = (
    "Show an early playable build via chromatic_present_game with unfinished after testing it. "
    "Update at meaningful safe points. Never interrupt play, saves or recordings. "
    "Continue iterating and verify the latest ROM before final delivery."
)
BUILD_START = CONVERSATION + PREVIEW
BUILD_BOUND = CONVERSATION + "Continue the requested game from chat and existing work. " + PREVIEW
EDIT_GAME = (
    CONVERSATION + "Change only what was requested. Preserve existing cover art and scope unless asked. " + PREVIEW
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
    "Boot the ROM with recording:{} and save chromatic_emulator_checkpoint at each safe spot. A press you missed is not a defect: "
    "go on from where you are or restore the last spot, and never start again from power-on for it. "
    "Hermes drops a call identical to another in the same response, so give a repeated hold a different sampleCount. "
)
GUIDED_BUILD = (
    "Mode: Guided. The user completed the reviews. Keep chromatic_plan_progress current and finish the whole brief, "
    "with the chosen title and the chosen cover set by chromatic_game_info. Play each remaining level to its exit once in a temporary build that starts there. "
    + _ONWARD
    + "After a fix, retry only what it changed. Then restore the real start, build, confirm the levels connect and the ending returns to play, and deliver. "
    "This is enough when the user asked you to test the game to its finish: replay no level that passed or that they approved. "
    "F1 and its continuous final-ROM run are only for a TEST-PLAN.md or a user who asks for one run from start to end. "
    "Report the levels you played in tested and any gap in untested."
)
GUIDED_EDIT = (
    "Mode: Guided. Initial reviews complete. Preserve the approved brief, choices and test plan. "
    "Discuss only decisions affected by the request. Confirm changes to approved choices with the user. "
    "Keep checks current and verify the revision."
)

ON_ITS_OWN = (
    "Nobody will answer during this run, so do not ask questions or wait for approval. "
    "Use hermretro:game-planning references/documents.md. Decide the design, "
    "approve your own brief and build the entire game. Test controls, visuals, mechanics and recovery. "
    "Fix defects, replay planned checks and follow hermretro:game-delivery for the build report. Do not use hardware tools."
)


_GUIDED_STAGES = {
    "style": "Draw three 160x144 PNG mockups of one gameplay screen in distinct styles, within the hardware's tile and palette limits. Change no scenes, code or ROM for them.",
    "art": "Make the art the first level needs in the approved style, and check it in the game. Leave later levels' art, music and effects for their stages.",
    "level": "Finish the first level with its music and effects and play it to its exit once. "
    + _ONWARD
    + "Then present that ROM as unfinished for the user to play. Pass levelName, short yes/no playtest questions, and a capture of each music track and effect.",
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


def meanwhile(stages: dict) -> str | None:
    """What to do while a card waits, and what follows an approval that arrives mid-turn without a new context."""
    if stages["shown"] not in _MEANWHILE or not stages["guided"] or stages.get("retryTool"):
        return None
    following = plan_stages.upcoming(stages)
    return (
        f"The user is reviewing this card. Meanwhile {_MEANWHILE[stages['shown']]}, then end your turn. "
        "Show nothing else until they answer. Their approval may arrive as a message while you work. "
        "Then: " + (stage_guidance(following, guided=True) if following else GUIDED_BUILD)
    )


def stage_guidance(stage: str, *, guided: bool = False) -> str:
    if guided and stage in _GUIDED_STAGES:
        return (
            f"Mode: Guided. Stage: {stage}. {_GUIDED_STAGES[stage]} Follow hermretro:game-planning references/review.md "
            "for this stage only. Show the card with chromatic_plan_review as soon as its work is ready and follow nextStep. "
            "No build report. Only the user approves a stage, on the Build page."
        )
    art = " Use hermretro:pixel-art." if stage in {"art", "style", "cover", "title", "presentation"} else ""
    if stage == "level":
        art += " Present the playable test build as unfinished. Supply levelName and short yes/no playtest questions. Apply feedback, rebuild and offer the level again before continuing."
    return (
        f"Mode: Guided. Stage: {stage}. Follow hermretro:game-planning references/review.md for this stage only.{art} "
        "Call chromatic_plan_review and follow nextStep. Stop for a card with no build report. Only the user approves a stage, on the Build page."
    )


def _stage_or_build(stages):
    current, guided = plan_stages.open_stage(stages), stages["guided"]
    if current:
        return stage_guidance(current, guided=guided)
    return GUIDED_BUILD if guided else PLAN_BUILD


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


def context(kind: str, bound: dict, profile: str, first: bool = False, *, resuming: bool = False) -> str:
    """A normal turn answers the previous hold. A mid-turn restore must preserve it."""
    mode = modes.recorded(bound, profile)
    if not mode:
        return "[hermretro] " + modes.INVALID
    stages = plan_stages.own(bound, profile)
    current = plan_stages.open_stage(stages)
    wait = None
    if resuming and stages and stages["held"] and current:
        wait = meanwhile(stages) or f"Mode: Guided. Stage: {current}. End your turn and wait for the user to respond."
    if kind == "pending":
        engine = engines.recorded(bound)
        if not engine:
            return "[hermretro] Engine and project disagree. Stop authoring and check the project."
        name = bound.get("name")
        called = f' called "{name}"' if name else ""
        intro = f"[hermretro] New game{called}. Engine: {ENGINE[engine]}. "
        if stages:
            if wait:
                return intro + wait + choices(stages)
            if current == "brief":
                return intro + DEVELOPMENT[engine] + " " + PLAN_START
            start = (GUIDED_PROJECT if stages["guided"] else PLAN_PROJECT) + _stage_or_build(stages)
        else:
            start = BUILD_START
        return (
            f"{intro}{KIND_RULES[engine]} "
            f"For a new game request create exactly one new project ({bindings.NEW_PROJECT[engine]}). "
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
        guidance = (wait or _stage_or_build(stages)) + choices(stages, root)
    else:
        pending = bindings.initial_plan(bound) is False and not bindings.first_build_delivered(bound)
        guidance = BUILD_BOUND if pending else EDIT_GAME
    if resuming and stages and stages.get("tasks") and not stages.get("closed") and not current:
        guidance += " Guided tasks: " + json.dumps(stages["tasks"][:12], ensure_ascii=False, separators=(",", ":"))
    return (
        f'[hermretro] Selected game: "{title}" ({root}). Engine: {ENGINE[engine]}. Do not create or open another project. '
        + KIND_RULES[engine]
        + " "
        + guidance
    )
