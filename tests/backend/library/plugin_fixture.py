"""Isolated games bound to the V3 component and conversion handlers."""

import importlib.util
import json
import sys
import unittest
from pathlib import Path

from tests.engine_fixture import ENGINE
from backend.hermes import host
from backend.system import paths
from unittest.mock import patch
from backend.library.gateway import component_tools, project_script
from backend.system import engines
from tests.support import isolated_home, make_c_game


class ComponentCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(patch.object(paths, "ENGINE_ROOT", ENGINE))
        self.games = host.registry()
        self.one = self.create("one")
        self.two = self.create("two")

    def create(self, chat):
        root = make_c_game(self.home.base, chat)
        (root / "gbdk.json").write_text('{"hermretro":3,"saveKiB":8}')
        record = self.games.upsert(str(root), engine=engines.HERMRETRO)
        self.games.bind(record["id"], chat, host.profile_identity())
        return root

    def call(self, action, chat="one", ok=True, **args):
        result = json.loads(component_tools.handle(action, args, session_id=chat))
        self.assertEqual(result.get("ok"), ok, result)
        return result

    def convert(self, *args):
        if not importlib.util.find_spec("PIL"):
            self.skipTest("Pillow unavailable")
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        request = {"script": "assets/art/make.py", "args": list(args)}
        result = json.loads(project_script.handle(request, session_id="one"))
        error = result.get("error", "")
        if "bwrap:" in error and "permitted" in error:
            self.skipTest("host disabled user namespaces")
        return result
