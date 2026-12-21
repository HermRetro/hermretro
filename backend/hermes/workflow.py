"""Stable studio rules and the current game's instructions. Skills own the detailed procedures."""

import json
import stat
from pathlib import Path

from ..build import plan_stages
from ..game import project
from ..system import engines
from ..library import bindings

SYSTEM_PROMPT_SECTION = (
    "Use chromatic_* for Game Boy, one project per chat. Never batch local tools in tool_call. "
    "Follow the selected engine. Keep that kind even when blocked. Inspect or clarify if unknown. "
    "Omit destinationPath unless requested. Never edit build/, .hermretro/, LICENSE or game.json. Use chromatic_game_info. "
    "Run Python script files from scratch/ or art/ with chromatic_project_script. No terminal. Never change skills unless asked. "
    "Reuse context and schemas. Load only essentials after compaction. "
    "If Hermes explicitly reports chromatic_* unknown or missing before execution, tool_search its exact name. "
    "Retry once only on exact match. Report unresolved failures. Never replay after timeout, denial or uncertain execution. "
    "Answer questions without changing the game. Respect review stops and approvals. "
    "Only an explicitly unattended run may self-approve designs. Finish agreed work, playtest the latest ROM "
    "(hermretro:rom-debugging) and deliver (hermretro:game-delivery). "
    "Never publish or operate hardware without a specific request and approval each time. "
    "Only the user presses Install on Chromatic."
)

