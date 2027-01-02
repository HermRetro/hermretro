import json
from pathlib import Path

from backend import game
from backend.hermes import host
from backend.system import paths
from backend.history import snapshots
from backend.game import layout_check
from backend.build import finish_run, plan_checks, playtest, playtest_run
from tests.acceptance.fixture import BrokerClient, structured
from tests.acceptance.art import coin
from tests.acceptance.audio import wav
from tests.acceptance.studio import Stopped, ToolFailure, step, studio_chat
from tests.support import encode_png

CHAT = {"conversation_id": "golden-chat", "session_id": "golden-session", "task_id": "golden-task"}
DOOR = "golden-door"
SONG = {
    "assetPath": "assets/music/golden.uge",
    "name": "Golden",
    "sections": [{"name": "A", "pulse1": "C5:4 E5:4 G5:8", "pulse2": "E4:8 G4:8", "wave": "C3:8 G2:8"}],
}
PLAN = """# Test plan

## Checks

| ID | Given | When | Then | Evidence kind | Status |
|---|---|---|---|---|---|
| T1 | the start scene | the player walks right into the door | the goal scene shows | PyBoy frames | not run |
| F1 | power-on of the exact ROM the user gets | the game is played to its ending in one run | the ending shows | PyBoy frames (one recording from a fresh boot, named as the report's finishRun) | not run |
"""
# Frames from power-on before the route starts, as the route was measured (emulator_run's default, given so the route
# does not move with it).
BOOT_FRAMES = 120
# The user's request to see the game before its checks pass (chromatic_present_game's unfinished).
UNFINISHED = "Show me the door now."
# Walk right from the start tile into the door two tiles away, then wait out the fade into the goal scene.
ROUTE = [{"buttons": ["right"], "frames": 40}, {"buttons": [], "frames": 90}]


def check_golden_path(suite):
    root = suite.work / "games" / "golden"
    root.parent.mkdir(exist_ok=True)
    with studio_chat(suite, CHAT) as studio:
        exercise_game(suite, studio, root)


def exercise_game(suite, studio, root):
    try:
        create(suite, studio, root)
        sprite = import_art(suite, studio, root)
        # The installed studio uses its own broker. Standalone acceptance sets the runtime to suite.state.
        broker = paths.runtime_dir()
        # The worker still supports audio fixtures and replay, outside the agent catalog.
        with BrokerClient(broker) as client:
            song, chime = import_audio(suite, client, root)
        author(suite, studio, root, sprite, song, chime)
        first = build(suite, studio, root)
        played = play(suite, studio, first)
        bind_plan(suite, root, first, played)
        with BrokerClient(broker) as client:
            finish = replay_on_rebuild(suite, studio, client, root, first, played)
            check_audio(suite, studio, client, root)
        present_unfinished(suite, studio, root)
        replay_plan(suite, root)
        present(suite, studio, root)
        verify_finish(suite, root, played, finish)
    except Stopped:
        pass
    finally:
        studio.call("chromatic_emulator_close")
    suite.observations["golden_path_calls"] = studio.calls


@step(
    "GP1",
    "Golden path, create: direct chat selects one project and links the conversation",
)
def create(check, studio, root):
    def build(action, **params):
        answer = studio.rpc("build", {"action": action, "stored": CHAT["session_id"], **params})
        if not answer.get("ok"):
            raise ToolFailure("build", answer.get("code"), answer)
        return answer

    build("start")
    studio.first_turn("gbstudio")
    made = studio.engine(
        "chromatic_project_create_blank",
        {
            "name": "Golden Path",
            "destinationPath": str(root),
            "gameType": "TOPDOWN",
            "colorMode": "color",
            "select": True,
        },
    )
    if made.get("isError") or not root.is_dir():
        raise ToolFailure("chromatic_project_create_blank", "NO_PROJECT", made)
    (root / "art").mkdir(exist_ok=True)
    (root / "art" / "door.png").write_bytes(encode_png(16, 16, coin))
    (root / plan_checks.PLAN_FILE).parent.mkdir(parents=True, exist_ok=True)
    (root / plan_checks.PLAN_FILE).write_text(PLAN)  # the agent's own file write, as game-planning has it
    entry = host.registry().get(game.game_id(root)) or {}
    plan = plan_checks.read_plan(root)
    check(
        not made.get("isError")
        and studio.engine("chromatic_session_status").get("projectRoot") == str(root)
        and layout_check.check(root)["ok"]
        and entry.get("mode") == "build_it"
        and "stages" not in entry
        and (entry.get("chat") or {}).get("conversationId") == CHAT["conversation_id"]
        and plan is not None
        and plan.checks == ["T1", "F1"],
        made=made.get("error") or made.get("projectRoot"),
        chat=entry.get("chat"),
    )


