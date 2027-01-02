"""Discover and stage the original server independently of the bundled engine."""

import shutil
import unittest
from unittest.mock import patch

from backend.system import paths
from backend.toolchain import original
from tests.support import isolated_home


class OriginalFiles(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.enterContext(patch.object(original.Path, "home", return_value=home.base))
        self.source = home.base / ".codex/plugins/cache/openai-curated-remote/modretro-chromatic" / original.RELEASE
        self.source.mkdir(parents=True)
        for name in original.MEMBERS:
            (self.source / name).write_text(name)
        self.enterContext(patch.object(original, "DIGEST", original._digest(self.source)))

    def test_discovery_checks_the_selected_source_without_staging_it(self):
        (self.source / "native").write_text("excluded")
        self.assertTrue(original.available(verify=True))
        self.assertFalse((paths.deps_root() / f"original-modretro-{original.DIGEST}").exists())
        folder = original.package()
        folder.mkdir(parents=True)
        self.assertFalse(original.available(verify=True))

    def test_repair_only_replaces_a_derived_workspace_from_verified_sources(self):
        release = original.official_engines.ORIGINAL.folder
        scripts = release / "scripts"
        scripts.mkdir(parents=True)
        (release / "server.js").write_bytes(b"original")
        (scripts / "setup-components.mjs").write_bytes(b"installer")
        self.enterContext(patch.object(original, "OFFLINE_DIGEST", original._digest(release)))
        expected = release.parent / "expected"
        shutil.copytree(release, expected)
        for name in ("setup-components.mjs", "emulator-wheels.lock"):
            shutil.copyfile(original.Path(original.__file__).with_name("upstream") / name, expected / "scripts" / name)
        self.enterContext(
            patch.object(original, "_STUDIO_DIGESTS", {original.OFFLINE_DIGEST: original._digest(expected)})
        )
        worker = original.runtime()
        (worker / "server.js").write_bytes(b"changed")
        self.assertEqual(original.runtime(), worker)
        self.assertEqual((worker / "server.js").read_bytes(), b"original")
        self.assertEqual((scripts / "setup-components.mjs").read_bytes(), b"installer")
        (damaged,) = worker.parent.glob(worker.name + ".damaged-*")
        self.assertEqual((damaged / "server.js").read_bytes(), b"changed")
        (release / "server.js").write_bytes(b"changed")
        with self.assertRaises(ValueError):
            original.runtime()

    def test_only_the_pinned_subset_is_staged_and_rechecked_on_every_open(self):
        for name in ("native", "third-party", ".mcp.json"):
            (self.source / name).write_text("excluded")
        folder = original.prepare()
        self.assertEqual({file.name for file in folder.iterdir()}, set(original.MEMBERS))
        self.assertTrue(folder.is_relative_to(paths.deps_root()))
        (self.source / "scripts").write_text("updated")
        self.assertEqual(original.prepare(), folder)
        self.assertEqual((folder / "scripts").read_text(), "scripts")
        (folder / "dist").write_text("changed")
        with self.assertRaises(ValueError):
            original.prepare()

    def test_standalone_release_without_codex_and_no_fallback_on_tampering(self):
        folder = original.package()
        folder.parent.mkdir(parents=True)
        self.source.rename(folder)
        self.assertFalse(self.source.exists())
        self.assertEqual(original._digest(original.prepare()), original.DIGEST)

    def test_invalid_standalone_release_never_uses_installed_copy(self):
        folder = original.package()
        folder.mkdir(parents=True)
        with self.assertRaises(OSError):
            original.prepare()

    def test_unexpected_contents_and_links_never_publish_a_runtime(self):
        (self.source / "dist").write_text("changed")
        with self.assertRaises(ValueError):
            original.prepare()
        (self.source / "dist").rename(self.source / "elsewhere")
        (self.source / "dist").symlink_to(self.source / "elsewhere")
        with self.assertRaises(ValueError):
            original.prepare()
        self.assertEqual(list(paths.deps_root().iterdir()), [])
