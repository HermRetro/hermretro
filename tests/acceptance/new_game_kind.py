"""Exercise the studio's new game choices on the real engine, with no model.
From Scratch builds a C game. ModRetro builds either a GB Studio game or a standalone C game."""

import json
import re
from pathlib import Path

from backend import game, library
from backend.hermes import host, workflow
from backend.game.project import game_kind
from backend.system import engines, paths
from tests.acceptance.studio import Stopped, ToolFailure, step, studio_chat
from tests.support import encode_png

C_CHAT = {"conversation_id": "new-c-game", "session_id": "new-c-game", "task_id": "new-c-task"}
MODRETRO_C_CHAT = {"conversation_id": "modretro-c", "session_id": "modretro-c", "task_id": "modretro-c-task"}
SINGLE_CHAT = {"conversation_id": "single-c", "session_id": "single-c", "task_id": "single-c-task"}
GB_STUDIO_CHAT = {"conversation_id": "new-gbs-game", "session_id": "new-gbs-game", "task_id": "new-gbs-task"}
IDEA = "A frog who hops between lily pads to catch flies before sunset."
CREATORS = re.compile(r"Create exactly one new project \(([^)]*)\)", re.I)
SKILL = re.compile(r"hermretro:[\w-]+")
CARD = {
    "title": "Lily Run",
    "tagline": "Hop the pads before the sun goes down.",
    "description": "A frog hops between lily pads to catch flies, made to carry a new game from its idea to the player.",
    "genres": ["Arcade"],
}


def check(suite):
    in_chat(suite, C_CHAT, lambda studio: build_and_present(suite, studio, make_in_c(suite, studio)))
    in_chat(suite, GB_STUDIO_CHAT, lambda studio: (make_in_gb_studio(suite, studio), correct_an_event(suite, studio)))
    in_chat(suite, MODRETRO_C_CHAT, lambda studio: make_in_modretro_c(suite, studio))
    in_chat(suite, SINGLE_CHAT, lambda studio: make_single_file(suite, studio))


def in_chat(suite, chat: dict, script) -> None:
    with studio_chat(suite, chat) as studio:
        try:
            script(studio)
        except Stopped:
            pass
        finally:
            studio.call("chromatic_emulator_close")


def first_turn(studio, name: str, custom_games: bool) -> str:
    """The New Game conversation as the page starts it with Custom games ``custom_games``, and the context of the turn
    that carries the user's idea."""
    with studio.selection("gbdk" if custom_games else "gbstudio"):
        started = studio.ctx.rpcs["build"]({"action": "start", "stored": studio.chat["session_id"], "name": name})
    if not started.get("ok"):
        raise ToolFailure("build", started.get("code"), started.get("error"))
    return turn(studio, IDEA, first=True)


def turn(studio, message: str, first: bool = False) -> str:
    hook = studio.ctx.hooks["pre_llm_call"]
    answer = hook(session_id=studio.chat["session_id"], is_first_turn=first, user_message=message) or {}
    return answer.get("context", "")


def creators(context: str) -> str:
    found = CREATORS.search(context)
    return found.group(1) if found else ""


def refusal(studio, tool: str, arguments: dict) -> str | None:
    """The code the studio refused a creator with, or None when it ran."""
    try:
        studio.engine(tool, arguments)
    except ToolFailure as failure:
        return failure.detail["code"]
    return None


def skill_exists(skill: str) -> bool:
    return (paths.PLUGIN_ROOT / "skills" / skill.split(":", 1)[1] / "SKILL.md").is_file()