@step("GP2", "Golden path, art: a drawn sprite imports with its default palette slot")
def import_art(check, studio, root):
    sprite = root / "art" / "door.png"
    imported = studio.engine(
        "chromatic_asset_import",
        {
            "assetPath": "assets/sprites/door.png",
            "kind": "sprite",
            "sourcePath": str(sprite.relative_to(root)),
            "sprite": {"profile": "static"},
        },
    )
    # Chromatic reports the sprite on import and validates the PNG in a separate call.
    analysis = studio.engine("chromatic_graphics_analyze", {"assetPath": "assets/sprites/door.png", "kind": "sprite"})
    sidecar_path = root / "assets/sprites/door.png.gbsres"
    sidecar = json.loads(sidecar_path.read_text()) if sidecar_path.is_file() else {}
    slots = {
        tile.get("paletteIndex")
        for state in sidecar.get("states", [])
        for animation in state.get("animations", [])
        for frame in animation.get("frames", [])
        for tile in frame.get("tiles", [])
    }
    check(
        imported.get("id") == sidecar.get("id")
        and imported.get("profile") == "static"
        and "analysis" not in imported
        and analysis.get("validationStatus") == "valid"
        and slots == {0},
        imported=imported,
        analysis=analysis.get("error") or analysis.get("validationStatus"),
        slots=sorted(slots, key=str),
    )
    return imported.get("id")


@step(
    "GP3",
    "Golden path, audio: a song composed from note lists and an imported sound effect, each with how to play it",
)
def import_audio(check, client, root):
    song = worker(client, "music_compose", SONG)
    (root / "sounds").mkdir()
    (root / "sounds" / "chime.wav").write_bytes(wav(0.25))
    chime = worker(
        client,
        "asset_import",
        {"assetPath": "assets/sounds/chime.wav", "kind": "sound", "sourcePath": "sounds/chime.wav"},
    )
    check(
        song.get("kind") == "music"
        and (song.get("playEvent") or {}).get("command") == "EVENT_MUSIC_PLAY"
        and chime.get("kind") == "sound"
        and bool(chime.get("playEvent")),
        song=song.get("error") or song.get("playEvent"),
        chime=chime.get("error") or chime.get("playEvent"),
    )
    return song, chime


