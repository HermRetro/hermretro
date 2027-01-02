"""Manual integration check with a local Chromatic release and the development toolchain."""

from concurrent.futures import ThreadPoolExecutor
from dataclasses import replace
import json
import os
from pathlib import Path
from types import SimpleNamespace
import shutil
import unittest
from unittest.mock import patch

from backend.broker.lane import Denied, LaneManager
from backend.build.gateway import build_rpcs
from backend.hermes import host
from backend.setup import engine_rpcs
from backend.system import engine_api, engines, flags, official_engines, paths
from tests.backend.broker.test_new_game_kind import BrokerCase


class EnginePair(BrokerCase):
    mock_original = False

    def setUp(self):
        super().setUp()
        if packages := os.environ.get("HERMRETRO_PAIR_PACKAGES"):
            self.enterContext(
                patch.dict(
                    os.environ, XDG_CACHE_HOME=str(Path(os.environ.get("XDG_CACHE_HOME", Path.home() / ".cache")))
                )
            )
            self.enterContext(patch.object(Path, "home", return_value=self.home.base))
            if packages == "github":
                self.install_releases()
            else:
                for name in ("modretro-engine.hre", "hermretro-engine.hre"):
                    official_engines.install((Path(packages) / name).read_bytes())
                official_engines.choose([engine_api.HERMRETRO.id, engine_api.ORIGINAL.id])

    def install_releases(self):
        rpc = engine_rpcs.rpc_engines(SimpleNamespace(profile_name="hermretro"))

        def request(action, **params):
            result = rpc({"action": action, **params})
            self.assertTrue(result["ok"], result)
            return result

        catalog = request("list")["official"]
        self.assertEqual(len(catalog), 2)
        for row in catalog:
            self.assertFalse(row["available"])
            key = row["pin"]["id"]
            digest = row["sha256"]
            token = None
            offset = 0
            while offset < row["bytes"]:
                part = request("download", id=key, sha256=digest, token=token)
                self.assertGreater(part["offset"], offset)
                self.assertEqual(part["size"], row["bytes"])
                offset, token = part["offset"], part["token"]
            self.assertEqual(request("install", token=token, sha256=digest)["added"], key)
            print("Verified release", key, digest, flush=True)
        ids = [row["pin"]["id"] for row in catalog]
        self.assertEqual(request("select", ids=ids)["selected"], ids)
        self.assertTrue(all(row["available"] for row in request("list")["official"]))

    def start_chat(self, chat, key):
        params = {"action": "start", "stored": chat}
        if os.environ.get("HERMRETRO_PAIR_PACKAGES"):
            params["engineRelease"] = engines.of(key).release.pin()
        answer = build_rpcs.rpc_build(self.ctx)(params)
        self.assertTrue(answer["ok"], answer)

    def test_both_workers(self):
        self.broker.node = shutil.which("node")
        self.broker.lanes.new_engine = LaneManager.new_engine.__get__(self.broker.lanes)
        setup = Path(os.environ.get("XDG_CACHE_HOME", Path.home() / ".cache")) / "hermretro-dev/deps/toolchain"
        setup = Path(os.environ.get("HERMRETRO_PAIR_TOOLCHAIN", setup))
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

        self.selection.return_value = flags.Selection(engine=engines.ORIGINAL)
        chat = "single-file"
        self.start_chat(chat, engines.ORIGINAL)
        entry = host.registry().binding_for(profile, [chat])[1]
        source = Path(entry["sourceWorkspace"]) / "main.c"
        source.parent.mkdir(parents=True)
        source.write_text("#include <gb/gb.h>\nvoid main(void) { while(1) wait_vbl_done(); }\n")
        lane = self.broker.lanes.lane_for((profile, chat), True)
        self.addCleanup(lambda: lane.engine and lane.engine.close())
        first = call(chat, "rom_build", sourcePath="main.c", colorMode="gbc")
        self.assertEqual(lane.release, engines.of(engines.ORIGINAL).release)
        lane.engine.close()
        again = call(chat, "rom_build")
        self.assertEqual(first["outputPath"], again["outputPath"])
        self.assertTrue(host.registry().binding_for(profile, [chat])[1]["lastBuild"]["artifacts"])
        call(chat, "emulator_run", romPath=again["outputPath"])
        call(chat, "emulator_step", buttons=["a"], frames=5)
        call(chat, "emulator_close")
        for chat, template in ((engines.ORIGINAL, "starter"), (engines.HERMRETRO, "c")):
            self.selection.return_value = flags.Selection(engine=chat)
            self.start_chat(chat, chat)
            lane = self.broker.lanes.lane_for((profile, chat), True)
            lanes[chat] = lane
            self.addCleanup(lambda worker=lane: worker.engine and worker.engine.close())
            root = paths.games_dir(create=True) / chat
            call(chat, "project_create", name="Garden", template=template, destinationPath=str(root), select=True)
            self.assertEqual(lane.release, engines.of(chat).release)
            self.assertEqual(Path(lane.selected_root), root)
            if chat == engines.HERMRETRO:
                self.assertEqual(json.loads((root / "gbdk.json").read_text())["hermretro"], 3)

        self.assertEqual(len({lane.engine.pid for lane in lanes.values()}), 2)

        def play(chat, forbidden):
            lane = lanes[chat]
            root = Path(lane.selected_root)
            with self.assertRaises(Denied):
                call(chat, forbidden)
            call(chat, "project_inspect")
            options = {"pocket": True} if chat == engines.HERMRETRO else {}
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
            native = pool.submit(play, engines.HERMRETRO, "scene_create")
            studio.result()
            native.result()

        # Simulate updating the bundled version, then restart from the old host receipt.
        chat = engines.HERMRETRO
        prior = lanes[chat].release
        lanes[chat].engine.close()
        newer = replace(prior, version="0.0.2", sha256="a" * 64)
        with (
            patch.object(engine_api, "HERMRETRO", newer),
            patch.object(engine_api, "CATALOG", engine_api.Registry(engine_api.ORIGINAL, newer)),
            patch.dict(engines.PROFILES, {chat: replace(engines.of(chat), release=newer)}),
        ):
            call(chat, "project_inspect")
            call(chat, "rom_build")
            self.assertEqual(lanes[chat].release, prior)
            self.assertEqual(host.registry().binding_for(profile, [chat])[1]["lastBuild"]["engineRelease"], prior.pin())


if __name__ == "__main__":
    unittest.main()
