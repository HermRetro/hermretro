"""Guided previews use a private, pinned worker even when a game already has a live lane."""

import base64
import copy
import hashlib
import json
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

from backend import game
from backend.broker.lane import Denied, canonical_hash
from backend.build import plan_stages
from backend.install import install_build
from backend.system import engines, paths
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.support import isolated_home, make_c_game, make_rom, recorded_build


PINNED = json.loads(paths.PINNED_TOOLS.read_text())["tools"]


class PrivateWorker(EngineStub):
    fail = False

    def list_tools(self):
        return PINNED, []

    def call_tool(self, tool, arguments, timeout=None, meta=None):
        if tool != "rom_build":
            return super().call_tool(tool, arguments, timeout)
        self.calls.append((tool, arguments))
        self.build_meta = meta
        if self.fail:
            return {"isError": True}
        path = Path(arguments["outputPath"])
        value = int((self.root / "src/main.c").read_text().split()[2])
        path.parent.mkdir(exist_ok=True)
        path.write_bytes(make_rom(fill=value))
        return {
            "structuredContent": {"success": True, "outputPath": str(path), "rom": {"sha256": game.file_sha256(path)}},
            "_meta": {game.BUILD_SOURCES: game.freshness.source_digest(self.root)},
        }


class PrivateBuild(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.root = make_c_game(home.base)
        self.path = self.root / "src/main.c"
        self.source = b"#define PACE 1\nvoid main(void) {}\n"
        self.path.write_bytes(self.source)
        self.entry = {
            "projectRoot": str(self.root),
            "session": {"profile": "p", "storedId": "chat"},
            "lastBuild": recorded_build(self.root),
            "mode": "guided",
            **engines.snapshot(engines.SCRATCH),
        }
        plan_stages.begin(self.entry, "p")
        self.plan = self.entry["stages"]
        self.plan.update(review=2)
        self.request = {
            "op": "guided_variants",
            "profile": "p",
            "stored": "chat",
            "review": 2,
            "rom": self.entry["lastBuild"]["sha256"],
            "file": "src/main.c",
            "original": hashlib.sha256(self.source).hexdigest(),
            "settings": [{"PACE": 2}, {"PACE": 4}],
        }
        self.workers = []

        def new_engine(name, workspace=None):
            self.assertEqual(name, "chromatic-guided")
            self.assertTrue(workspace)
            work = Path(workspace)
            self.assertFalse(work.is_relative_to(self.root))
            self.assertFalse((work / "build").exists())
            self.assertEqual((work / "src/main.c").read_bytes(), self.source)
            worker = PrivateWorker(work)
            self.workers.append(worker)
            return worker

        data = {"games": {"abcdef012345": self.entry}, "pending": {}}
        self.broker = bare_broker(
            tools={tool["name"]: tool for tool in PINNED},
            games=SimpleNamespace(load=lambda: copy.deepcopy(data)),
            pinned_hash=canonical_hash(PINNED),
            new_engine=new_engine,
        )

        self.broker.node = "node"
        self.enterContext(
            mock.patch("backend.broker.original.start", side_effect=lambda node, root, name: new_engine(name, root))
        )

    def test_private_builds_honor_the_chats_engine_profile(self):
        for engine in engines.PROFILES:
            if engines.of(engine).format != "gbdk":
                continue
            with self.subTest(engine=engine), mock.patch.dict(self.entry, engines.snapshot(engine)):
                self.broker.control(self.request)
                meta = self.workers[-1].build_meta
                self.assertEqual(meta.get("hermretro/runtime"), engines.of(engine).runtime_version)
                self.assertEqual(
                    bool(meta.get("hermretro/modretro")),
                    engines.of(engine).native_chat and engines.of(engine).studio_metadata,
                )
                self.assertEqual(bool(meta.get("hermretro/playtests")), engines.of(engine).authoring_helpers)

    def test_private_build_rejects_a_different_inventory_even_if_the_default_accepts_it(self):
        with (
            mock.patch.dict(self.entry, engines.snapshot(engines.HERMRETRO_V3)),
            mock.patch.object(PrivateWorker, "list_tools", return_value=([], [])),
            mock.patch.object(self.broker, "pinned_hash", canonical_hash([])),
            self.assertRaises(Denied) as caught,
        ):
            self.broker.control(self.request)
        self.assertEqual(caught.exception.code, "ENGINE_PIN_MISMATCH")
        self.assertTrue(self.workers[0].closed)
        self.assertFalse(self.workers[0].calls)

    def test_parallel_settings_share_one_private_copy_and_cannot_move_the_game_lane(self):
        lane = self.broker.lanes.lane_for(("p", "chat"), True)
        lane.selected_root = str(self.root)
        lane.engine = EngineStub(self.root)
        original = copy.deepcopy(self.entry)
        result = self.broker.control(self.request)
        self.assertEqual(len(self.workers), 1)
        worker = self.workers[0]
        self.assertEqual([op for op, _ in worker.calls], ["project_select", "rom_build", "rom_build"])
        self.assertEqual(
            [base64.b64decode(content) for content in result["roms"]], [make_rom(fill=2), make_rom(fill=4)]
        )
        self.assertTrue(worker.closed)
        self.assertFalse(worker.root.exists())
        self.assertEqual(lane.engine.calls, [])
        self.assertFalse(lane.engine.closed)
        self.assertEqual(lane.selected_root, str(self.root))
        self.assertEqual(self.path.read_bytes(), self.source)
        self.assertEqual((self.root / "build/game.gbc").read_bytes(), make_rom())
        self.assertEqual(self.entry, original)

    def test_unapproved_or_mismatched_requests_never_start_a_worker(self):
        for change in [
            {"profile": "other"},
            {"stored": "else"},
            {"review": 1},
            {"original": "old"},
            {"rom": "old"},
            {"file": "src/../src/main.c"},
            {"file": "/private.c"},
            {"settings": []},
            {"settings": [{"PACE": 1}] * 4},
            {"settings": [{"OTHER": 3}]},
            {"settings": [{"PACE": "3"}]},
        ]:
            with self.subTest(change=change), self.assertRaises(Denied):
                self.broker.control({**self.request, **change})
        for change in [
            {"held": True},
            {"live": False, "approved": []},
            {"finish": True},
            {"closed": True},
            {"guided": False},
        ]:
            with self.subTest(change=change), mock.patch.dict(self.plan, change), self.assertRaises(Denied):
                self.broker.control(self.request)
        with mock.patch.object(install_build, "allowed", return_value=False), self.assertRaises(Denied):
            self.broker.control(self.request)
        with mock.patch.dict(self.entry, engine=engines.MODRETRO), self.assertRaises(Denied):
            self.broker.control(self.request)
        self.path.write_bytes(self.source + b"// another author\n")
        with self.assertRaises(Denied):
            self.broker.control(self.request)
        self.assertEqual(self.workers, [])

    def test_pin_or_compile_failure_disposes_of_worker_and_leaves_live_sources_and_rom_alone(self):
        with mock.patch.object(self.broker, "pinned_hash", "changed"), self.assertRaises(Denied) as caught:
            self.broker.control(self.request)
        self.assertEqual(caught.exception.code, "ENGINE_PIN_MISMATCH")
        self.assertEqual(self.workers[0].calls, [])
        with mock.patch.object(PrivateWorker, "fail", True), self.assertRaises(Denied) as caught:
            self.broker.control(self.request)
        self.assertEqual(caught.exception.code, "PREVIEW_UNAVAILABLE")
        for worker in self.workers:
            self.assertTrue(worker.closed)
            self.assertFalse(worker.root.exists())
        self.assertEqual(self.path.read_bytes(), self.source)
        self.assertEqual((self.root / "build/game.gbc").read_bytes(), make_rom())

    def test_revision_must_still_belong_to_chat_after_the_private_build(self):
        original = PrivateWorker.call_tool

        def concurrent(worker, tool, *args, **kwargs):
            if tool == "rom_build":
                self.plan["review"] += 1
            return original(worker, tool, *args, **kwargs)

        with mock.patch.object(PrivateWorker, "call_tool", concurrent), self.assertRaises(Denied):
            self.broker.control(self.request)
        self.assertTrue(self.workers[0].closed)
        self.assertFalse(self.workers[0].root.exists())
        self.assertEqual(self.path.read_bytes(), self.source)
