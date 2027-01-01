"""V2 has one bounded art entrypoint. Other scripts never propagate deletions."""

import hashlib
import importlib.util
import json
import shutil
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

from backend.hermes import host
from backend.library import project_scripts
from backend.library.gateway import project_script
from backend.system import engines, paths, script_runner
from tests.support import isolated_home, make_library_game


class Conversion(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(patch.object(host, "profile_identity", return_value="studio"))
        self.identifier, self.root = make_library_game(self.home, "V2", built=False, c=True, chat="owner")
        self.choose(engines.HERMRETRO_V2)
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v2", self.root, dirs_exist_ok=True)
        self.baked = self.root / "src/baked"
        self.generator = self.root / "assets/art/make.py"
        self.index = self.baked / "index.json"
        self.old = self.baked / "art_old.c"

    def choose(self, engine):
        with host.registry().locked():
            data = host.registry().load()
            data["games"][self.identifier].update(engines.snapshot(engine))
            host.registry().save(data)

    def helper(self, name="assets/art/make.py"):
        return json.loads(project_script.handle({"script": name}, session_id="owner"))

    def seed(self, data=project_scripts.GENERATED + b"int background;"):
        self.old.write_bytes(data)
        index = json.loads(self.index.read_text())
        index["outputs"][self.old.name] = hashlib.sha256(data).hexdigest()
        self.index.write_text(json.dumps(index))

    def test_only_a_bound_v2_chat_can_run_the_named_generator(self):
        with patch.object(script_runner, "run", return_value=(0, "done")) as run:
            for name in ("assets/art/kit.py", "assets/art/../art/make.py", "assets/make.py"):
                self.assertIn("error", self.helper(name))
            for engine in (engines.SCRATCH, engines.HERMRETRO):
                self.choose(engine)
                self.assertIn("error", self.helper())
            run.assert_not_called()
            self.choose(engines.HERMRETRO_V2)
            self.assertTrue(self.helper()["ok"])
            run.assert_called_once()

    def test_artwork_needs_the_matching_descriptor_before_running_and_publishing(self):
        descriptor = self.root / "gbdk.json"
        with patch.object(script_runner, "run") as runner:
            for value in ({}, {"hermretro": 1}, {"hermretro": "2"}, []):
                descriptor.write_text(json.dumps(value))
                self.assertIn("error", self.helper())
            runner.assert_not_called()
        descriptor.write_text('{"hermretro": 2}')
        original = self.baked / "art.h"
        before = original.read_bytes()

        def change_choice(work, *_):
            descriptor.write_text("{}")
            (work / "src/baked/art.h").write_text("changed")
            return 0, ""

        with patch.object(script_runner, "run", side_effect=change_choice) as runner:
            self.assertIn("error", self.helper())
            runner.assert_called_once()
        self.assertEqual(original.read_bytes(), before)

    def test_an_old_generated_output_can_be_retired_but_hand_edits_stay(self):
        def convert(work, *_):
            old = work / "src/baked/art_old.c"
            old.unlink()
            path = old.with_name("index.json")
            index = json.loads(path.read_text())
            del index["outputs"][old.name]
            path.write_text(json.dumps(index))
            (work / "src/main.c").unlink()
            return 0, ""

        with patch.object(script_runner, "run", side_effect=convert):
            self.seed(b"hand-written")
            self.assertIn("error", self.helper())
            self.assertEqual(self.old.read_bytes(), b"hand-written")
            self.seed()
            self.old.write_text("keep")
            self.assertIn("error", self.helper())
            self.assertEqual(self.old.read_text(), "keep")
            self.seed()
            self.assertTrue(self.helper()["ok"])
            self.assertFalse(self.old.exists())
            self.assertTrue((self.root / "src/main.c").is_file())

    def test_the_index_cannot_grant_an_unrelated_deletion(self):
        def malicious(work, *_):
            (work / "src/main.c").unlink()
            (work / "src/baked/index.json").write_text('{"outputs": {}}')
            return 0, ""

        target = self.root / "src/main.c"
        before = target.read_bytes()
        self.index.write_text(json.dumps({"outputs": {"../main.c": hashlib.sha256(before).hexdigest()}}))
        with patch.object(script_runner, "run", side_effect=malicious):
            self.assertIn("error", self.helper())
        self.assertEqual(target.read_bytes(), before)

    def test_the_generator_can_import_pillow_without_reading_its_neighbours(self):
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        # A virtual environment's package directory is outside the base Python runtime.
        packages = self.home.base / "site-packages"
        pillow = packages / "PIL"
        pillow.mkdir(parents=True)
        init = pillow / "__init__.py"
        init.write_text("from . import Image\n")
        (pillow / "Image.py").write_text("label = 'isolated image'\n")
        (packages / "neighbour.py").write_text("label = 'other package'\n")
        self.generator.write_text("""from PIL import Image
print(Image.label)
try:
    import neighbour
except ImportError:
    pass
else:
    raise AssertionError("Another installed package was visible")
""")
        spec = importlib.util.spec_from_file_location("PIL", init)
        find = importlib.util.find_spec
        with patch.object(importlib.util, "find_spec", lambda name: spec if name == "PIL" else find(name)):
            result = self.helper()
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("User namespaces unavailable")
        self.assertTrue(result.get("ok"), result)
        self.assertEqual(result["output"].strip(), "isolated image")

    def test_real_sandbox_regenerates_the_art_index_and_keeps_unrelated_sources(self):
        if not importlib.util.find_spec("PIL"):
            self.skipTest("Pillow unavailable")
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.seed()
        keep = self.root / "src/art_original.c"
        keep.write_text("int mine;")
        self.generator.write_text(self.generator.read_text() + "\n# amended input\n")
        result = self.helper()
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertTrue(result.get("ok"), result)
        self.assertFalse(self.old.exists())
        self.assertEqual(keep.read_text(), "int mine;")
        record = json.loads(self.index.read_text())
        self.assertEqual(
            record["inputs"]["assets/art/make.py"], hashlib.sha256(self.generator.read_bytes()).hexdigest()
        )
        self.assertEqual(record["preview"], hashlib.sha256((self.root / "assets/preview.png").read_bytes()).hexdigest())
        for name, digest in record["outputs"].items():
            self.assertEqual(hashlib.sha256((self.baked / name).read_bytes()).hexdigest(), digest)
