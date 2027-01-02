"""New Game through the studio's native Original ModRetro tools, with no model or hardware."""

import hashlib
from pathlib import Path

from backend import game
from backend.hermes import host
from backend.system import engine_api
from tests.acceptance.studio import ToolFailure, studio_chat

CHAT = {"conversation_id": "golden-chat", "session_id": "golden-session", "task_id": "golden-task"}


def check_golden_path(suite):
    root = suite.work / "games" / "golden"
    root.parent.mkdir(exist_ok=True)
    with studio_chat(suite, CHAT) as studio:
        exercise_game(suite, studio, root)


def exercise_game(suite, studio, root):
    def call(tool, **args):
        data = studio.engine("chromatic_" + tool, args)
        if data.get("isError") or data.get("success") is False:
            raise ToolFailure(tool, "ENGINE_ERROR", data.get("error") or data)
        return data

    def entry():
        return host.registry().get(game.game_id(root)) or {}

    def build():
        result = call("rom_build")
        rom = Path(result["outputPath"])
        receipt = entry()["lastBuild"]
        return (
            rom,
            receipt["rom"] == str(rom)
            and hashlib.sha256(rom.read_bytes()).hexdigest() == receipt["sha256"]
            and receipt["engineRelease"] == engine_api.ORIGINAL.pin(),
        )

    try:
        started = studio.rpc(
            "build",
            {"action": "start", "stored": CHAT["session_id"], "engineRelease": engine_api.ORIGINAL.pin()},
        )
        if not started.get("ok"):
            raise ToolFailure("build", started.get("code"), started)
        studio.first_turn("original_modretro")
        call("project_create", name="Golden Path", template="starter", destinationPath=str(root), select=True)
        record = entry()
        suite.check(
            "GP1",
            "The selected project keeps the chat and exact Original ModRetro release",
            record.get("engineRelease") == engine_api.ORIGINAL.pin()
            and record.get("chat", {}).get("conversationId") == CHAT["conversation_id"]
            and call("session_status").get("projectRoot") == str(root),
        )
        inventory = call("project_inventory")
        settings = call("project_inspect")["settings"]
        suite.check(
            "GP2",
            "The selected scene exists in the starter",
            settings["startSceneId"] in {scene["id"] for scene in inventory["scenes"]},
        )
        rom, recorded = build()
        first_digest = entry()["lastBuild"]["sha256"]
        suite.check("GP5", "The ROM and library receipt match the release", recorded and rom.is_relative_to(root))
        call("emulator_run", romPath=str(rom))
        call("emulator_step", buttons=["right"], frames=20)
        state = call("session_status")
        suite.check("GP6", "The emulator plays this project's ROM", bool(state.get("emulatorActive")), state=state)
        call("emulator_close")
        call("settings_update", settings={"startX": 4 if settings["startX"] != 4 else 5})
        changed = call("project_inspect")["settings"]
        suite.check("GP7", "A native settings edit persists", changed["startX"] != settings["startX"])
        rebuilt, recorded = build()
        suite.check(
            "GP10",
            "The edited project rebuilds under the original game and exact release",
            recorded
            and rom == rebuilt
            and entry()["id"] == record["id"]
            and entry()["lastBuild"]["sha256"] != first_digest,
        )
    except (ToolFailure, OSError, KeyError, TypeError) as error:
        suite.check("GPE", "Native studio tool failed", False, reason=str(error)[:1500])
    finally:
        studio.call("chromatic_emulator_close")
