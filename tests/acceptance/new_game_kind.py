"""Exercise the studio's new game choices on the real engine, with no model.
From Scratch builds a C game. ModRetro builds either a GB Studio game or a standalone C game."""

import base64
import hashlib
import json
import re
from pathlib import Path

from backend import game, library
from backend.build.finish_run import read_run
from backend.hermes import host, workflow
from backend.game.project import game_kind
from backend.system import engines, paths
from tests.acceptance.sprite_grid import recover_sprite
from tests.acceptance.studio import Stopped, ToolFailure, step, studio_chat
from tests.support import encode_png, make_rom

C_CHAT = {"conversation_id": "new-c-game", "session_id": "new-c-game", "task_id": "new-c-task"}
MODRETRO_C_CHAT = {"conversation_id": "modretro-c", "session_id": "modretro-c", "task_id": "modretro-c-task"}
SINGLE_CHAT = {"conversation_id": "single-c", "session_id": "single-c", "task_id": "single-c-task"}
ROM_CHAT = {"conversation_id": "rom-chat", "session_id": "rom-chat", "task_id": "rom-chat-task"}
GB_STUDIO_CHAT = {"conversation_id": "new-gbs-game", "session_id": "new-gbs-game", "task_id": "new-gbs-task"}
V2_CHAT = {"conversation_id": "new-v2-game", "session_id": "new-v2-game", "task_id": "new-v2-task"}
PASSIVE_CHAT = {"conversation_id": "passive", "session_id": "passive", "task_id": "passive"}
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
    in_chat(suite, GB_STUDIO_CHAT, lambda studio: author_garden(suite, studio))
    in_chat(suite, MODRETRO_C_CHAT, lambda studio: make_in_modretro_c(suite, studio))
    in_chat(suite, SINGLE_CHAT, lambda studio: make_single_file(suite, studio))
    in_chat(suite, ROM_CHAT, lambda studio: inspect_attachment(suite, studio))
    in_chat(suite, V2_CHAT, lambda studio: make_v2(suite, studio))
    in_chat(suite, PASSIVE_CHAT, lambda studio: make_passive(suite, studio))


def author_garden(suite, studio):
    make_in_gb_studio(suite, studio)
    correct_an_event(suite, studio)
    reuse_script(suite, studio)
    recover_sprite(suite, studio)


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


