"""Stable studio rules and the current game's instructions. Skills own the detailed procedures."""

import json
from pathlib import Path

from ..build import modes, pipeline, plan_stages, authoring as build_authoring
from ..game import project
from ..library import Access, bindings
from ..system import engines
from . import authoring, guided_tools

NO_BATCH = "Never batch local tools in tool_call. "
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
    choice = engines.of(engine)
    show = "chromatic_present_game with unfinished"
    if "web_preview" in choice.tools:
        show = "chromatic_web_preview"
        if choice.standalone:
            show += " for GB Studio or chromatic_present_game with unfinished for standalone C"
    return (
        f"{text}Show an early playable build via {show} after testing it. "
        "Update at meaningful safe points. Never interrupt play, saves or recordings. "
        "Continue iterating and verify the latest ROM before final delivery."
    )


PLAN_START = (
    "Mode: Guided. Ask core choices via chromatic_plan_ask with tiny original drafts. "
    "For larger previews show the brief with chromatic_plan_review first. Create no project until they approve the brief. "
    "See hermretro:game-design and hermretro:game-planning as needed."
)
PLAN_BRIEF = "Mode: Guided. Keep picks. Show scope via chromatic_plan_review. Reserve open topics. Wait for approval."
PLAN_PROJECT = "Create the project and write the approved brief, backlog and test plan before authoring. "
PLAN_BUILD = (
    "Mode: Guided. The user completed the reviews. Follow hermretro:game-planning. Keep chromatic_plan_progress current, "
    "finish the whole brief, bind observed checks as you play and replay on the final ROM before delivery."
)
GUIDED_PROJECT = "Create the project. HermRetro keeps docs/game/GAME-BRIEF.md. Write no other planning documents. "
GUIDED_EDIT = (
    "Mode: Guided. Change only what was requested. Apply clear requests, fixes and picks without reconfirming. "
    "For major open design choices use chromatic_plan_ask or chromatic_plan_review as examples become ready. Verify ROM."
)
_GUIDE = (
    "Mode: Guided. Work in any order. Ask major choices via chromatic_plan_ask or chromatic_plan_review "
    "as real alternatives become ready, before expanding. "
    "Only the user approves. Handle details. Verify ROM."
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


def guided_build(engine: str | None) -> str:
    chosen = authoring.of(engine)
    scope = (
        "Preserve omissions and immediate starts. Use F1 for a planned or requested continuous run."
        if engines.of(engine).open_design
        else "Verify from the real start. Use F1 for a planned or requested continuous run."
    )
    return f"{_GUIDE} {scope} {chosen.sound}{chosen.playing}"


def meanwhile(stages: dict, engine: str | None) -> str | None:
    if not plan_stages.can_work_ahead(stages):
        return None
    work = (
        "Only independent drafts in art/, docs/ or scratch/."
        if plan_stages.draft_only(stages)
        else "Work only on independent pieces that any answer keeps."
    )
    return f"{work} Wait for the user before another card or delivery."


def stage_guidance(stage: str, engine: str | None = None) -> str:
    """Keep pre-Guided sessions on their original review track until delivery."""
    art = " Use hermretro:pixel-art." if stage in {"art", "style", "cover", "title", "presentation"} else ""
    if stage == "level":
        art += " Present a tested sample as unfinished. Supply levelName and short yes/no playtest questions."
    return (
        f"Mode: Guided. Stage: {stage}. Follow hermretro:game-planning references/review.md for this stage only.{art} "
        "Call chromatic_plan_review and follow nextStep. Stop for a card with no build report. Only the user approves a stage, on the Build page."
    )


def _live(stages, engine):
    if stages.get("finish"):
        return "Mode: Guided. Finish this request using the player's choices. Verify the ROM."
    if stages.get("previewDue"):
        return "Mode: Guided. Ask about this playable sample now with chromatic_plan_ask or review level."
    edit = stages.get("editing")
    if edit:
        guidance = "Mode: Guided. Apply precise edits directly. Ask only about new major forks. "
    elif "direction" in stages["required"]:
        guidance = (
            "Mode: Guided. Start small. First make two reusable alternatives for ONE open choice. Ask immediately. "
        )
    else:
        guidance = "Mode: Guided. Build on the player's picks. "
    guidance += (
        "Work in any order. At each major fork use chromatic_plan_ask BEFORE expanding, one decision at a time. "
        "Reuse picked files directly. Handle details yourself. Avoid upfront research or whole-game plans. "
    )
    if not edit:
        settled = {row.get("subject", "").casefold() for row in stages["decisions"]}
        settled.update(topic.casefold() for topic in stages.get("delegatedTopics", []))
        identity = [key for key in ("name", "cover", "start") if key not in settled]
        if identity:
            guidance += f"Offer {', '.join(identity)} as each becomes relevant unless already specified. "
    if "playtest" in plan_stages.required(stages):
        guidance += "Stop for an automatic playtest. Otherwise present unfinished after testing and review level. "
    if "event_examples" in engines.of(engine).tools:
        guidance += "Get GB Studio syntax locally via chromatic_event_examples. "
    if engines.of(engine).native_chat and engines.of(engine).studio_metadata:
        guidance += 'Keep holds in one chromatic_emulator_step inputs:"a:4 -:8 a:4". '
    return guidance + "Verify ROM."


def _stage_or_build(stages, engine):
    if stages.get("live"):
        return _live(stages, engine)
    current = plan_stages.open_stage(stages)
    if current == "brief" and "interview" in stages:
        return guided_tools.opening(stages)
    if stages["guided"] and not current:
        guidance = guided_build(engine)
        need = plan_stages.required(stages)
        if "topics" in need:
            guidance += " Ask at each topic. Group only related, ready choices. Test feel in play."
        elif "direction" in need:
            guidance += " Offer one major creative choice before delivery."
        if "playtest" in need:
            follow = "ask to combine" if need & {"topics", "direction"} else "review level"
            guidance += f" Present unfinished for early play, then {follow}."
        return guidance
    return stage_guidance(current, engine) if current else PLAN_BUILD


def _guided_choices(stages, root, latest_only):
    prefix = []
    if stages.get("finish"):
        if not stages.get("live"):
            prefix.append("Finish this request without further reviews.")
    else:
        if subject := stages.get("refreshSubject"):
            prefix.append(f"Refresh {json.dumps(subject, ensure_ascii=False)} via chromatic_plan_ask.")
        if stages.get("openTopics"):
            prefix.append(
                "Ask me (topics): " + json.dumps(stages["openTopics"], ensure_ascii=False, separators=(",", ":"))
            )
        delegated = [*stages["delegated"], *stages.get("delegatedTopics", [])]
        if delegated:
            prefix.append("Decide without reviews for " + ", ".join(delegated) + ".")
    brief = stages["cards"].get("brief")
    live = stages.get("live")
    document = "GAME-DESIGN.md" if live else "GAME-BRIEF.md"
    on_disk = root and Path(root, "docs", "game", document).is_file()
    if live and on_disk:
        prefix.append("Choices: docs/game/GAME-DESIGN.md.")
    latest_only = latest_only and on_disk
    assets = any(row.get("asset") for row in stages["decisions"])
    if brief and "brief" in stages["approved"]:
        if on_disk:
            prefix.append("Use art/guided/ per docs/game/GAME-BRIEF.md." if assets else "See docs/game/GAME-BRIEF.md.")
        else:
            scope = {k: v for k, v in brief.items() if k != "topics"}
            prefix.append("Approved brief " + json.dumps(scope, ensure_ascii=False, separators=(",", ":")))
            if assets:
                prefix.append("Use chosen files in art/guided/.")
    # Most turns need only the recent decisions. Keep the first project handoff lossless.
    recent = []
    left = 560 if live else 1200
    # Keep a user's choices in reach even if the agent just recorded a long batch of notes.
    rows = sorted(reversed(stages["decisions"]), key=lambda row: row["kind"] == "note")
    for row in rows:
        if row["kind"] == "brief":
            continue
        who = "agent " if row["by"] == "agent" else ""
        topic = row.get("subject") if live or "interview" in stages else None
        line = who + (topic or row["topic"]) + "=" + row["value"]
        if topic and (not on_disk or live and not recent) and row.get("effect"):
            line += " (" + row["effect"] + ")"
        if live and row.get("asset"):
            line += " " + row["asset"]
            if row.get("layoutFile"):
                line += " Use exact layout " + row["layoutFile"]
        if (on_disk or live) and len(line) > left:
            if left >= 100:
                recent.append(line[:left] + "…")
            break
        recent.append(line)
        if latest_only:
            break
        left -= len(line) + 2
    if recent:
        label = "Latest choice " if latest_only else "Decisions "
        prefix.append(label + " | ".join(reversed(recent)))
    if stages["decisions"] and stages["decisions"][-1].get("tuned"):
        prefix.append("Settings applied. Rebuild to verify.")
    return " " + " ".join(prefix) if prefix else ""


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


def choices(stages: dict | None, root: str | None = None, *, latest_only=False) -> str:
    """Restore approved decisions, including revisions newer than the project documents."""
    if not stages or stages["closed"]:
        return ""
    if stages["guided"]:
        return _guided_choices(stages, root, latest_only)
    approved = []
    delegated = stages.get("delegated", [])
    prefix = (
        " Complete delegated work in order before the next applicable review or delivery, without asking for approval: "
        + ", ".join(delegated)
        + "."
        if delegated
        else ""
    )
    for stage in stages["approved"]:
        card = stages["cards"].get(stage)
        card = card if isinstance(card, dict) else {}
        decision = stage
        if stage == "brief" and isinstance(card.get("summary"), str):
            if not root or not Path(root, "docs", "game", "GAME-BRIEF.md").is_file():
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
    choice = engines.of(access.engine)
    if root and not access.native_chat and choice.studio_metadata and not choice.authoring_helpers:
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


def _project_instructions(engine, stages, held):
    if not stages or not stages["guided"]:
        return _after_engine_label(engine, rules(engine))
    guide = f"Use hermretro:{engines.of(engine).guide}."
    if held:
        return guide
    return f"{guide} {authoring.of(engine).guided_project} Build with chromatic_rom_build {{}}."


def portable_context(release, *, creating):
    role = "create" if creating else "inspect"
    start = next(op.name for op in release.operations if op.role == role)
    builds = ", ".join(op.name for op in release.operations if op.role == "build")
    return (
        f"[hermretro] {authoring.portable_rules(release)} Start with {start}. "
        f"After changes, build with {builds} and check the returned artifacts. "
        + (BUILD_START if creating else BUILD_BOUND)
    )


def context(
    kind: str, bound: dict, profile: str, first: bool = False, *, resuming: bool = False, workspace: Path | None = None
) -> str:
    """Restore the game, engine, outstanding decision and compact design on each turn."""
    if "engineRelease" in bound and not engines.recorded(bound):
        return "[hermretro] " + engines.RECOVERY
    mode = modes.recorded(bound, profile)
    if not mode:
        return "[hermretro] " + modes.INVALID
    release = engines.release_for(bound)
    if release and release.operations:
        return portable_context(release, creating=kind == "pending")
    stages = plan_stages.own(bound, profile)
    current = plan_stages.open_stage(stages)
    held = stages and (resuming or stages["guided"]) and stages["held"] and current
    if kind == "pending":
        engine = engines.recorded(bound)
        if not engine:
            return "[hermretro] Engine and project disagree. Stop authoring and check the project."
        name = bound.get("name")
        called = f' called "{name}"' if name else ""
        intro = f"[hermretro] New game{called}. Engine: {engines.of(engine).name}. "
        if stages:
            if held:
                return intro + guided_tools.waiting(stages) + choices(stages)
            if stages.get("live"):
                return (
                    intro + f"Create one project now ({engines.of(engine).new_project}, select:true). "
                    "Use a working title. Clarify only blocking ambiguity. "
                    + _project_instructions(engine, stages, False)
                    + " "
                    + _live(stages, engine)
                    + choices(stages)
                )
            if current == "brief":
                if "interview" in stages:
                    guidance = guided_tools.opening(stages)
                else:
                    asked = any(row["kind"] == "question" for row in stages["decisions"])
                    guidance = PLAN_BRIEF if asked else PLAN_START
                development = _after_engine_label(engine, authoring.of(engine).development)
                return f"{intro}{development} {guidance}" + choices(stages)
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
    if stages:
        editing = stages["guided"] and project.last_delivery(bound) is not None
        if held:
            guidance = guided_tools.waiting(stages)
        elif stages.get("live"):
            guidance = _live({**stages, "editing": editing}, engine)
        elif editing:
            guidance = GUIDED_EDIT
        else:
            guidance = _stage_or_build(stages, engine)
        guidance += choices(stages, root, latest_only=editing and not resuming)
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
        f"{_project_instructions(engine, stages, held)} {guidance}"
    )
