"""A new game from the New Game page to a game of the kind Custom games gave it, on the real engine through the broker
and with no model: the New Game conversation as the page starts it (the ``build`` RPC's ``start``, with the switch on
or off), the context its first turn hears, and the calls that context names, made by this script. With the switch on
the game is created from the C template, built and presented, and GB Studio's creator is refused; with it off GB
Studio's creator makes a GB Studio game, exactly as before, and the C template is refused."""

import json
import re
from pathlib import Path

from backend import game
from backend.build.finish_run import read_run
from backend.hermes import host, workflow
from backend.game.project import game_kind
from backend.system import paths
from tests.acceptance.studio import Stopped, ToolFailure, step, studio_chat
from tests.support import encode_png

C_CHAT = {"conversation_id": "new-c-game", "session_id": "new-c-game", "task_id": "new-c-task"}
V2_CHAT = {"conversation_id": "new-v2-game", "session_id": "new-v2-game", "task_id": "new-v2-task"}
GB_STUDIO_CHAT = {"conversation_id": "new-gbs-game", "session_id": "new-gbs-game", "task_id": "new-gbs-task"}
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
    in_chat(suite, GB_STUDIO_CHAT, lambda studio: (make_in_gb_studio(suite, studio), correct_an_event(suite, studio)))
    in_chat(suite, V2_CHAT, lambda studio: make_v2(suite, studio))
    in_chat(suite, PASSIVE_CHAT, lambda studio: make_passive(suite, studio))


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
    "Standard allows local C scenes and names only GB Studio creators. The standalone C template is "
    "refused, and chromatic_project_create_blank makes a GB Studio game whose next turn hears the rules for GB Studio",
)
def make_in_gb_studio(check, studio):
    context = first_turn(studio, "Bee Garden", False)
    named = creators(context)
    refused = refusal(studio, "chromatic_project_create", {"name": "Bee Garden", "template": "c"})
    tool = "chromatic_project_create_blank" if "chromatic_project_create_blank" in named else "?"
    made = studio.engine(tool, {"name": "Bee Garden", "select": True})
    root = made.get("projectRoot")
    later = turn(studio, "Approved, build it.")
    check(
        named == "chromatic_project_create or chromatic_project_create_blank"
        and "custom C scene" in context
        and not any(word in context for word in ("gbdk", 'template "c"', "c-game-development", "graphics_to_c"))
        and refused == "blocked"
        and not made.get("isError")
        and bool(root)
        and game_kind(Path(root)) == "gbstudio"
        and "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools" in later
        and "gbdk.json" not in later,
        named=named,
        refused=refused,
        made=made.get("error") or root,
    )


@step(
    "NK4",
    "The GB Studio game's agent hears the nearest events to one GB Studio does not have, and of no tool it lacks",
)
def correct_an_event(check, studio):
    scene = studio.engine("chromatic_project_inventory")["scenes"][0]["id"]
    event = {"command": "EVENT_MUSIC_PLAYS", "args": {}}
    edit = {"action": "insert", "target": {"sceneId": scene}, "event": event}
    refused = studio.engine("chromatic_script_edit", edit)
    advice = refused.get("error", "")
    lacked = refusal(studio, "chromatic_event_describe", {})
    check(
        refused.get("isError") is True
        and "Nearest events: EVENT_MUSIC_PLAY," in advice
        and "event_describe" not in advice
        and lacked == "blocked",
        advice=advice,
        lacked=lacked,
    )


@step("NK5", "A new V2 game keeps the selected engine, builds and plays a named check, then recompiles one edit")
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


@step("NK6", "Guided V2 accepts a passive brief, builds bare C and delivers an observation without a finish")
def make_passive(check, studio):
    stored = PASSIVE_CHAT["session_id"]
    with studio.selection("hermretro_v2"):
        started = studio.rpc("build", {"action": "start", "stored": stored, "plan": True})
    if not started.get("ok"):
        raise ToolFailure("build", started.get("code"), started.get("error"))
    brief = {"title": "Dawn", "summary": "No input or ending.", "plays": ["Watch the light change."], "controls": []}
    turn(studio, brief["summary"], first=True)
    reviewed = studio.call("chromatic_plan_review", {"stage": "brief", "brief": brief})
    args = {"template": "c", "name": "Dawn", "select": True, "foundation": "bare"}
    held = refusal(studio, "chromatic_project_create", args)
    approved = studio.rpc("build", {"action": "approve", "stored": stored, "stage": "brief", "review": 1, "rest": True})
    if not reviewed.get("ok") or held != "blocked" or not approved.get("ok"):
        raise ToolFailure("plan_review", "V2_BRIEF", dict(reviewed=reviewed, held=held, approved=approved))
    context = turn(studio, "Use the approved brief.")
    made = studio.engine("chromatic_project_create", args)
    if not made.get("projectRoot"):
        raise ToolFailure("project_create", made.get("code"), made.get("error"))
    root = Path(made["projectRoot"])
    saved = (root / "docs/game/GAME-BRIEF.md").read_text()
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
    shown = studio.call("chromatic_present_game")
    report = studio.call(
        "chromatic_build_report", {"title": "Dawn", "summary": brief["summary"], "tested": brief["plays"]}
    )
    check(
        '"controls":[]' in context
        and brief["summary"] in saved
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


def cover(x, y):
    return [(30, 70, 40, 255), (240, 200, 80, 255), (90, 160, 220, 255)][(x // 16 + y // 16) % 3]