@step(
    "GP4",
    "Golden path, scenes: a second scene, and each scene's edits applied as native operations, read "
    "back: the door actor wears the imported sprite and the goal scene's script plays the chime",
)
def author(check, studio, root, sprite, song, chime):
    """The start scene plays the song and has a door two tiles right of the player that leads to the goal scene,
    which plays the chime: each scene's edits in one native batch."""
    settings = studio.engine("chromatic_project_inspect")["settings"]
    start, x, y = settings["startSceneId"], settings["startX"], settings["startY"]
    background = studio.engine("chromatic_project_inventory")["scenes"][0]["backgroundId"]
    goal = studio.engine("chromatic_scene_create", {"name": "Goal", "backgroundId": background}).get("scene") or {}
    operations = {
        start: [
            {"type": "script.edit", "action": "insert", "target": {"sceneId": start}, "index": 0,
             "event": {"id": "golden-music", **song.get("playEvent", {})}},
            {"type": "trigger.create", "id": DOOR, "name": "Door", "x": x + 2, "y": y, "width": 1, "height": 1},
            {"type": "scene.transition", "target": {"sceneId": start, "triggerId": DOOR},
             "destinationSceneId": goal.get("id"), "x": 2, "y": 2, "direction": "down"},
            # Past the door, so it never stands in the player's way.
            {"type": "actor.create", "name": "Door", "x": x + 4, "y": y, "spriteSheetId": sprite},
        ],
        goal.get("id"): [
            {"type": "script.edit", "action": "insert", "target": {"sceneId": goal.get("id")}, "index": 0,
             "event": {"id": "golden-chime", **chime.get("playEvent", {})}},
        ],
    }  # fmt: skip
    applied = {scene: apply(studio, scene, edits) for scene, edits in operations.items()}
    created = (applied[start].get("operationResults") or [{}])[-1].get("resourceId")
    door = studio.engine("chromatic_actor_inspect", {"sceneId": start, "actorId": created}).get("actor") or {}
    script = studio.engine("chromatic_script_inspect", {"target": {"sceneId": goal.get("id")}}).get("events") or []
    played = next((event for event in script if event.get("id") == "golden-chime"), {})
    expected = chime.get("playEvent") or {}
    check(
        bool(goal.get("id"))
        and all(
            not result.get("isError") and len(result.get("operationResults") or []) == len(operations[scene])
            for scene, result in applied.items()
        )
        and door.get("spriteSheetId") == sprite
        and played.get("command") == expected.get("command")
        and all((played.get("args") or {}).get(key) == value for key, value in (expected.get("args") or {}).items()),
        applied={scene: result.get("error") or result.get("changedPaths") for scene, result in applied.items()},
        door=door.get("spriteSheetId"),
        chime=played,
    )


def worker(client, tool, args):
    owner = {"profile": host.profile_identity(), "conversation_id": CHAT["conversation_id"]}
    return structured(client.call(owner, tool, args))


def apply(studio, scene, operations):
    return studio.engine("chromatic_scene_apply", {"sceneId": scene, "operations": operations})


@step(
    "GP5",
    "Golden path, build: the game's ROM builds where the game keeps it, with source debugging; the library records "
    "the build with its ROM's hash and the sources it was built from, and the build hook keeps its snapshot",
)
def build(check, studio, root):
    built = studio.engine("chromatic_rom_build", {"captureDebugArtifacts": True})
    rom = built.get("outputPath")
    library_id = game.game_id(root)
    entry = host.registry().get(library_id) or {}
    kept = snapshots.list_snapshots(host.data_dir() / "snapshots", library_id)
    check(
        built.get("success") is True
        and rom == str(root / game.project.canonical_rom(root))
        and bool(built.get("debugArtifacts"))
        and (entry.get("lastBuild") or {}).get("ok") is True
        and (entry.get("lastBuild") or {}).get("rom") == rom
        and (entry.get("lastBuild") or {}).get("sha256") == (built.get("rom") or {}).get("sha256")
        and (entry.get("lastBuild") or {}).get("sources") == game.freshness.source_digest(root)
        and len(kept) == 1,
        build=built.get("error") or built.get("diagnostics"),
        last_build=entry.get("lastBuild"),
        snapshots=len(kept),
    )
    return {"path": rom, "sha256": (built.get("rom") or {}).get("sha256")}


