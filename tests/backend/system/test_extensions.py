"""Installed packages can introduce a platform without changing the studio catalog."""

import json
import shutil
import unittest
from unittest.mock import patch

from backend.system import engine_api, engines, extensions, paths
from tests.support import isolated_home


class Extensions(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.source = shutil.copytree(paths.PLUGIN_ROOT / "sdk/templates/arcade", self.home.base / "starter")

    def bundle(self):
        return extensions.from_folder(self.source).encode()

    def change(self, component, **updates):
        path = self.source / f"{component}.json"
        path.write_text(json.dumps({**json.loads(path.read_text()), **updates}))

    def test_player_declares_bounded_audio_save_and_controls(self):
        self.change("player", controls={"jump": ["Space", "Z"]}, audio=True, saveBytes=128)
        player = extensions.validate(self.bundle()).components[0].release
        self.assertEqual(player.controls, (("jump", (" ", "z")),))
        self.assertTrue(player.audio)
        self.assertEqual(player.save_bytes, 128)
        for invalid in (
            {"audio": 1},
            {"saveBytes": 65537},
            {"saveBytes": True},
            {"saveBytes": 0},
            {"controls": {"a": ["x"], "b": ["X"]}},
            {"controls": {"jump": ["Escape"]}},
        ):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                self.change("player", **{"audio": True, "saveBytes": 128, "controls": {}, **invalid})
                self.bundle()

    def test_independent_player_reuse_and_no_partial_install(self):
        first = self.bundle()
        self.assertEqual(first, self.bundle())
        package = extensions.validate(first)
        player, engine = [c.release for c in package.components]
        self.assertIsNone(engine_api.resolve(engine.pin()))
        self.assertEqual(engine.targets[0].player, player.identity)
        self.change(
            "engine",
            id="example.other",
            targets=[
                {"platform": "example.screen", "artifact": "level", "suffix": ".level", "player": player.identity.pin()}
            ],
        )
        (self.source / "player.json").rename(self.source / "skip-player.json")
        second = self.bundle()
        with self.assertRaisesRegex(ValueError, "Install player"):
            extensions.install(second)
        self.assertFalse(extensions.installed().players)
        (self.source / "engine.json").rename(self.source / "skip-engine.json")
        (self.source / "skip-player.json").rename(self.source / "player.json")
        extensions.install(self.bundle())
        self.assertEqual(extensions.installed().player(player.identity), player)
        self.assertEqual(dict(engine_api.catalog().portable), {})
        extensions.install(second)
        extensions.install(first)
        self.assertEqual(len(extensions.installed().players), 1)
        self.assertEqual(engine_api.resolve(engine.pin()), engine)
        self.assertEqual(engines.of("example.other").release.targets, engine.targets)

    def test_version_retention_and_immutable_identity(self):
        first = self.bundle()
        extensions.install(first)
        old = engines.snapshot("example.arcade")
        self.change("engine", name="Changed")
        with self.assertRaisesRegex(ValueError, "immutable"):
            extensions.install(self.bundle())
        self.change("engine", version="2.0")
        self.change("player", version="2.0")
        extensions.install(self.bundle())
        self.assertEqual(engines.recorded(old), "example.arcade")
        self.assertEqual(engines.release_for(old).targets[0].player.version, "1.0.0")
        self.assertEqual(engines.of("example.arcade").release.targets[0].player.version, "2.0")
        extensions.install(first)
        self.assertEqual(engines.snapshot("example.arcade"), old)
        with patch.dict("os.environ", HERMRETRO_HOME=str(self.home.base / "different")):
            self.assertIsNone(engine_api.resolve(old["engineRelease"]))

    def test_reject_untrusted_metadata_and_contents(self):
        raw = self.bundle()
        for bad in ("../file", "start-mcp.mjs", "/file", "x\\y", "f/./file"):
            package = json.loads(raw)
            files = package["components"][1]["files"]
            files[bad] = files["worker.mjs"]
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                extensions.install(json.dumps(package).encode())
        package = json.loads(raw)
        package["blobs"][next(iter(package["blobs"]))] = "eA=="
        with self.assertRaisesRegex(ValueError, "changed"):
            extensions.install(json.dumps(package).encode())
        self.change("engine", id="modretro.chromatic")
        with self.assertRaisesRegex(ValueError, "Reserved"):
            self.bundle()
        self.assertEqual(dict(engine_api.catalog().portable), {})

    def test_reject_ambiguous_formats_and_linked_manifests(self):
        self.change("engine", project="playback")
        with self.assertRaisesRegex(ValueError, "descriptor"):
            self.bundle()
        self.change("engine", project="arcade")
        spec = self.source / "player.json"
        formats = json.loads(spec.read_text())["formats"]
        self.change("player", formats=formats * 2)
        with self.assertRaisesRegex(ValueError, "Duplicate player format"):
            self.bundle()
        self.change("player", formats=formats)
        (self.source / "link.json").hardlink_to(spec)
        with self.assertRaisesRegex(ValueError, "Linked component manifest"):
            self.bundle()

    def test_mismatch_and_repair(self):
        self.change("player", formats=[{"platform": "other", "artifact": "level", "suffix": ".level"}])
        with self.assertRaisesRegex(ValueError, "does not support"):
            extensions.install(self.bundle())
        self.change("player", formats=[{"platform": "example.screen", "artifact": "level", "suffix": ".level"}])
        bundle = self.bundle()
        item = extensions.install(bundle).components[0]
        sha = item.metadata["files"]["player.mjs"]
        blob = paths.hermretro_home() / "extensions/blobs" / sha
        blob.chmod(0o600)
        blob.write_bytes(b"corrupt")
        with self.assertRaisesRegex(ValueError, "changed"):
            extensions.payload(item.sha)
        (self.source / "player.json").rename(self.source / "skip-player.json")
        targets = extensions.Package.decode(bundle).components[1].metadata["manifest"]["targets"]
        self.change("engine", id="example.second", targets=targets)
        with self.assertRaisesRegex(ValueError, "changed"):
            extensions.install(self.bundle())
        self.assertNotIn("example.second", engine_api.catalog().portable)
        extensions.install(bundle)
        extensions.install(self.bundle())
        self.assertIn("example.second", engine_api.catalog().portable)
        self.assertEqual(extensions.payload(item.sha)["player.mjs"], (self.source / "player/player.mjs").read_bytes())
