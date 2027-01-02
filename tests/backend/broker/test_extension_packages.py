"""From the same choice Desktop makes to the exact bytes its player loads."""

import json
from pathlib import Path
import shutil
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import urlopen

from backend.broker.broker import Denied
from backend.build.gateway import build_rpcs
from backend.hermes import host, scope
from backend.library import shelf
from backend.player import rpcs, server
from backend.system import engine_api, engines, extensions, paths
from tests.backend.broker.test_new_game_kind import BrokerCase


class InstalledGame(BrokerCase):
    def setUp(self):
        super().setUp()
        from backend.system import official_engines

        official_engines.choose([])
        self.broker.node = shutil.which("node")
        self.source = Path(shutil.copytree(paths.PLUGIN_ROOT / "sdk/templates/arcade", self.home.base / "source"))
        self.release = self.install()
        self.start = build_rpcs.rpc_build(self.ctx)
        self.request = {"action": "start", "stored": "arcade", "engineRelease": self.release.pin()}

    def install(self):
        package = extensions.from_folder(self.source)
        return extensions.install(package.encode()).components[1].release

    def invoke(self, operation, **inputs):
        reply = self.broker.call(
            {
                "conversation": "arcade",
                "origin": {"studio": True},
                "tool": "engine_call",
                "arguments": {"operation": operation, "inputs": inputs},
            }
        )
        self.assertEqual(reply["engineRelease"], self.release.pin())
        return reply["result"]["structuredContent"]

    def test_only_installed_releases_and_no_retargeting(self):
        self.assertEqual(engines.choices(engines.HERMRETRO)[-1], {"name": "Arcade", "pin": self.release.pin()})
        for pin in ({}, engine_api.ORIGINAL.pin(), {**self.release.pin(), "contract": "0" * 64}):
            self.assertFalse(self.start({**self.request, "engineRelease": pin})["ok"])
        self.assertFalse(self.start({**self.request, "plan": True})["ok"])
        self.assertTrue(self.start(self.request)["ok"])
        spec = self.source / "engine.json"
        old = json.loads(spec.read_text())
        old["version"] = "2.0.0"
        old["operations"][0]["name"] = "start_new"
        spec.write_text(json.dumps(old))
        latest = self.install()
        self.assertFalse(self.start({**self.request, "engineRelease": latest.pin()})["ok"])
        self.assertFalse(self.start({**self.request, "stored": "another"})["ok"])
        self.assertTrue(self.start({**self.request, "stored": "another", "engineRelease": latest.pin()})["ok"])
        self.assertEqual(scope.current("arcade", "arcade").release, self.release)
        self.assertEqual(scope.current("another", "another").release, latest)
        with self.assertRaises(Denied):
            self.invoke("start_new", title="One")
        with self.assertRaises(Denied):
            self.call("arcade", "rom_build")
        self.invoke("create_game", title="One")
        self.invoke("build_game")

    def test_verified_playback_and_stale_urls(self):
        self.assertTrue(self.start(self.request)["ok"])
        self.invoke("create_game", title="Rain")
        self.invoke("set_speed", speed=4)
        output = self.invoke("build_game")["artifacts"][0]
        _, entry = host.registry().binding_for(host.profile_identity(), ["arcade"])
        root = Path(entry["projectRoot"])
        identifier = entry["id"]
        game = shelf.describe(entry, identifier, root, lambda _: None)
        self.assertEqual(game["state"], "ready")
        self.assertTrue(game["webExport"])
        self.assertIsNone(game["rom"])
        srv = server.PlayerServer(lambda _: root, lambda _: host.registry().get(identifier)["lastBuild"])
        self.addCleanup(srv.close)
        self.enterContext(patch.object(server, "get_server", return_value=srv))
        player = rpcs.rpc_player(self.ctx)
        response = player({"id": identifier})
        self.assertEqual(response["player"], output["player"])
        with urlopen(response["url"], timeout=5) as http:
            self.assertIn("connect-src 'none'", http.headers["Content-Security-Policy"])
            body = http.read()
            self.assertIn(b"<canvas", body)
            self.assertNotIn(b"function createPlayer", body)
        artifact = root / output["path"]
        artifact.write_bytes(b"changed")
        self.assertFalse(player({"id": identifier})["ok"])
        with self.assertRaises(HTTPError) as stale:
            urlopen(response["url"], timeout=5)
        stale.exception.close()
        self.assertEqual(stale.exception.code, 409)
        self.invoke("build_game")
        self.invoke("set_speed", speed=2)
        self.assertFalse(player({"id": identifier})["ok"])
