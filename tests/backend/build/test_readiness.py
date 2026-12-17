"""New Game checks tools before opening a conversation, independently of existing edits."""

import unittest
from unittest import mock

from backend.build.gateway import build_rpcs
from backend.hermes import host
from backend.system import paths
from tests.support import isolated_home


class Readiness(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.install = self.enterContext(mock.patch.object(build_rpcs.hermes_api, "wait_for_plugin_install"))
        self.install.return_value = (True, True)
        self.broker = self.enterContext(mock.patch.object(host, "ensure_broker"))
        self.request = self.broker.return_value.__enter__.return_value.request
        self.tasks = {"projectBuild": {"ready": True}, "cBuild": {"ready": True}}
        self.components = [
            {"id": key, "status": "ready", "probeStatus": "pass"}
            for key in ("cli", "gbdk", "python", "pyboy", "pillow")
        ]
        report = {"tasks": self.tasks, "components": self.components}
        self.request.return_value = {"ok": True, "result": {"structuredContent": report}}

    def prepare(self, custom=False, new=True):
        ctx = mock.Mock(get_config=lambda key, default=None: custom and key == "flag_custom_games")
        return build_rpcs.rpc_build(ctx)({"action": "prepare", "newGame": new})

    def test_first_edit_and_installer_timeout_never_run_doctor(self):
        self.assertEqual(self.prepare(new=False), {"ok": True, "waited": True})
        self.install.return_value = (False, True)
        self.assertEqual(self.prepare()["code"], "INSTALLING")
        self.broker.assert_not_called()

    def test_writable_project_location_and_setup_probes(self):
        self.assertEqual(self.prepare(), {"ok": True, "waited": True})
        self.request.assert_called_once_with({"op": "doctor", "probe": True})
        self.assertEqual(list(paths.games_dir().iterdir()), [])

    def test_invalid_project_parent(self):
        folder = paths.games_dir()
        folder.parent.mkdir(parents=True, exist_ok=True)
        folder.touch()
        self.assertEqual(self.prepare()["code"], "PROJECT_LOCATION")
        self.broker.assert_not_called()

    def test_direct_compiler_limit_is_specific_to_c(self):
        problem = {"ready": False, "code": "TOOLCHAIN_PATH_TOO_LONG", "error": "Choose a shorter path."}
        self.tasks["cBuild"] = problem
        self.assertTrue(self.prepare()["ok"])
        self.assertEqual(self.prepare(custom=True), {"ok": False, "code": problem["code"], "error": problem["error"]})

    def test_c_does_not_require_studio_cli(self):
        self.tasks["projectBuild"]["ready"] = False
        self.components.pop(0)
        self.assertTrue(self.prepare(custom=True)["ok"])
        self.assertEqual(self.prepare()["code"], "TOOLS_UNAVAILABLE")

    def test_missing_graphics_dependency_fails_build_metadata_despite_version_probe(self):
        self.tasks["cBuild"]["ready"] = False
        self.assertEqual(self.prepare(custom=True)["code"], "TOOLS_UNAVAILABLE")

    def test_failed_compiler_and_emulator_probes(self):
        for item in self.components:
            with self.subTest(component=item["id"]), mock.patch.dict(item, probeStatus="fail"):
                self.assertEqual(self.prepare()["code"], "TOOLS_UNAVAILABLE")
                self.assertEqual(self.prepare(custom=True)["ok"], item["id"] == "cli")

    def test_unavailable_or_incomplete_doctor(self):
        self.request.return_value = {"ok": False, "denied": {"message": "Install in progress"}}
        self.assertEqual(self.prepare()["error"], "Install in progress")
        self.request.return_value = {"ok": True, "result": {}}
        self.assertEqual(self.prepare()["code"], "TOOLS_UNAVAILABLE")