@step(
    "GP6",
    "Golden path, play: a recorded run from power-on walks with exact held-button steps into the goal scene, "
    "which source debugging confirms, and is stopped as passed",
)
def play(check, studio, rom):
    """One recorded run from power-on, one held set per step, stopped as passed once the goal scene shows:
    the finish run of this ROM."""
    booted = studio.engine(
        "chromatic_emulator_run",
        {"romPath": rom["path"], "restart": True, "initialFrames": BOOT_FRAMES, "recording": {}, "debugMode": "source"},
    )
    steps = [studio.engine("chromatic_emulator_step", item) for item in ROUTE]
    stepped = steps[-1]
    there = studio.engine("chromatic_emulator_debug", {"includeScene": True, "variableIds": []})
    stopped = studio.engine("chromatic_emulator_recording", {"action": "stop", "outcome": "passed"})
    recording = booted.get("recording") or {}
    check(
        booted.get("romSha256") == rom["sha256"]
        and [item.get("advancedFrames") for item in steps] == [item["frames"] for item in ROUTE]
        and bool(recording.get("recordingPath") and recording.get("sessionId"))
        and (stepped.get("recordingSpan") or {}).get("sessionId") == recording["sessionId"]
        and scene_name(there) == "Goal"
        and all(len(step.get("samples", [])) == 4 and step.get("genuineEmulatorFrames") for step in steps)
        and stopped.get("status") == "stopped",
        frame=stepped.get("frame"),
        scene=scene_name(there),
        samples=[len(step.get("samples", [])) for step in steps],
        player=(there.get("live") or {}).get("player"),
        stopped=stopped.get("error") or stopped.get("status"),
    )
    return {"recording": recording.get("recordingPath"), "frame": stepped.get("frame")}


def scene_name(debugged: dict):
    return (debugged.get("scene") or {}).get("name")


def run_checks(root, recording=None):
    """Exercise stored checks through the broker without adding extra tools to native chat."""
    owner = {"profile": host.profile_identity(), "conversation_id": CHAT["conversation_id"]}
    with BrokerClient(paths.runtime_dir()) as client:

        def call(tool, args):
            return client.call(owner, tool, args)

        if recording:
            _, problems = playtest.bind_many(root, call, recording, [{"check": "T1"}, {"check": "F1"}])
            if problems:
                raise ToolFailure("bind", "INVALID_BINDING", problems)
        answer, error = playtest_run.run(root, call, lambda result: [])
        return answer or {"error": error}


@step("GP11", "Golden path, bind and replay both checks against the first build")
def bind_plan(check, root, rom, played):
    ran = run_checks(root, played["recording"])
    check(
        (ran.get("rom") or {}).get("sha256") == rom["sha256"]
        and ran.get("counts") == {"passed": 2, "sampled": 0, "failed": 0, "error": 0, "stale": 0, "unbound": 0},
        ran=ran.get("error") or ran.get("counts"),
    )


@step("GP7", "Golden path, rebuild and replay the earlier recording on the new ROM")
def replay_on_rebuild(check, studio, client, root, first, played):
    """A fix that changes nothing on screen (the door's name), a rebuild, and the recorded run replayed onto it:
    the replay is recorded as a run of its own, from power-on of the new ROM."""
    start = studio.engine("chromatic_project_inspect")["settings"]["startSceneId"]
    renamed = apply(studio, start, [{"type": "trigger.update", "triggerId": DOOR, "name": "Goal Door"}])
    answer = studio.call("chromatic_rom_build")
    rebuilt = answer.get("structuredContent") or {}
    rom = {"path": rebuilt.get("outputPath"), "sha256": (rebuilt.get("rom") or {}).get("sha256")}
    replayed = worker(client, "emulator_replay", {"romPath": rom["path"], "recordingPath": played["recording"]})
    replay = replayed.get("replay") or {}
    check(
        not renamed.get("isError")
        and rebuilt.get("success") is True
        and "testPlan" not in answer
        and rom["sha256"] not in (None, first["sha256"])
        and replayed.get("romSha256") == rom["sha256"]
        and replay.get("status") == "matched"
        and replay.get("coverage") == "every-frame"
        and (replay.get("source") or {}).get("recordingPath") == played["recording"]
        and replayed.get("frame") == played["frame"]
        and (replayed.get("recording") or {}).get("recordingPath") not in (None, played["recording"]),
        renamed=renamed.get("error"),
        test_plan=answer.get("testPlan") or answer.get("error"),
        roms=[first["sha256"], rom["sha256"]],
        replay=replay,
    )
    return (replayed.get("recording") or {}).get("recordingPath")