@step("NK7", "ModRetro compiles two scenes whose actors and triggers call a shared script through native prefabs.")
def reuse_script(check, studio):
    def call(tool, **args):
        result = studio.engine(f"chromatic_{tool}", args)
        if result.get("isError"):
            raise ToolFailure(tool, result.get("code"), result.get("error"))
        return result

    def create(folder, name, event, **options):
        args = {
            "resourcePath": f"project/{folder}/{name.lower()}.gbsres",
            "create": {"name": name, **options},
            "expectedRevision": call("project_inspect")["revision"],
            "changes": {"script": {"action": "insert", "event": event}},
        }
        preview = call("project_resource", **args, dryRun=True)
        created = call("project_resource", **args)
        if created["resource"] != preview["resource"] or preview["revision"] != args["expectedRevision"]:
            raise ToolFailure("project_resource", "PREVIEW_MISMATCH", name)
        return created["resource"]["id"]

    inventory = call("project_inventory")
    start = inventory["scenes"][0]
    sprite = next(asset["id"] for asset in inventory["assets"] if asset["type"] == "sprite")
    orchard = call("scene_create", name="Orchard", backgroundId=start["backgroundId"])["scene"]
    script = create("scripts", "Greeting", {"command": "EVENT_TEXT", "args": {"text": "Welcome!"}})
    event = {"command": "EVENT_CALL_CUSTOM_EVENT", "args": {"customEventId": script}}
    gardener = create("prefabs/actors", "Gardener", event, spriteSheetId=sprite)
    gate = create("prefabs/triggers", "Gate", event)
    instances = set()
    for scene in (start, orchard):
        actor = call("actor_create", sceneId=scene["id"], name="Keeper", spriteSheetId=sprite, x=3, y=5)
        trigger = call("trigger_create", sceneId=scene["id"], name="Entrance", x=5, y=5)
        for instance, prefab in ((actor, gardener), (trigger, gate)):
            path = instance["resourcePath"]
            revision = call("project_resource", resourcePath=path)["revision"]
            call("project_resource", resourcePath=path, expectedRevision=revision, changes={"prefabId": prefab})
            instances.add(path)
    graph = call("world_dependencies", node={"type": "script", "id": script}, direction="incoming")
    callers = {
        ref["owner"]["resourcePath"]
        for ref in graph["references"]
        if ref["relation"] == "calls-script" and ref["provenance"] == "effective-prefab"
    }
    built = call("rom_build")
    check(
        len(instances) == 4 and callers == instances and built.get("success") and Path(built["outputPath"]).is_file(),
        callers=sorted(callers),
        build=built.get("error") or built.get("outputPath"),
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
    grid = studio.engine("chromatic_graphics_grid", {"action": "template", "outputPath": "art/grid.png"})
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
        and grid.get("width") == grid.get("height") == 1024
        and (root / "art/grid.png").is_file()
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
        grid=grid.get("error"),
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


@step("NK8", "A fresh ModRetro chat inspects a user-attached ROM without installing a game or gaining file access.")
def inspect_attachment(check, studio):
    stored = studio.chat["session_id"]
    with studio.selection("gbstudio"):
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


@step("NK10", "A new V2 game keeps the selected engine, builds and plays a named check, then recompiles one edit")
def make_v2(check, studio):
    with studio.selection("hermretro_v2"):
        started = studio.rpc("build", {"action": "start", "stored": V2_CHAT["session_id"], "name": "Shore"})
    if not started.get("ok"):
        raise ToolFailure("build", started.get("code"), started.get("error"))
    context = turn(studio, IDEA, first=True)
    made = studio.engine("chromatic_project_create", {"name": "Shore", "template": "c", "select": True})
    if not made.get("projectRoot"):
        raise ToolFailure("project_create", made.get("code"), made.get("error"))
    root = Path(made["projectRoot"])
    config = json.loads((root / "gbdk.json").read_text())
    if config.get("hermretro") != 2:
        raise ToolFailure("project_create", "TEMPLATE", config)
    first = studio.engine("chromatic_rom_build", {"quickCheck": {"button": "right", "variable": "x"}})
    main = root / "src/main.c"
    main.write_text(main.read_text().replace("int16_t x = 24", "int16_t x = 25"))
    route = {"move": {"steps": [{"inputs": "right:30", "until": {"variable": "x", "above": 32}}], "inspect": ["x"]}}
    (root / "play-routes.json").write_text(json.dumps(route))
    payload = studio.call("chromatic_rom_build")
    built = payload.get("structuredContent") or {}
    result = (built.get("routeChecks", {}).get("results") or [{}])[0]
    variables = result.get("variables", [])
    entry = host.registry().get(game.game_id(str(root))) or {}
    current_sources = game.freshness.source_digest(root)
    recorded = play_v2_ending(studio, root)
    check(
        "hermretro:engine-v2" in context
        and first.get("routeChecks", {}).get("quickCheck", {}).get("status") == "passed"
        and built.get("success")
        and built.get("incremental", {}).get("compiled") == 1
        and result.get("status") == "passed"
        and len(payload.get("images", [])) == 1
        and variables
        and variables[0]["value"] > 32
        and entry.get("engine") == "hermretro_v2"
        and entry["lastBuild"]["sha256"] == built["rom"]["sha256"] != first["rom"]["sha256"]
        and entry["lastBuild"]["sources"] == current_sources
        and recorded["passed"],
        recording=recorded,
        first=first.get("error") or first.get("routeChecks") or first.get("diagnostics"),
        second=payload.get("error") or built.get("routeChecks") or built.get("diagnostics"),
        cache=built.get("incremental"),
    )


def play_v2_ending(studio, root):
    """Keep the editable C game and its file route, then exercise the optional rules and final recording."""
    script = "assets/art/make.py"
    (root / script).write_text(
        """from studio import Game, Paint, scene
scene("marsh", Paint(160, 144, "152d49 fffcbd").oval(27, 13, 43, 29, 1).image)
g = Game(x=24, y=72)
g.walk()
g.on("tapA and x >= 32", "win()")
g.hud("DAWN", when="won")
g.route("sunrise", ("right:12 -:2", {"x": 36}), ("a:4", {"won": 1}))
g.write()
"""
    )
    converted = studio.call("chromatic_project_script", {"script": script})
    if not converted.get("ok"):
        raise ToolFailure("project_script", "V2_ART", converted.get("error"))
    summary = studio.engine("chromatic_project_inspect", {"summary": True}).get("lastConversion", {})
    built = studio.engine("chromatic_rom_build")
    if not built.get("success"):
        raise ToolFailure("rom_build", "V2_RULES", built.get("diagnostics") or built.get("error"))
    rom = built["rom"]
    verified = studio.engine("chromatic_emulator_run", {"romPath": rom["path"], "verify": "sunrise"})
    steps = verified.get("verification", {}).get("steps", [])
    run, error = read_run(root, verified.get("finishRun", ""))
    return {
        "passed": bool(
            summary.get("checks") == ["sunrise"]
            and run
            and run["outcome"] == "passed"
            and run["frames"] == verified.get("frame")
            and verified.get("romSha256") == rom["sha256"]
            and [step["values"] for step in steps] == [{"x": 36}, {"won": 1}]
        ),
        "checks": summary.get("checks"),
        "outcome": run and run["outcome"],
        "steps": steps,
        "problem": error or verified.get("error"),
    }


@step("NK11", "Guided V2 compares real frames from passive bare C and delivers an observation without a finish")
def make_passive(check, studio):
    stored = PASSIVE_CHAT["session_id"]
    with studio.selection("hermretro_v2"):
        started = studio.rpc("build", {"action": "start", "stored": stored, "plan": True})
    if not started.get("ok"):
        raise ToolFailure("build", started.get("code"), started.get("error"))
    context = turn(studio, "Show dawn without input or ending.", first=True)
    args = {"template": "c", "name": "Dawn", "select": True, "foundation": "bare"}
    made = studio.engine("chromatic_project_create", args)
    if not made.get("projectRoot"):
        raise ToolFailure("project_create", made.get("code"), made.get("error"))
    root = Path(made["projectRoot"])
    (root / "src/main.c").write_text("""#include <gb/gb.h>
#include <gb/cgb.h>

uint16_t dawn;
void main(void) {
    uint8_t light = 0;
    for (;;) {
        vsync();
        if (dawn < 30) ++dawn;
        set_bkg_palette_entry(0, 0, RGB((light >> 3), 10, 20));
        ++light;
    }
}
""")
    route = {"watch": [{"inputs": "-:80", "expect": {"variables": {"dawn": 30}}}]}
    (root / "play-routes.json").write_text(json.dumps(route))
    built = studio.engine("chromatic_rom_build")
    if not built.get("success"):
        raise ToolFailure("rom_build", "V2_BARE", built.get("diagnostics") or built.get("error"))
    tests = built.get("routeChecks", {}).get("results") or []
    card = studio.call("chromatic_game_info", {"title": "Dawn", "controls": {}})
    preview = studio.call("chromatic_present_game", {"unfinished": "Watch the sunrise."})
    asked = studio.call(
        "chromatic_plan_ask",
        {
            "topics": ["Light"],
            "questions": ["Which part of dawn should linger?"],
            "bases": ["play:120:45"],
            "choices": [["Blue|Hold twilight|@120", "Rose|Hold sunrise|@230"]],
        },
    )
    plan = studio.rpc("build", {"action": "plan", "stored": stored})["plan"]
    if not preview.get("ok") or not asked.get("ok") or not plan["trySample"]:
        raise ToolFailure("plan_ask", "V2_PLAY", dict(preview=preview, asked=asked))
    clips = plan["choices"][0]
    picked = studio.rpc("build", {"action": "answer", "stored": stored, "review": plan["review"], "answers": [1]})
    saved = (root / "docs/game/GAME-DESIGN.md").read_text()
    shown = studio.call("chromatic_present_game")
    report = studio.call(
        "chromatic_build_report", {"title": "Dawn", "summary": "Daybreak.", "tested": ["Watch the light change."]}
    )
    check(
        "Mode: Guided" in context
        and picked.get("ok")
        and clips[0]["image"] != clips[1]["image"]
        and clips[1]["frames"] > 1
        and "Rose" in saved
        and not (root / "src/core.c").exists()
        and len(tests) == 1
        and tests[0]["status"] == "passed"
        and card.get("ok") is True
        and shown.get("ok") is True
        and report.get("ok") is True
        and not report["report"]["finishRun"],
        tests=tests,
        card=card.get("error"),
        shown=shown.get("error"),
        report=report.get("error"),
    )
