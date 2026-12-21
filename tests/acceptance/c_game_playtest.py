"""Editable components and C gameplay assertions against a real build and recording."""

import json

from backend.build import plan_checks
from backend.system import engines
from tests.acceptance.studio import Stopped, step, studio_chat
from tests.support import complete_card

CHAT = {"conversation_id": "c-playtest-chat", "session_id": "c-playtest-session", "task_id": "c-playtest-task"}
PLAN = """# Test plan

| ID | Given | When | Then | Status |
|---|---|---|---|---|
| T1 | power-on | right is held | the dot moves right | not run |
| F1 | power-on | the route is played | it ends | not run |
"""
MAIN = """#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>

static const uint8_t dot[16] = {0x18, 0x18, 0x3C, 0x3C, 0x7E, 0x7E, 0xFF, 0xFF,
                                0xFF, 0xFF, 0x7E, 0x7E, 0x3C, 0x3C, 0x18, 0x18};
static const palette_color_t colors[4] = {RGB(0, 0, 0), RGB(31, 31, 0), RGB(31, 0, 0), RGB(31, 31, 31)};
uint8_t steps;
uint16_t points;
int8_t velocity;

void main(void) {
    NR52_REG = 0x80;
    NR50_REG = 0x77;
    NR51_REG = 0x11;
    NR10_REG = 0;
    NR11_REG = 0x80;
    NR12_REG = 0xF0;
    NR13_REG = 0;
    NR14_REG = 0x86;
    set_sprite_palette(0, 1, colors);
    set_sprite_data(0, 1, dot);
    set_sprite_tile(0, 0);
    SHOW_SPRITES;
    DISPLAY_ON;
    for (;;) {
        vsync();
        if (joypad() & J_RIGHT) steps++;
        points = 50000;
        velocity = -2;
        move_sprite(0, 24 + steps, 80);
    }
}
"""
VALUES = {"steps": 8, "points:u16": 50000, "velocity:i8": -2}
ROUTE = [
    {
        "inputs": [{"buttons": ["right"], "frames": 120}],
        "until": {"variable": "steps", "equals": 8},
        "expect": {"variables": VALUES},
    }
]


def check(suite):
    root = suite.work / "games" / "projDotPlaytest"
    root.parent.mkdir(exist_ok=True)
    with studio_chat(suite, CHAT) as studio:
        studio.first_turn("hermretro")
        try:
            recording = by_variable(suite, studio, root)
            by_frames(suite, studio, root, recording)
        except Stopped:
            pass
        finally:
            studio.call("chromatic_emulator_close")


def record(studio, root):
    """The game made, its plan and source written, built, and the route recorded from power-on, stopped passed:
    ``(the ROM, the recording)``."""
    studio.engine(
        "chromatic_project_create", {"name": "Dot", "template": "c", "destinationPath": str(root), "select": True}
    )
    (root / plan_checks.PLAN_FILE).parent.mkdir(parents=True, exist_ok=True)
    (root / plan_checks.PLAN_FILE).write_text(PLAN)
    (root / "src" / "main.c").write_text(MAIN)
    added = studio.call("chromatic_component_add", {"names": ["loop", "body", "sprites", "tune"]})
    if "src/input.h" not in added.get("added", []):
        raise RuntimeError(added)
    (root / "scratch").mkdir(exist_ok=True)
    (root / "scratch/run.json").write_text(json.dumps(ROUTE))
    options = {"routePath": "scratch/run.json", "includeImages": False}
    original = studio.engine("chromatic_rom_build")
    studio.engine("chromatic_emulator_run", {"romPath": original["outputPath"], "restart": True})
    first = studio.engine("chromatic_emulator_step", {**options, "routeSteps": 1})
    # Delay movement on a new ROM. The same wait must find the new endpoint while recording.
    (root / "src" / "main.c").write_text(MAIN.replace("steps++;", "{ vsync(); steps++; }"))
    built = studio.engine("chromatic_rom_build")
    booted = studio.engine(
        "chromatic_emulator_run", {"romPath": built.get("outputPath"), "restart": True, "recording": {}}
    )
    route = studio.engine("chromatic_emulator_step", options)
    if (
        first["route"]["status"] != "completed"
        or route["route"]["status"] != "completed"
        or route["frame"] <= first["frame"]
    ):
        raise RuntimeError((first, route))
    studio.engine("chromatic_emulator_recording", {"action": "stop", "outcome": "passed"})
    return built.get("outputPath"), (booted.get("recording") or {}).get("recordingPath")


def bind(studio, recording, check_id, **fields):
    return studio.call("chromatic_playtest", {"action": "bind", "check": check_id, "recording": recording, **fields})


@step(
    "CT1", "C route waits and typed assertions stop on the chosen frame. Replay reports mismatches and rejects scenes."
)
def by_variable(check, studio, root):
    rom, recording = record(studio, root)
    refused = bind(studio, recording, "T1", expect={"scene": "Play"})
    replayed = studio.engine(
        "chromatic_emulator_replay",
        {
            "romPath": rom,
            "recordingPath": recording,
            "recording": False,
            "includeImages": False,
            "expect": {"variables": {**VALUES, "steps": 9}},
        },
    )
    verdict = replayed.get("verdict") or {}
    check(
        # Scene checks stop at the engine guard before the binding handler runs.
        refused == {"error": engines.REFUSAL}
        and verdict.get("outcome") == "failed"
        and verdict.get("observed", {}).get("variables") == VALUES,
        refused=refused,
        verdict=verdict,
    )
    return recording


@step(
    "CT2",
    "The same C game's check bound to typed variables passes on replay, with the whole run as F1, and the "
    "game is presented",
)
def by_frames(check, studio, root, recording):
    bound = [
        bind(
            studio,
            recording,
            "T1",
            expect={"variables": VALUES, "audio": {"frames": 5, "channel": "pulse1", "minFrames": 2}},
        ),
        bind(studio, recording, "F1"),
    ]
    ran = studio.call("chromatic_playtest")
    complete_card(root)
    shown = studio.call("chromatic_present_game", {"note": "Hold right."})
    check(
        all(answer.get("ok") is True for answer in bound)
        and ran.get("counts") == {"passed": 2, "sampled": 0, "failed": 0, "error": 0, "stale": 0, "unbound": 0}
        and ran["checks"][0]["observed"]["audio"]["activeDuringSignal"]["pulse1"] >= 2
        and shown.get("ok") is True
        and "unfinished" not in shown,
        bound=[answer.get("problems") or answer.get("error") for answer in bound],
        ran=ran.get("error") or ran.get("counts"),
        shown=shown.get("error") or shown.get("code"),
    )
