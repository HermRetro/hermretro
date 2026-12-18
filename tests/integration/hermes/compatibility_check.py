"""Exercise Hermes adapters on a disposable profile, before starting any gateway."""

import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]


class Compatibility(unittest.TestCase):
    def test_studio(self):
        root = Path(os.environ["HERMES_HOME"])
        self.assertEqual(root, Path.cwd() / ".hermes")
        self.assertEqual(Path.home(), Path.cwd())
        root.mkdir()  # Never reuse an existing Hermes home, even on a direct worker invocation.
        sys.path.insert(0, str(ROOT))
        from backend.hermes import api
        from backend.setup.profile import studio_settings

        original = "fallback_providers: [{provider: openai, model: root-only}]\n"
        (root / "config.yaml").write_text(original)
        studio = root / "profiles" / ".studio"
        studio.parent.mkdir()
        api.prepare_profile(studio, description="test", soul="test")
        config = studio / "config.yaml"
        config.write_text(
            "# Keep this comment\n"
            "agent: {max_turns: 1000}\n"
            "fallback_providers: [{provider: zen, model: first}]\n"
            "fallback_model: {provider: deep-seek, model: second}\n"
            "memory: {memory_enabled: true}\n"
        )
        defaults = studio_settings.first_defaults(api.read_profile_config(studio), studio / "workspace")
        self.assertTrue(api.seed_profile_config(studio, defaults))
        studio_settings.refresh_memory(studio)
        studio_settings.refresh_turn_limit(studio)
        api.write_profile_config_key(studio, "plugins.entries.hermretro.settings", {"flag": True})
        api.write_profile_config_key(studio, "plugins.entries.hermretro.settings", {})
        studio_settings.verify_defaults(studio, defaults)
        raw = api.read_profile_config(studio)
        self.assertEqual(raw["memory"], {"memory_enabled": True, "user_profile_enabled": False})
        self.assertNotIn("max_turns", raw.get("agent", {}))
        self.assertEqual(raw["plugins"]["entries"]["hermretro"]["settings"], {})
        self.assertIn("# Keep this comment", config.read_text())
        api.require_benchmark_api()
        self.assertEqual(
            api.fallback_routes(studio),
            [{"provider": "opencode", "model": "first"}, {"provider": "deepseek", "model": "second"}],
        )
        self.assertEqual(api.wait_for_plugin_install(), (True, False))
        # A failed lookup also answers False. Prove the same installation can become pinned.
        plugin = root / "plugins" / "hermretro"
        plugin.mkdir(parents=True)
        self.assertFalse(api.follows_catalog(plugin))
        record = {"catalog": {"name": plugin.name, "pin": "a" * 40, "sha": "b" * 40}}
        (plugin.parent / ".install-metadata.json").write_text(json.dumps({plugin.name: record}))
        self.assertTrue(api.follows_catalog(plugin))
        self.assertEqual((root / "config.yaml").read_text(), original)


def main():
    sys.path.insert(0, str(ROOT / "tools/ci"))
    from clean_install_check import work_parent

    parent = work_parent(os.environ, Path.home() / ".hermes")
    with tempfile.TemporaryDirectory(prefix="hr-api-", dir=parent) as tmp:
        home = Path(tmp).resolve()
        env = dict(
            PATH=os.environ["PATH"],
            HOME=str(home),
            TMPDIR=str(home),
            HERMES_HOME=str(home / ".hermes"),
            HERMES_DISABLE_LAZY_INSTALLS="1",
        )
        try:
            subprocess.run(
                [sys.executable, "-I", "-B", __file__, "--studio"],
                env=env,
                cwd=home,
                stdin=subprocess.DEVNULL,
                timeout=120,
                check=True,
            )
        except (subprocess.CalledProcessError, subprocess.TimeoutExpired) as error:
            raise SystemExit(
                f"Hermes compatibility failed: {error}\nFIX: compare the failing adapter with this Hermes version "
                "and preserve the minimum supported version."
            ) from error


if __name__ == "__main__":
    if sys.argv[1:] == ["--studio"]:
        unittest.main(argv=[__file__, "Compatibility.test_studio"])
    else:
        main()