@step(
    "NK1",
    "Custom games on: the first turn names chromatic_project_create with template c and the C skill; GB Studio's "
    "creator is refused, and the C template makes a game written in C, bound to the conversation, whose next turn "
    "hears the rules for C",
)
def make_in_c(check, studio):
    context = first_turn(studio, "Lily Run", True)
    named = creators(context)
    skills = SKILL.findall(workflow.SYSTEM_PROMPT_SECTION + " " + context)
    refused = refusal(studio, "chromatic_project_create_blank", {"name": "Lily Run", "select": True})
    template = "c" if named == 'chromatic_project_create, template "c"' else "?"
    made = studio.engine("chromatic_project_create", {"name": "Lily Run", "template": template})
    root = made.get("projectRoot")
    entry = host.registry().get(game.game_id(root)) if root else None
    later = turn(studio, "Approved, build it.")
    check(
        template == "c"
        and skills == ["hermretro:rom-debugging", "hermretro:game-delivery", "hermretro:from-scratch"]
        and all(skill_exists(skill) for skill in skills)
        and "GB Studio" not in context
        and "chromatic_project_create_blank" not in context
        and refused == "blocked"
        and not made.get("isError")
        and bool(root)
        and game_kind(Path(root)) == "gbdk"
        and (entry or {}).get("chat", {}).get("conversationId") == C_CHAT["conversation_id"]
        and "This game is written in C" in later
        and "Write src/ and gbdk.json directly" in later
        and "chromatic_rom_build" in later,
        named=named,
        skills=skills,
        refused=refused,
        made=made.get("error") or root,
    )
    if not root:
        raise Stopped("NK1")
    return root


@step(
    "NK2",
    "Custom games on: the C game is built with chromatic_rom_build, its card filled in and shown with "
    "chromatic_present_game",
)
def build_and_present(check, studio, root):
    built = studio.engine("chromatic_rom_build")
    (Path(root) / "art").mkdir(exist_ok=True)
    (Path(root) / "art" / "cover.png").write_bytes(encode_png(160, 144, cover))
    card = studio.call("chromatic_game_info", {**CARD, "cover": "art/cover.png"})
    shown = studio.call("chromatic_present_game", {"note": "Hop with A."})
    entry = host.registry().get(game.game_id(root)) or {}
    check(
        built.get("success") is True
        and built.get("outputPath") == str(Path(root) / "build" / "game.gbc")
        and card.get("ok") is True
        and shown.get("ok") is True
        and (entry.get("presented") or {}).get("note") == "Hop with A.",
        built=built.get("error") or built.get("diagnostics"),
        card=card.get("problems") or card.get("missing") or card.get("error"),
        shown=shown.get("error") or shown.get("nextStep") or shown.get("studio"),
    )


@step(
    "NK3",
    "ModRetro offers both formats. A blank project creates a GB Studio game with the GB Studio editing tools.",
)
def make_in_gb_studio(check, studio):
    context = first_turn(studio, "Bee Garden", False)
    tool = "chromatic_project_create_blank" if "chromatic_project_create_blank" in context else "?"
    made = studio.engine(tool, {"name": "Bee Garden", "select": True})
    root = made.get("projectRoot")
    later = turn(studio, "Approved, build it.")
    check(
        'chromatic_rom_build {"sourcePath":"main.c"}' in context
        and "chromatic_project_create for a sample" in context
        and "custom C scene" in context
        and 'chromatic_project_create with template "c"' in context
        and not made.get("isError")
        and bool(root)
        and game_kind(Path(root)) == "gbstudio"
        and "chromatic_project_resource" in later
        and ".gbsres" in later
        and "gbdk.json" not in later,
        creator=tool,
        made=made.get("error") or root,
    )


@step("NK4", "ModRetro preserves an opaque event, then accepts a guarded correction without event_describe.")
def correct_an_event(check, studio):
    scene = studio.engine("chromatic_project_inventory")["scenes"][0]["id"]
    target = {"sceneId": scene}
    event = {"command": "EVENT_MUSIC_PLAYS", "args": {}}
    inserted = studio.engine("chromatic_script_edit", {"action": "insert", "target": target, "event": event})
    event_id = inserted.get("event", {}).get("id")
    if not event_id:
        check(False, inserted=inserted.get("error"))
        return
    saved = studio.engine("chromatic_script_inspect", {"target": target, "eventId": event_id})
    corrected = studio.engine(
        "chromatic_script_edit",
        {
            "action": "update",
            "target": target,
            "eventId": event_id,
            "expectedRevision": saved["revision"],
            "patch": {"command": "EVENT_IDLE"},
        },
    )
    lacked = refusal(studio, "chromatic_event_describe", {})
    check(
        saved.get("events") == [{**event, "id": event_id}]
        and saved["revision"] == inserted.get("revision")
        and corrected.get("event") == {"command": "EVENT_IDLE", "args": {}, "id": event_id}
        and lacked == "blocked",
        saved=saved.get("events"),
        corrected=corrected.get("error") or corrected.get("event"),
        lacked=lacked,
    )


