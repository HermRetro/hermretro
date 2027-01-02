"""Original ModRetro standalone authoring and ROM attachments through the studio."""

import base64
import hashlib
import json
import re

from backend import game, library
from backend.hermes import host, workflow
from backend.system import engines
from tests.acceptance.studio import Stopped, ToolFailure, step, studio_chat
from tests.support import make_rom

SINGLE_CHAT = {"conversation_id": "single-c", "session_id": "single-c", "task_id": "single-c-task"}
ROM_CHAT = {"conversation_id": "rom-chat", "session_id": "rom-chat", "task_id": "rom-chat-task"}
IDEA = "A frog who hops between lily pads to catch flies before sunset."
CREATORS = re.compile(r"Create exactly one new project \(([^)]*)\)", re.I)


def check(suite):
    in_chat(suite, SINGLE_CHAT, lambda studio: make_single_file(suite, studio))
    in_chat(suite, ROM_CHAT, lambda studio: inspect_attachment(suite, studio))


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
    with studio.selection(engines.ORIGINAL):
        started = studio.ctx.rpcs["build"]({"action": "start", "stored": studio.chat["session_id"], "name": name})
    if not started.get("ok"):
        raise ToolFailure("build", started.get("code"), started.get("error"))
    return turn(studio, IDEA, first=True)


def turn(studio, message: str, first: bool = False) -> str:
    hook = studio.ctx.hooks["pre_llm_call"]
    answer = hook(session_id=studio.chat["session_id"], is_first_turn=first, user_message=message) or {}
    return answer.get("context", "")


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
        and entry.get("engine") == engines.ORIGINAL_C
        and (entry.get("lastBuild") or {}).get("rom") == str(rom)
        and entry["lastBuild"].get("sources") == game.freshness.source_digest(root)
        and json.loads((root / "gbdk.json").read_text())
        == {"name": "Moon Hop", "standaloneSource": "src/main.c", "colorMode": "dmg"}
        and workflow.rules(engines.ORIGINAL_C) in later
        and again.get("success") is True
        and again.get("outputPath") == str(rom)
        and rom.read_bytes() == before,
        engine=entry.get("engine"),
        first=first.get("error") or first.get("outputPath"),
        again=again.get("error") or again.get("outputPath"),
    )


def cover(x, y):
    return [(30, 70, 40, 255), (240, 200, 80, 255), (90, 160, 220, 255)][(x // 16 + y // 16) % 3]


@step("NK8", "A fresh ModRetro chat inspects a user-attached ROM without installing a game or gaining file access.")
def inspect_attachment(check, studio):
    stored = studio.chat["session_id"]
    with studio.selection(engines.ORIGINAL):
        started = studio.rpc("build", {"action": "start", "stored": stored})
    rom = make_rom()
    digest = hashlib.sha256(rom).hexdigest()
    request = {"requestId": "rom-from-page", "storedId": stored}
    chunk = {"path": "rom.gbc", "offset": 0, "data": base64.b64encode(rom).decode("ascii")}
    sent = studio.rpc("game_inspect", {**request, "action": "romChunk", "sequence": 0, "chunks": [chunk]})
    attached = studio.rpc("game_inspect", {**request, "action": "romAttach", "sequence": 1})
    if not attached.get("ok"):
        check(False, started=started, sent=sent, attached=attached)
        return
    handle = attached["romPath"]
    context = turn(studio, f"Inspect {handle}", first=True)
    inspected = studio.engine("chromatic_rom_inspect", {"romPath": handle})
    refused = refusal(studio, "chromatic_rom_inspect", {"romPath": "other.gbc"})
    kind, record = host.registry().binding_for(host.profile_identity(), [stored])
    workspace = library.bindings.standalone_workspace(record)
    check(
        "chromatic_rom_inspect" in context
        and inspected.get("path") == handle
        and inspected.get("sha256") == attached["sha256"] == digest
        and inspected.get("sizeBytes") == attached["sizeBytes"] == len(rom)
        and inspected.get("title") == "TESTGAME"
        and inspected.get("mapper") == "MBC5"
        and inspected.get("colorMode") == "gbc"
        and inspected.get("valid") is True
        and refused == "blocked"
        and kind == "pending"
        and workspace
        and not workspace.parent.exists(),
        inspected=inspected,
        refused=refused,
        binding=kind,
    )


def refusal(studio, tool: str, arguments: dict) -> str | None:
    """The code the studio refused a creator with, or None when it ran."""
    try:
        studio.engine(tool, arguments)
    except ToolFailure as failure:
        return failure.detail["code"]
    return None