@step(
    "GP8",
    "Golden path, audio: the door route plays the song with sound emulation enabled",
)
def check_audio(check, studio, client, root):
    # Direct ModRetro recordings omit sound emulation. Stop the replay before booting an audio session.
    stopped = studio.engine("chromatic_emulator_recording", {"action": "stop", "outcome": "passed"})
    worker(
        client,
        "emulator_run",
        {"romPath": str(root / game.project.canonical_rom(root)), "restart": True, "initialFrames": BOOT_FRAMES},
    )
    for step_input in ROUTE:
        worker(client, "emulator_step", step_input)
    audio = worker(client, "emulator_audio", {})
    active = [channel.get("channel") for channel in audio.get("channels") or [] if channel.get("active")]
    check(
        audio.get("power") is True
        and audio.get("active") is True
        and len(active) >= 2
        and stopped.get("status") == "stopped",
        audio={key: audio.get(key) for key in ("frame", "active", "power", "error")},
        active=active,
        stopped=stopped.get("error") or stopped.get("status"),
    )


@step(
    "GP12",
    "Golden path, direct chat can present an unfinished game without a review",
)
def present_unfinished(check, studio, root):
    (root / "art" / "cover.png").write_bytes(encode_png(160, 144, cover))
    card = studio.call(
        "chromatic_game_info",
        {
            "title": "Golden Path",
            "tagline": "Walk through the door to win.",
            "description": "A one-room walk to a door, made to carry a game through every step of the studio.",
            "genres": ["Adventure"],
            "cover": "art/cover.png",
        },
    )
    shown = studio.call("chromatic_present_game", {"note": "Walk right.", "unfinished": UNFINISHED})
    entry = host.registry().get(game.game_id(root)) or {}
    check(
        card.get("ok") is True
        and (shown.get("unfinished") or {}).get("request") == UNFINISHED
        and (entry.get("presented") or {}).get("unfinished") == shown.get("unfinished")
        and (entry.get("presented") or {}).get("note") == "Walk right.",
        card=card.get("problems") or card.get("missing") or card.get("error"),
        shown=shown.get("error") or shown.get("unfinished"),
    )


@step(
    "GP13",
    "Golden path, replay both saved checks on the rebuild",
)
def replay_plan(check, root):
    ran = run_checks(root)
    check(
        (ran.get("rom") or {}).get("sha256") == game.file_sha256(root / game.project.canonical_rom(root))
        and ran.get("counts") == {"passed": 2, "sampled": 0, "failed": 0, "error": 0, "stale": 0, "unbound": 0},
        ran=ran.get("error") or ran.get("counts"),
        checks=[(entry.get("id"), entry.get("result"), entry.get("problems")) for entry in ran.get("checks") or []],
    )


@step(
    "GP9",
    "Golden path, present: once its checks pass on the rebuild, the fresh playable copy is shown to the user",
)
def present(check, studio, root):
    shown = studio.call("chromatic_present_game", {"note": "Walk right."})
    entry = host.registry().get(game.game_id(root)) or {}
    check(
        shown.get("ok") is True
        and "unfinished" not in shown
        and "unfinished" not in (entry.get("presented") or {})
        and (shown.get("studio") or {}).get("playerUrl", "").endswith("/index.html")
        and (entry.get("presented") or {}).get("note") == "Walk right.",
        shown=shown.get("error") or shown.get("studio"),
    )


def cover(x, y):
    return [(24, 40, 80, 255), (240, 200, 80, 255), (120, 200, 120, 255)][(x // 16 + y // 16) % 3]


@step("GP10", "Golden path, only the recording on the current ROM qualifies as a finish run")
def verify_finish(check, root, played, finish):
    _, refused = finish_run.read_run(root, played["recording"])
    run, why = finish_run.read_run(root, finish)
    check(
        "another ROM" in (refused or "")
        and not why
        and run.get("outcome") == "passed"
        and Path(run["recordingPath"]) == Path(finish).resolve(),
        earlier=refused,
        verified=why or run,
    )