@step("NK5", "ModRetro builds a C game and a separate sourcePath ROM without replacing the library build.")
def make_in_modretro_c(check, studio):
    context = first_turn(studio, "Night Garden", False)
    made = studio.engine("chromatic_project_create", {"name": "Night Garden", "template": "c", "select": True})
    if not made.get("projectRoot"):
        check(False, created=made.get("error"))
        return
    root = Path(made["projectRoot"])
    later = turn(studio, "Build the game.")
    probe = root / "scratch" / "probe.c"
    probe.parent.mkdir(exist_ok=True)
    probe.write_text("#include <gb/gb.h>\nvoid main(void) { while (1) wait_vbl_done(); }\n")
    built = studio.engine("chromatic_rom_build")
    rom = root / "build" / "game.gbc"
    before = rom.read_bytes() if rom.is_file() else None
    entry = host.registry().entry_for(str(root)) or {}
    separate = studio.engine("chromatic_rom_build", {"sourcePath": "scratch/probe.c"})
    after = host.registry().entry_for(str(root)) or {}
    check(
        'chromatic_project_create with template "c"' in context
        and (entry.get("kind"), entry.get("engine")) == ("gbdk", engines.MODRETRO_C)
        and (root / "gbdk.json").is_file()
        and workflow.rules(engines.MODRETRO_C) in later
        and built.get("success") is True
        and built.get("outputPath") == str(rom)
        and before
        and separate.get("success") is True
        and separate.get("outputPath") == str(root / "build" / "probe.gb")
        and (root / "build" / "probe.gb").is_file()
        and rom.read_bytes() == before
        and (entry.get("lastBuild") or {}).get("rom") == str(rom)
        and entry["lastBuild"] == after.get("lastBuild"),
        engine=entry.get("engine"),
        built=built.get("error") or built.get("outputPath"),
        separate=separate.get("error") or separate.get("outputPath"),
    )


@step("NK6", "A new ModRetro chat builds main.c in DMG mode, keeps the exact recipe and rebuilds its library ROM.")
def make_single_file(check, studio):
    context = first_turn(studio, "Moon Hop", False)
    chat = studio.chat["session_id"]
    registry, profile = host.registry(), host.profile_identity()
    _, pending = registry.binding_for(profile, [chat])
    folder = library.bindings.standalone_workspace(pending)
    if not folder or folder.exists() or workflow.standalone(folder) not in context:
        check(False, workspace=str(folder))
        return
    source = folder / "main.c"
    root = folder.parent
    code = "#include <gb/gb.h>\nvoid main(void) { while (1) wait_vbl_done(); }\n"
    # This is a Hermes built-in. Exercise both plugin guards before simulating its file write.
    args, blocked = studio._pre("write_file", {"path": str(source), "content": code}, studio.chat)
    if blocked:
        check(False, blocked=blocked)
        return
    folder.mkdir(parents=True)
    source.write_text(args["content"])
    first = studio.engine("chromatic_rom_build", {"sourcePath": "main.c"})
    rom = root / "build" / "game.gb"
    before = rom.read_bytes() if rom.is_file() else None
    bound, entry = registry.binding_for(profile, [chat])
    if bound != "game" or not before:
        check(False, binding=bound, built=first.get("error") or first.get("outputPath"))
        return
    later = turn(studio, "Build the same game again.")
    again = studio.engine("chromatic_rom_build")
    check(
        first.get("success") is True
        and first.get("outputPath") == str(rom)
        and entry.get("engine") == engines.MODRETRO_C
        and (entry.get("lastBuild") or {}).get("rom") == str(rom)
        and entry["lastBuild"].get("sources") == game.freshness.source_digest(root)
        and json.loads((root / "gbdk.json").read_text())
        == {"name": "Moon Hop", "standaloneSource": "src/main.c", "colorMode": "dmg"}
        and workflow.rules(engines.MODRETRO_C) in later
        and again.get("success") is True
        and again.get("outputPath") == str(rom)
        and rom.read_bytes() == before,
        engine=entry.get("engine"),
        first=first.get("error") or first.get("outputPath"),
        again=again.get("error") or again.get("outputPath"),
    )


def cover(x, y):
    return [(30, 70, 40, 255), (240, 200, 80, 255), (90, 160, 220, 255)][(x // 16 + y // 16) % 3]
