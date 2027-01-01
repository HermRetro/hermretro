"""Manual integration check with a local Chromatic release and the development toolchain."""

from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import shutil
import unittest
from unittest.mock import patch

from backend.broker.lane import Denied, LaneManager
from backend.build.gateway import build_rpcs
from backend.hermes import host
from backend.system import engines, flags, paths
from tests.backend.broker.test_new_game_kind import BrokerCase


class EnginePair(BrokerCase):
    def test_both_workers(self):
        self.broker.node = shutil.which("node")
        self.broker.lanes.new_engine = LaneManager.new_engine.__get__(self.broker.lanes)
        setup = Path(os.environ.get("XDG_CACHE_HOME", Path.home() / ".cache")) / "hermretro-dev/deps/toolchain"
        self.enterContext(patch.dict(os.environ, GB_STUDIO_SETUP_ROOT=str(setup.resolve())))
        profile = host.profile_identity()
        lanes = {}

        def call(chat, tool, **args):
            response = self.broker.call(dict(conversation=chat, tool=tool, arguments=args, origin={"studio": True}))
            result = response["result"]
            data = result.get("structuredContent", {})
            self.assertTrue(
                response["ok"] and not result.get("isError") and data.get("success") is not False, str(result)[:1100]
            )
            return data

        for chat, template in ((engines.ORIGINAL, "starter"), (engines.HERMRETRO_V3, "c")):
            self.selection.return_value = flags.Selection(engine=chat)
            self.assertTrue(build_rpcs.rpc_build(self.ctx)({"action": "start", "stored": chat})["ok"])
            lane = self.broker.lanes.lane_for((profile, chat), True)
            lanes[chat] = lane
            self.addCleanup(lambda worker=lane: worker.engine and worker.engine.close())
            root = paths.games_dir(create=True) / chat
            call(chat, "project_create", name="Garden", template=template, destinationPath=str(root), select=True)
            self.assertEqual(lane.release, engines.of(chat).release)
            self.assertEqual(Path(lane.selected_root), root)
            if chat == engines.HERMRETRO_V3:
                self.assertEqual(json.loads((root / "gbdk.json").read_text())["hermretro"], 3)

        self.assertEqual(len({lane.engine.pid for lane in lanes.values()}), 2)

        def play(chat, forbidden):
            lane = lanes[chat]
            root = Path(lane.selected_root)
            with self.assertRaises(Denied):
                call(chat, forbidden)
            call(chat, "project_inspect")
            options = {"pocket": True} if chat == engines.HERMRETRO_V3 else {}
            build = call(chat, "rom_build", **options)
            entry = host.registry().binding_for(profile, [chat])[1]
            self.assertEqual(entry["engineRelease"], engines.of(chat).release.pin())
            self.assertEqual(entry["lastBuild"]["engineRelease"], entry["engineRelease"])
            artifact = entry["lastBuild"]["artifacts"][0]
            self.assertEqual(artifact["sha256"], entry["lastBuild"]["sha256"])
            artifacts = entry["lastBuild"]["artifacts"]
            if options:
                self.assertTrue(build["pocket"]["success"], build["pocket"])
                self.assertEqual(artifacts[1]["platform"], "analogue-pocket")
            print(chat, artifacts, flush=True)
            call(chat, "emulator_run", romPath=build["outputPath"])
            call(chat, "emulator_step", buttons=["right"], frames=20)
            call(chat, "emulator_close")
            identity = json.loads((root / "game.json").read_text())["builtWith"]["engine"]
            self.assertEqual(identity, f"{lane.release.id}@{lane.release.version}")
            previous = lane.engine
            previous.close()
            call(chat, "project_inspect")
            self.assertIsNot(lane.engine, previous)
            self.assertEqual(Path(lane.selected_root), root)
            self.assertEqual(lane.release, engines.of(chat).release)

        with ThreadPoolExecutor(max_workers=2) as pool:
            studio = pool.submit(play, engines.ORIGINAL, "c_check")
            native = pool.submit(play, engines.HERMRETRO_V3, "scene_create")
            studio.result()
            native.result()


if __name__ == "__main__":
    unittest.main()
