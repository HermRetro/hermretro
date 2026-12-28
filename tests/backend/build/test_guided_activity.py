"""Game activity must reach the player even without a task list."""

import json
import time
import unittest

from backend.broker.lane import Denied, Lane
from backend.build.gateway import event_examples
from backend.build.gateway.hooks import guard_plan_stage
from tests.backend.broker.bare import EngineStub, bare_broker
from backend.system import engines
from backend.hermes import contracts, results
from tests.backend.build.test_plan_previews import LINES, image
from tests.backend.build.test_plan_stages import CHAT, PROFILE, PlanFixture, png
from tests.support import make_c_game, make_rom, record_build, write_web_manifest


class GuidedActivity(PlanFixture, unittest.TestCase):
    live = True
    legacy = False

    def setUp(self):
        super().setUp()
        self.create_project()

    def change(self, **args):
        return self.build(
            {"action": "preferences", "stored": CHAT, "review": self.plan()["review"], "skip": [], **args}
        )

    def observe(self, tool, result=None, args=None, failed=False):
        return self.registry.observe(
            tool, args or {}, result or {}, failed, profile=PROFILE, conversation_id=CHAT, lane_root=str(self.root)
        )

    def test_direction_before_expanding_without_progress(self):
        self.observe("scene_create", failed=True)
        self.assertIsNone(self.blocked("chromatic_scene_create"))
        self.observe("scene_create")
        self.assertIn("major", self.blocked("chromatic_scene_create"))
        for tool in ("script_edit", "scene_update", "emulator_step", "rom_build", "project_script"):
            self.assertIsNone(self.blocked("chromatic_" + tool))
        self.assertTrue(self.ask("Opening line?", topics=["Voice"])["ok"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertIsNone(self.blocked("chromatic_scene_create"))
        self.assertIn("playtest", self.blocked("chromatic_build_report"))

    def test_reserved_ending_survives_an_alias_and_respects_delegation(self):
        self.assertTrue(self.change(topics=["Ending"])["ok"])
        self.assertTrue(self.ask("What happens?", topics=["Final scene"])["ok"])
        self.assertTrue(self.answer(0)["ok"])
        self.assertFalse(self.plan()["openTopics"])
        self.assertEqual(self.ask("Try again?", topics=["Finale"])["code"], "SETTLED")
        self.change(topics=["Game name"])
        self.change(topics=[])
        self.assertEqual(self.ask("Title?", topics=["Name"])["code"], "DELEGATED")

    def test_media_cannot_be_downgraded_by_rewording(self):
        for topic in ("Cover art", "Start screen", "Level design", "Art style", "Driving style", "Gameplay"):
            with self.subTest(topic=topic):
                self.assertEqual(self.ask("What?", topics=[topic])["code"], "INVALID")
                self.assertEqual(self.ask("What?", kind="text", topics=[topic])["code"], "INVALID")
        self.assertEqual(self.ask("Which?", kind="visual", topics=["Kelp beds"])["code"], "INVALID")
        self.assertTrue(
            self.ask("Who?", kind="text", topics=["Captain"], bases=["lines"], choices=[[v] for v in LINES])["ok"]
        )

    def test_mechanics_need_motion_and_writing_can_use_character_dialogue(self):
        for base in ("", "play:10:1", "tune:10:1 src/game.h SPEED Right:20"):
            reply = self.ask("What makes a dive tense?", topics=["Dive tension"], bases=[base], choices=[LINES])
            self.assertIn("clips", reply["error"])
        self.assertTrue(self.ask("Who speaks?", topics=["Character dialogue"])["ok"])

    def test_actual_scene_names_trigger_major_decisions_after_the_first_answer(self):
        self.assertTrue(self.ask("First words?", topics=["Voice"])["ok"])
        self.answer(1)
        self.observe("scene_create")

        def adding(name):
            return guard_plan_stage(
                "chromatic_scene_create", conversation_id=CHAT, session_id=CHAT, args={"name": name}
            )

        self.assertIn("layout", adding("Course 2")["message"])
        self.assertIsNone(adding("Intro"))
        self.change(topics=["Ending"])
        self.assertIn("Reserved", adding("Final scene")["message"])
        self.change(topics=["Level design"])
        self.change(topics=[])
        self.assertIsNone(adding("Course 2"))

    def test_filenames_cannot_block_a_build_or_delivery_even_with_saved_hints(self):
        self.assertTrue(self.ask("First words?", topics=["Voice"])["ok"])
        self.answer(0)
        self.assertTrue(self.change(skip=["level"])["ok"])
        # Older records may already contain false alternatives such as hero_head and hero_body.
        with self.registry.locked():
            data = self.registry.load()
            data["games"][self.game]["stages"]["activity"]["ready"] = ["cast", "cover"]
            self.registry.save(data)
        self.assertIsNone(self.blocked("chromatic_rom_build"))
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.change(topics=["Cover art"])["ok"])
        self.assertIn("Cover art", self.blocked("chromatic_build_report"))
        self.assertTrue(self.change(topics=[], skip=["level"])["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_course_uses_the_picked_coordinates_without_a_second_generation(self):
        path = self.picture("cliffs.png", png(3))
        self.assertTrue(self.change(topics=["Course design"])["ok"])
        picks = ["Fast|Long straight|8,12 140,36", "Weave|Tight turns|8,12 32,74 90,52 140,36"]

        def ask(options):
            return self.ask("First course?", topics=["Course design"], bases=["path:" + path], choices=[options])

        self.assertEqual(ask([picks[0], "Bad|Off map|8,12 160,144"])["code"], "INVALID")
        reply = ask(picks)
        self.assertTrue(reply["ok"], reply)
        options = self.plan()["choices"][0]
        self.assertNotEqual(image(options[0]), image(options[1]))
        self.assertNotIn("geometry", str(options))
        self.assertTrue(self.answer(1)["ok"])
        files = list((self.root / "art/guided").glob("*.json"))
        self.assertEqual(len(files), 1)
        self.assertEqual(json.loads(files[0].read_text())["points"], [[8, 12], [32, 74], [90, 52], [140, 36]])
        self.assertIn(files[0].name, self.turn())
        self.assertNotIn("base64", self.turn())
        self.assertFalse(self.plan()["openTopics"])

    def build_rom(self):
        (self.root / "build/game.gbc").write_bytes(make_rom())
        (self.root / "build/web/rom/game.gbc").write_bytes(make_rom())
        write_web_manifest(self.root / "build/web")
        entry = record_build(self.root)
        self.registry.upsert(str(self.root), web_export=time.time())
        return entry["lastBuild"]["sha256"]

    def step(self, rom, frame="a", buttons="a:4", **fields):
        return self.observe(
            "emulator_step",
            dict(
                romSha256=rom,
                advancedFrames=4,
                genuineEmulatorFrames=True,
                samples=[{"sha256": frame * 64}],
                inputPressed=not buttons.startswith("-"),
                **fields,
            ),
            {"inputs": buttons},
        )

    def test_active_play_offers_exact_build_once_without_a_manual_present(self):
        rom = self.build_rom()
        self.step(rom, buttons="-:5")
        self.step(rom, "b")
        self.assertFalse(self.plan()["shown"], "unchanged starter")
        (self.root / "project/scene.gbsres").write_text('{"name":"Radio"}')
        rom = self.build_rom()
        self.assertIsNone(self.step(rom, buttons="-:6"))
        self.assertIsNone(self.step(rom))
        self.assertIsNone(self.step("wrong", "b"))
        self.assertIsNone(self.step(rom, "b", diverged=True))
        self.assertIsNone(self.step(rom, "b", "-:8"))
        self.assertFalse(self.plan()["shown"])
        self.assertIsNone(self.step(rom, "b"), "same as the latest idle display")
        self.assertIsNone(self.step(rom, "c", execution={"status": "known-partial"}))
        offered = self.step(rom, "c")
        self.assertTrue(offered["presentation"]["preview"])
        self.assertEqual(self.plan()["shown"], "level")
        self.assertTrue(self.blocked("chromatic_scene_create"))
        self.assertTrue(self.approve("level")["ok"])
        self.assertIn("major", self.blocked("chromatic_build_report"))
        self.assertIsNone(self.step(rom, "c"))
        self.assertFalse(self.plan()["shown"])

    def test_requested_buttons_never_override_actual_route_input(self):
        (self.root / "project/scene.gbsres").write_text('{"name":"Intro"}')
        result = dict(
            romSha256=self.build_rom(),
            advancedFrames=6,
            genuineEmulatorFrames=True,
            samples=[{"sha256": "a" * 64}, {"sha256": "b" * 64}],
        )
        route = {"route": [{"inputs": "-:6"}, {"inputs": "start:2"}]}
        self.assertIsNone(self.observe("emulator_step", {**result, "inputPressed": False}, route))
        self.assertFalse(self.plan()["shown"])
        pressed = {**result, "inputPressed": True, "appliedButtons": []}
        self.assertTrue(self.observe("emulator_step", pressed, {"savedRoute": "intro"}))
        self.assertEqual(self.plan()["shown"], "level")

    def test_edits_require_current_rom_and_player_can_delegate(self):
        (self.root / "project/scene.gbsres").write_text('{"name":"Forest"}')
        rom = self.build_rom()
        self.step(rom)
        (self.root / "project/scene.gbsres").write_text('{"name":"Changed"}')
        self.assertIsNone(self.step(rom, "c"))
        self.assertTrue(self.change(skip=["level"])["ok"])
        self.build_rom()
        self.assertIsNone(self.step(rom, "d"))
        self.assertFalse(self.plan()["shown"])

    def broker(self, chat=CHAT):
        engine = EngineStub(self.root)
        engine.pid = 0
        lane = Lane((PROFILE, chat))
        lane.selected_root, lane.engine = str(self.root), engine
        broker = bare_broker(
            games=self.registry, tools={tool["name"]: tool for tool in contracts.pinned_tools()}, read_only=frozenset()
        )
        broker.lanes.by_owner[lane.owner] = lane
        broker.owner_of = lambda _request: lane.owner
        broker.lanes.ensure_engine = lambda _lane, **_options: engine
        broker.selection.select_bound_game = lambda _lane, _engine: None
        broker.lanes.acquire_writer = lambda _lane: None

        def call(tool, **args):
            return broker.call({"tool": tool, "arguments": args, "origin": {"studio": True}})

        return engine, call

    def test_sample_signal_reaches_the_agent_and_page(self):
        (self.root / "project/scene.gbsres").write_text('{"name":"Playable"}')
        rom = self.build_rom()
        engine, call = self.broker()

        def step(tool, args, meta, **_):
            self.assertTrue(meta["hermretro/guided"])
            return {
                "content": [],
                "_meta": {"hermretro/guided": {"inputPressed": True}},
                "structuredContent": {
                    "genuineEmulatorFrames": True,
                    "romSha256": rom,
                    "advancedFrames": 3,
                    "samples": [{"sha256": "a" * 64}, {"sha256": "b" * 64}],
                },
            }

        engine.call_tool = step
        reply = call("emulator_step", buttons=["a"], frames=3)
        payload = json.loads(results.encode(reply, "chromatic_emulator_step", None, False))
        self.assertTrue(payload["guidedPlaytest"])
        self.assertIn("wait", payload["nextStep"])
        self.assertEqual(self.plan()["shown"], "level")

    def test_default_c_steps_use_private_evidence_until_the_first_playtest(self):
        for profile in (engines.HERMRETRO, engines.HERMRETRO_V2, engines.SCRATCH):
            with self.subTest(engine=profile):
                self.check_compact_step(profile)

    def check_compact_step(self, profile):
        chat = f"compact-{profile}"
        self.assertTrue(self.build({"action": "start", "stored": chat, "plan": True})["ok"])
        with self.registry.locked():
            data = self.registry.load()
            data["pending"][chat].update(engines.snapshot(profile))
            self.registry.save(data)
        self.root = make_c_game(self.home.base, profile)
        self.registry.observe(
            "project_create",
            {"select": True, "template": "c"},
            {"projectRoot": str(self.root)},
            False,
            lane_root=None,
            conversation_id=chat,
            profile=PROFILE,
        )
        (self.root / "src/main.c").write_text("void main(void) { for (;;) {} }")
        rom = record_build(self.root)["lastBuild"]["sha256"]
        engine, call = self.broker(chat)
        requests = []

        def step(tool, args, meta, **_):
            self.assertNotIn("detail", args)
            requests.append(meta.get("hermretro/guided"))
            result = {"content": [], "structuredContent": {"samples": [{"frame": 4}], "advancedFrames": 4}}
            if requests[-1]:
                result["_meta"] = {
                    "hermretro/guided": {
                        "genuineEmulatorFrames": True,
                        "romSha256": rom,
                        "inputPressed": bool(args["buttons"]),
                        "samples": [{"sha256": ("b" if args["buttons"] else "a") * 64}],
                    }
                }
            return result

        engine.call_tool = step
        idle = call("emulator_step", buttons=[], frames=4)
        self.assertNotIn("guidedPlaytest", str(idle))
        reply = call("emulator_step", buttons=["a"], frames=4)
        self.assertEqual(requests, [True, True])
        self.assertNotIn("hermretro/guided", str(reply))
        payload = results.encode(reply, "chromatic_emulator_step", None, False)
        self.assertNotIn(rom, payload)
        self.assertNotIn("b" * 64, payload)
        self.assertTrue(json.loads(payload)["guidedPlaytest"])
        self.assertEqual(self.build({"action": "plan", "stored": chat})["plan"]["shown"], "level")

    def test_resource_patch_is_checked_before_worker_dispatch(self):
        engine, call = self.broker()

        def update(script):
            return call(
                "project_resource",
                resourcePath="project/scripts/puzzle.gbsres",
                expectedRevision="a" * 64,
                changes={"script": {"action": "update", "eventId": "e", "patch": {"args": {"script": script}}}},
            )

        with self.assertRaisesRegex(Denied, "GBVM"):
            update(r"; puzzle\nVM_UNLOCK\nVM_RET")
        self.assertFalse(engine.calls)
        code = "; puzzle\nVM_UNLOCK\nVM_RET"
        (self.root / "art").mkdir(exist_ok=True)
        (self.root / "art/toggle.gbvm").write_text(code)
        update("@art/toggle.gbvm")
        self.assertEqual(engine.calls[0][1]["changes"]["script"]["patch"]["args"]["script"], code)
        call("scene_create", name="Gatehouse")
        with self.assertRaisesRegex(Denied, "major"):
            call("scene_create", name="Clocktower")

    def test_gb_studio_reference_is_local_compact_and_typed(self):
        reply = self.call(event_examples.handle, {"events": ["SET_VALUE", "TEXT", "SWITCH_SCENE", "RESET_VARIABLES"]})
        self.assertLess(len(json.dumps(reply)), 1100)
        self.assertEqual(reply["events"][0]["example"]["args"]["value"], {"type": "number", "value": 0})
        self.assertIn(
            "EVENT_RESET_VARIABLES", str(self.call(event_examples.handle, {"events": ["EVENT_VARIABLES_RESET"]}))
        )
        self.assertEqual(self.call(event_examples.handle, {"events": []})["code"], "INVALID_ARGUMENTS")
