"""Helper execution must not turn a project into a host shell."""

import json
import os
import socket
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

from backend.build import plan_stages
from backend.hermes import host
from backend.library.gateway import project_script
from backend.system import script_runner
from tests.support import isolated_home, make_library_game


class Helpers(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(patch.object(host, "profile_identity", return_value="studio"))
        self.identifier, self.root = make_library_game(self.home, "Offline", c=True, chat="owner")
        self.script = self.root / "scratch" / "draw.py"
        self.script.parent.mkdir(exist_ok=True)
        self.script.write_text("print('helper')")

    def helper(self, path="scratch/draw.py", session="owner"):
        return json.loads(project_script.handle({"script": path}, session_id=session))

    def test_framework_python_needs_its_library_and_app_without_other_executables(self):
        prefix = self.home.base / "Python.framework/Versions/3.14"
        stub = prefix / "bin/python"
        runtime = [prefix / "lib"]
        self.assertEqual(script_runner._mac_python(stub, prefix, runtime), stub)
        app = prefix / "Resources/Python.app/Contents/MacOS/Python"
        app.parent.mkdir(parents=True)
        app.touch()
        (prefix / "Python").touch()
        self.assertEqual(script_runner._mac_python(stub, prefix, runtime), app)
        self.assertIn(prefix / "Python", runtime)
        self.assertFalse(any(stub.is_relative_to(path) for path in runtime))

    def test_missing_sandbox_never_runs_on_host(self):
        with (
            patch.object(script_runner, "_linux", side_effect=OSError("unavailable")),
            patch.object(script_runner, "_mac", side_effect=OSError("unavailable")),
            patch.object(script_runner.subprocess, "run") as execute,
        ):
            self.assertIn("unavailable", self.helper()["error"])
            execute.assert_not_called()

    def test_foreign_linked_and_unbound_files_are_refused(self):
        with patch.object(script_runner, "run") as run:
            for bad in ("/tmp/code.py", str(self.script), "scratch/../art/code.py", "src/main.c"):
                self.assertIn("error", self.helper(bad))
            self.assertIn("error", self.helper(session="other"))
            (self.root / "src/link").symlink_to(self.home.base)
            self.assertIn("error", self.helper())
            run.assert_not_called()

    def test_no_write_back_after_rebinding_or_on_script_failure(self):
        source = self.root / "src/main.c"
        original = source.read_text()

        def revoke(work, *_args):
            (work / "src/main.c").write_text("stale")
            host.registry().unbind(self.identifier, "owner", "studio")
            return 0, ""

        with patch.object(script_runner, "run", side_effect=revoke):
            self.assertIn("error", self.helper())
        self.assertEqual(source.read_text(), original)

    def test_a_drawing_survives_an_approval_and_leaves_a_played_level_alone(self):
        def held(shown):
            with host.registry().locked():
                data = host.registry().load()
                stages = {"guided": True, "approved": ["brief", "style", "art"], "held": True, "shown": shown}
                data["games"][self.identifier].update(stages=stages, mode="guided", initialPlan=True)
                host.registry().save(data)

        def draw(folder, approve=False):
            def run(work, *_args):
                (work / folder).mkdir(exist_ok=True)
                (work / folder / "map.png").write_bytes(b"map")
                if approve:
                    held("levels")
                return 0, ""

            held("level")
            with patch.object(script_runner, "run", side_effect=run):
                return self.helper()

        self.assertEqual(draw("src")["error"], plan_stages.KEPT)
        self.assertFalse((self.root / "src/map.png").exists())
        self.assertEqual(draw("art")["changed"], ["art/map.png"])
        self.assertEqual(draw("docs", approve=True)["changed"], ["docs/map.png"])

    def test_reject_link_outputs_and_concurrent_edits(self):
        def linked(work, *_args):
            (work / "src/new").symlink_to(self.home.base)
            return 0, ""

        def stale(work, *_args):
            (work / "src/main.c").write_text("script")
            (self.root / "src/main.c").write_text("user")
            return 0, ""

        for run in (linked, stale):
            with patch.object(script_runner, "run", side_effect=run):
                self.assertIn("error", self.helper())
        self.assertEqual((self.root / "src/main.c").read_text(), "user")

    def test_real_platform_sandbox_cannot_read_host_or_write_managed_files(self):
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        listener = self.enterContext(socket.socket())
        listener.bind(("127.0.0.1", 0))
        listener.listen()
        secret = self.home.base / "outside.txt"
        secret.write_text("host")
        self.script.write_text(f"""import os, socket
from pathlib import Path
assert not os.environ.get('HERMRETRO_TEST_SENTINEL')
assert Path("/").is_dir()
try:
    Path({str(secret)!r}).read_bytes()
except (FileNotFoundError, PermissionError):
    pass
else:
    raise AssertionError("host file")
try:
    Path({str(secret)!r}).write_text("changed")
except (FileNotFoundError, PermissionError):
    pass
else:
    raise AssertionError("host write")
assert not Path("gbdk.json").exists()
assert not Path(".hermretro").exists()
try:
    socket.create_connection({listener.getsockname()!r}, timeout=1)
except OSError:
    pass
else:
    raise AssertionError("host network")
Path("src/result.h").write_text("made")
Path("game.json").write_text("untrusted")
print("done")
""")
        with patch.dict(os.environ, {"HERMRETRO_TEST_SENTINEL": "hidden"}):
            result = self.helper()
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertTrue(result.get("ok"), result)
        self.assertEqual(secret.read_text(), "host")
        self.assertEqual(result["changed"], ["src/result.h"])
        self.assertEqual((self.root / "src/result.h").read_text(), "made")
        self.assertFalse((self.root / "game.json").exists())
        self.script.write_text('from pathlib import Path\nPath("src/result.h").write_text("bad")\nraise SystemExit(2)')
        self.assertIn("error", self.helper())
        self.assertEqual((self.root / "src/result.h").read_text(), "made")
