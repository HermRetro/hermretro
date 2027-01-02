"""An installed catalog must stay out of unrelated agents and idle workers."""

import json
import shutil

from backend.hermes import catalog, host, scope
from backend.system import engines, extensions, official_engines, paths
from tests.backend.broker.test_new_game_kind import BrokerCase


class EngineInventory(BrokerCase):
    def test_doctor_before_engine_selection_reports_no_ready_tasks_without_a_worker(self):
        official_engines.choose([])
        answer = self.broker.control({"op": "doctor", "probe": True})
        self.assertTrue(answer["ok"])
        self.assertEqual(answer["result"]["structuredContent"], {"tasks": {}, "components": []})
        self.assertFalse(self.engines)

        official_engines.choose(list(official_engines.catalog()))
        self.broker.control({"op": "doctor"})
        self.assertEqual(self.engines[0].calls[0][0], "toolchain_doctor")
        self.assertTrue(self.engines[0].closed)

    def test_many_engines_share_one_player_and_expose_only_the_chosen_operations(self):
        official_engines.choose([])
        folder = shutil.copytree(paths.PLUGIN_ROOT / "sdk/templates/arcade", self.home.base / "sdk")
        manifest = folder / "engine.json"
        spec = json.loads(manifest.read_text())
        for number in range(100):
            spec["id"] = f"example.arcade{number}"
            spec["operations"][0]["name"] = f"create_game_{number}"
            manifest.write_text(json.dumps(spec))
            extensions.install(extensions.from_folder(folder).encode())

        choices = engines.choices("gbstudio")
        self.assertEqual(len(choices), 100)
        self.assertEqual(len(extensions.installed().players), 1)
        for number in (0, 49, 99):
            name = f"example.arcade{number}"
            self.broker.games.build_start(name, host.profile_identity(), kind=lambda name=name: name)
            policy = scope.current(name, name)
            schema = {"parameters": {"properties": {"operation": {}}}}
            tool = catalog._schema("chromatic_engine_call", schema, policy)
            self.assertEqual(tool["parameters"]["properties"]["operation"]["enum"], [f"create_game_{number}"])
            self.assertFalse(policy.visible("chromatic_rom_build"))
        self.assertFalse(self.broker.lanes.by_owner)
        self.assertFalse(self.engines)