ENGINE = engines.NAMES
DEVELOPMENT = {
    "gbstudio": (
        "ModRetro. Build a playable interaction early. Prefer native events, then a project-local extension "
        "or custom C scene for precise control. Never simplify gameplay to fit built-in scenes."
    ),
    "hermretro": "HermRetro. Use hermretro:c-game-development. Optional chromatic_component_search by mechanic, chromatic_component_add to edit.",
    "gbdk": "From Scratch. This game is written in C as a standalone GBDK project.",
}
GAME_RULES = (
    f"{DEVELOPMENT['gbstudio']} Use hermretro:game-development. "
    "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools. "
    "Import assets with chromatic_asset_import. Build and playtest only with hermretro. "
    "For a temporary spawn use chromatic_emulator_run testStart. Verify the real opening before delivery."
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

BUILD_THE_LIST = (
    "After approval create the project first. Save the list at <projectRoot>/docs/game/FIRST-BUILD.md "
    "using the returned absolute root. Build everything agreed and check every item."
)
BUILD_START = (
    "Mode: Build It. Discuss the idea in chat. Propose a short list of gameplay, controls, scope, art and "
    "exclusions. Choose sensible defaults and stop for approval. " + BUILD_THE_LIST
)
BUILD_CONTINUE = (
    "Mode: Build It. Discuss and revise the list in chat. Create nothing until the user approves it. " + BUILD_THE_LIST
)
BUILD_BOUND = (
    "Mode: Build It. Finish the approved scope in <projectRoot>/docs/game/FIRST-BUILD.md. If missing, recover the approved "
    "list from chat or ask for approval, then save it."
)
EDIT_GAME = (
    "Mode: Build It. Discuss ideas freely. Change only what was requested. "
    "Preserve existing cover art and the original scope unless asked."
)

PLAN_START = (
    "Mode: Guided. Stage: brief. Use hermretro:game-planning and its review guide. "
    "Consult hermretro:game-design for mechanics. Defer authoring until approval. Ask unresolved questions with chromatic_plan_ask "
    "or show the brief with chromatic_plan_review and stop. Create no project until they approve the brief on the Build page."
)
PLAN_PROJECT = "Create the project and write the approved brief, backlog and test plan before authoring. "
PLAN_BUILD = (
    "Mode: Guided. The user completed the reviews. Follow hermretro:game-planning. Keep chromatic_plan_progress current, "
    "finish the whole brief and check the test plan before delivery."
)
PLAN_BOUND = (
    "Mode: Guided. Check docs/game/GAME-BRIEF.md. If missing or unapproved, follow hermretro:game-planning "
    "and record the user's explicit approval before authoring. Finish the whole brief and check the test plan."
)

ON_ITS_OWN = (
    "Nobody will answer during this run, so do not ask questions or wait for approval. "
    "Use the unattended workflow in hermretro:game-planning. Decide the design, "
    "approve your own brief and build the entire game. Test controls, visuals, mechanics and recovery. "
    "Fix defects, replay planned checks and follow hermretro:game-delivery for the build report. Do not use hardware tools."
)


def stage_guidance(stage: str, *, guided: bool = False) -> str:
    art = " Use hermretro:pixel-art." if stage in {"art", "style", "cover", "title", "presentation"} else ""
    if stage == "art" and guided:
        art += " Implement all tracks and effects now. Build the ROM and provide solo captures plus inGame captures for effects by scene. Preserve unchanged cues when revising."
    if stage == "level":
        art += " Present the playable test build as unfinished. Supply levelName and short yes/no playtest questions. Apply feedback, rebuild and offer the level again before continuing."
    return (
        f"Mode: Guided. Stage: {stage}. Follow hermretro:game-planning references/review.md for this stage only.{art} "
        "Call chromatic_plan_review and follow nextStep. Stop for a card with no build report. Only the user approves a stage, on the Build page."
    )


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
        elif stage == "art" and stages.get("audio"):
            if card.get("audioRom"):
                prefix += " Retain the approved audio assets and playback code exactly, omit muted cues and remove any preview-only triggers."
            decision += "=" + json.dumps(
                _selection(card.get("sounds"), stages["audio"], ("music", "effects"), sound=True)
            )
        elif stage == "level" and isinstance(card.get("tuning"), list):
            tuning = [
                (row["name"][:30], row["value"][:30])
                for row in card["tuning"][:8]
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
    stages = plan_stages.own(bound, profile)
    current = plan_stages.open_stage(stages)
    wait = None
    if resuming and stages and stages["held"] and current:
        wait = f"Mode: Guided. Stage: {current}. End your turn and wait for the user to respond."
    if kind == "pending":
        engine = bindings.new_game_kind(bound)
        name = bound.get("name")
        called = f' called "{name}"' if name else ""
        intro = f"[hermretro] New game{called}. Engine: {ENGINE[engine]}. "
        if bound.get("plan") and stages:
            if wait:
                return intro + wait + choices(stages)
            if current == "brief":
                return intro + DEVELOPMENT[engine] + " " + PLAN_START
            start = PLAN_PROJECT + (stage_guidance(current, guided=stages["guided"]) if current else PLAN_BUILD)
        else:
            start = BUILD_START if first else BUILD_CONTINUE
        return (
            f"{intro}{KIND_RULES[engine]} "
            f"When approved, create exactly one new project ({bindings.NEW_PROJECT[engine]}). "
            + start
            + choices(stages)
        )
    root = bound.get("projectRoot")
    title = bound.get("title") or Path(root or "").name
    kind_on_disk = (project.game_kind(Path(root)) if root else None) or bound.get("kind", "gbstudio")
    engine = engines.recorded({**bound, "kind": kind_on_disk})
    if engine is None:
        return "[hermretro] Engine and project disagree. Stop authoring and check the project."
    if current:
        guidance = (wait or stage_guidance(current, guided=stages["guided"])) + choices(stages, root)
    elif stages and stages["finishedAt"] and not stages["closed"] and not plan_stages.delivered(bound, stages):
        guidance = PLAN_BUILD + choices(stages, root)
    else:
        guidance = _game_guidance(bound, root, first)
    if resuming and stages and stages.get("tasks") and not stages.get("closed") and not current:
        guidance += " Guided tasks: " + json.dumps(stages["tasks"][:12], ensure_ascii=False, separators=(",", ":"))
    return (
        f'[hermretro] Selected game: "{title}" ({root}). Engine: {ENGINE[engine]}. Do not create or open another project. '
        + KIND_RULES[engine]
        + " "
        + guidance
    )


def _game_guidance(game: dict, root: str | None, first: bool) -> str:
    plan = bindings.initial_plan(game)
    if plan is False:
        return EDIT_GAME if bindings.first_build_delivered(game) else BUILD_BOUND
    presented = game.get("presented")
    if isinstance(presented, dict) and isinstance(presented.get("t"), (int, float)):
        return EDIT_GAME

    session = game.get("session")
    session = session if isinstance(session, dict) else {}
    if plan is True:
        return PLAN_BOUND
    if session.get("edit") is True or first or not root:
        return EDIT_GAME

    # A legacy New Game bound the chat before writing its plans or making its first build.
    # Earlier plans or activity belong to an existing game, even if later turns updated its notes.
    bound_at = session.get("createdAt")
    activity = (game.get(key) for key in ("lastBuild", "lastWebExport"))
    if isinstance(bound_at, (int, float)) and not any(
        isinstance(record, dict) and isinstance(record.get("t"), (int, float)) and record["t"] < bound_at
        for record in activity
    ):
        docs = Path(root, "docs", "game")
        for name, guidance in (("GAME-BRIEF.md", PLAN_BOUND), ("FIRST-BUILD.md", BUILD_BOUND)):
            try:
                info = (docs / name).stat(follow_symlinks=False)
            except OSError:
                continue
            if stat.S_ISREG(info.st_mode) and info.st_mtime >= bound_at:
                return guidance
    return EDIT_GAME
