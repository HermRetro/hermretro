"""Exercise Hermes adapters on a disposable profile, before starting any gateway."""

import importlib
import json
import os
import subprocess
import sys
import tempfile
import unittest
from unittest import mock
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]


class Compatibility(unittest.TestCase):
    def test_studio(self):
        root = Path(os.environ["HERMES_HOME"])
        self.assertEqual(root, Path.cwd() / ".hermes")
        self.assertEqual(Path.home(), Path.cwd())
        root.mkdir()  # Never reuse an existing Hermes home, even on a direct worker invocation.
        sys.path.insert(0, str(Path(__file__).parent))
        from update_inside import module, rpc

        original = (
            "plugins: {enabled: [hermretro], isolation: in_process}\n"
            "fallback_providers: [{provider: openai, model: root-only}]\n"
        )
        (root / "config.yaml").write_text(original)
        package = root / "plugins" / "hermretro"
        package.parent.mkdir()
        package.symlink_to(ROOT, target_is_directory=True)
        self.assertEqual(rpc("status")["profile"]["name"], "default")
        api = module("host").hermes_api
        studio_settings = module("studio_profile").studio_settings
        from hermes_constants import PROFILE_ID_RE, named_profile_home, get_scratch_dir

        self.check_profile_stores(api, root)
        scratch = get_scratch_dir(prune=False)
        self.assertEqual(api.scratch_dir(), scratch)
        for name in ("default", "hermretro", "a-b_2", "a" * 64, "a" * 65, ".tmp", "Bad", "../escape", "a/b"):
            if not PROFILE_ID_RE.fullmatch(name):
                with self.assertRaises(ValueError):
                    api.profile_dir(name)
            elif name == "default":
                self.assertEqual(api.profile_dir(name), root)
            else:
                expected = root / "profiles" / name
                self.assertEqual(api.profile_dir(name), named_profile_home(expected))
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
        # A missing grouped writer takes the targeted CLI path before publication.
        staged = studio.parent / ".cli-staging"
        staged.mkdir()
        file = staged / "config.yaml"
        file.write_text("# Keep this comment\nmemory: {memory_enabled: true}\n")
        expected = studio_settings.first_defaults({}, staged / "studio workspace")
        expected["memory.user_profile_enabled"] = False
        for key, value in expected.items():
            word = value if isinstance(value, str) else json.dumps(value)
            done = api.run_profile_command(staged, "config", "set", key, word)
            self.assertEqual(done.returncode, 0, key)
        studio_settings.verify_defaults(staged, expected)
        self.assertTrue(api.read_profile_config(staged)["memory"]["memory_enabled"])
        self.assertIn("# Keep this comment", file.read_text())
        self.assertEqual(api.fallback_routes(staged), [])
        self.check_owned_write(api, studio)
        api.require_benchmark_api()
        self.assertEqual(
            api.fallback_routes(studio),
            [{"provider": "zen", "model": "first"}, {"provider": "deep-seek", "model": "second"}],
        )
        for alias, canonical in (("zen", "opencode"), ("deep-seek", "deepseek"), ("kimi", "kimi-for-coding")):
            route = {"provider": alias, "model": "First"}
            self.assertTrue(api.same_route(route, {"provider": canonical, "model": "first"}))
            self.assertFalse(api.same_route(route, {"provider": canonical, "model": "other"}))
            self.assertFalse(api.same_route(route, {"provider": "anthropic", "model": "first"}))
        # A receipt can report a fallback selected before any model-request hook.
        # Keep native alias handling and refuse stale routes after a malformed edit.
        # These features load on demand. Resolve them in the installed package.
        driver = importlib.import_module("..benchmark.driver", api.__package__)

        requested = {"provider": "openai", "model": "first"}
        receipt = {"provider": "opencode", "model": "First"}
        routes = api.fallback_routes(studio)
        self.assertTrue(driver._fell_back(api, receipt, requested, routes))
        self.assertFalse(driver._fell_back(api, receipt, routes[0], routes))
        config.write_text("[wrong, shape]\n")
        with self.assertRaises(TypeError):
            api.fallback_routes(studio)
        self.assertEqual(api.wait_for_plugin_install(), (True, False))
        # A failed lookup also answers False. Prove the same installation can become pinned.
        plugin = root / "plugins" / "catalog-probe"
        plugin.mkdir()
        (plugin / ".hermes-catalog.json").write_text(json.dumps({"name": plugin.name, "pin": "a" * 40}))
        self.assertFalse(api.follows_catalog(plugin))
        record = {"catalog": {"name": plugin.name, "pin": "a" * 40, "sha": "b" * 40}}
        (plugin.parent / ".install-metadata.json").write_text(json.dumps({plugin.name: record}))
        self.assertTrue(api.follows_catalog(plugin))
        # A catalog name and installed SHA alone can also describe a manual ref.
        del record["catalog"]["pin"]
        (plugin.parent / ".install-metadata.json").write_text(json.dumps({plugin.name: record}))
        self.assertFalse(api.follows_catalog(plugin))
        self.assertEqual((root / "config.yaml").read_text(), original)
        self.check_history(api, root, importlib.import_module("..library.gateway.delete_chats", api.__package__))

    def check_profile_stores(self, api, root):
        from hermes_constants import (
            get_default_hermes_root,
            reset_hermes_home_override,
            set_hermes_home_override,
        )

        custom = root.parent / "custom root"
        custom.mkdir()
        relocated = root.parent / "relocated"
        relocated.mkdir()
        (custom / "profiles").symlink_to(relocated)
        studio = custom / "profiles/hermretro"
        for base in (root, root / "nested", custom, custom / "profiles/work"):
            with mock.patch.dict(os.environ, HERMES_HOME=str(base)):
                for override in (None, studio, root):
                    token = set_hermes_home_override(override)
                    try:
                        self.assertEqual(api.default_hermes_root(), get_default_hermes_root())
                    finally:
                        reset_hermes_home_override(token)

    def check_owned_write(self, api, studio):
        # A personal edit arriving after the last read must win even inside the write window.
        read = api.read_profile_config
        original = read(studio)
        key = "compression.threshold_tokens"

        def concurrent_edit(home):
            seen = read(home)
            api.write_profile_config_key(home, key, 123456)
            return seen

        with mock.patch.object(api, "read_profile_config", side_effect=concurrent_edit):
            self.assertFalse(api.write_profile_config_key(studio, key, 200000, expected=original))
        self.assertEqual(read(studio)["compression"]["threshold_tokens"], 123456)
        self.assertIn("# Keep this comment", (studio / "config.yaml").read_text())

    def check_history(self, api, root, delete_chats):
        """Use the actual SDK delete and the same compression chain used for cost and preflight."""
        from persistence.conversation.sessions import NewSession
        from persistence.conversation.usage import UsageDelta
        from persistence_assembly import open_persistence, profile_scope

        with open_persistence(profile_scope(home=root), eager=True) as store:
            store.sessions.create(NewSession("original", "cli"))
            store.sessions.end("original", "compression")
            store.sessions.create(NewSession("continuation", "cli", parent_session_id="original"))
            store.sessions.create(NewSession("unrelated", "cli"))
            for identifier, count in (("original", 3), ("continuation", 4)):
                delta = UsageDelta(api_call_count=count, cost_status="estimated", estimated_cost_usd=count * 0.25)
                store.usage.queue_usage(identifier, delta)
            self.assertTrue(store.usage.flush_usage())
        with mock.patch.object(api, "_lookup_local", wraps=api._lookup_local) as local:
            self.assertEqual(api.session_lookup(root, set(), {"original", "missing"}), ({}, {"original"}))
            if callable(getattr(api._services.sessions, "get", None)):
                local.assert_not_called()
        usage = api.chat_usage(root, "original")
        self.assertEqual(usage["calls"], 7)
        self.assertEqual(usage["cost"]["usd"], 1.75)
        before = api.chat_footprints(root, ["original"])["original"]
        self.assertFalse(before["busy"])
        self.assertCountEqual(before["targets"], ["original", "continuation"])
        # The SDK can remove only the selected row. Exercise the actual game
        # deletion loop, including protection for another game's continuation.
        registry = {"games": {"game": {"session": {"storedId": "original"}}}}
        registry["pending"] = {"other": {"storedId": "continuation"}}
        protected = delete_chats.reviewed(registry, "game", lambda _: root)
        self.assertFalse(protected["chats"])
        self.assertEqual(len(protected["kept"]), 1)
        registry["pending"].clear()
        reviewed = delete_chats.reviewed(registry, "game", lambda _: root)
        self.assertFalse(reviewed["busy"])
        removed, left = delete_chats.delete(reviewed["chats"])
        self.assertCountEqual(removed, before["targets"])
        self.assertFalse(left)
        after = api.chat_footprints(root, [*before["targets"], "unrelated"])
        for target in before["targets"]:
            self.assertTrue(after[target].get("absent"), after)
        self.assertEqual(after["unrelated"]["targets"], ["unrelated"])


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
            HERMES_GATEWAY_PROFILE_PIN="1",
            HERMES_BUNDLED_PLUGINS=str(home / "empty"),
        )
        (home / "empty").mkdir()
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
