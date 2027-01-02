"""Offline checks of the device-CLI installer's refusals. No network, no vendor binary."""

import io
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.system import host_os, node_discovery, paths
from backend.toolchain import provision, seed_toolchain_cache
from tests.support import PROXY, isolated_home
from tests.support import throwaway_deps


class _Response(io.BytesIO):
    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()


class ProvisionTests(unittest.TestCase):
    def test_dependencies_live_in_the_hermretro_home_never_the_plugin_folder(self):
        # Plugin updates and removal replace the plugin folder (and refuse one holding a 2 GB toolchain).
        if os.environ.get("HERMRETRO_DEPS_ROOT") or os.environ.get("GB_STUDIO_SETUP_ROOT"):
            self.skipTest("location overridden by the environment")
        cache = paths.hermretro_home().resolve() / ".cache"
        self.assertEqual(paths.DEPS_ROOT, cache)
        self.assertEqual(paths.setup_root(), cache / "toolchain")
        self.assertEqual(paths.PREPARED_ENGINE, cache / f"engine-runtime-{paths.ENGINE_IDENTITY}")
        for folder in (paths.DEPS_ROOT, paths.setup_root(), paths.PREPARED_ENGINE):
            self.assertFalse(folder.is_relative_to(paths.PLUGIN_ROOT), folder)

    def test_install_needs_recorded_agreement_to_vendor_terms(self):
        called = []
        with self.assertRaises(provision.ProvisionError) as caught:
            provision.install_device_cli(False, opener=lambda *a, **k: called.append(a))
        self.assertEqual(caught.exception.code, "TERMS_NOT_ACCEPTED")
        self.assertEqual(called, [], "nothing may be downloaded without agreement")

    def test_host_verifies_its_own_files_without_an_engine_directory(self):
        with (
            tempfile.TemporaryDirectory() as folder,
            mock.patch.object(paths, "EXTERNAL_ENGINE", True),
            mock.patch.object(paths, "ENGINE_ROOT", Path(folder) / "missing"),
        ):
            provision._check_installation()
            for name in provision.hardware_files.DIGESTS:
                self.assertTrue(provision.hardware_files.read(name))
            for target in provision._RUST_TARGETS:
                self.assertTrue(provision.cli_pins(target)["package"]["sha256"])
            with mock.patch.dict(provision.hardware_files.DIGESTS, {"PROVENANCE.json": "0" * 64}):
                with self.assertRaises(provision.ProvisionError):
                    provision.cli_pins(target)

    def test_pins_point_at_modretro_on_the_npm_registry(self):
        for target in provision._RUST_TARGETS:
            pins = provision.cli_pins(target)
            self.assertTrue(pins["package"]["url"].startswith("https://registry.npmjs.org/@modretro/chromatic-cli-"))
            self.assertEqual(len(pins["executable"]["sha256"]), 64)
            self.assertTrue(pins["executable"]["path"].startswith(target + "/bin/chromatic-cli"))

    def test_a_download_that_does_not_match_its_pin_installs_nothing(self):
        host = provision.host_target()
        if host["target"] is None:
            self.skipTest(host["reason"])
        size = provision.cli_pins(host["target"])["package"]["bytes"]
        with tempfile.TemporaryDirectory() as scratch, throwaway_deps(Path(scratch)):
            root = provision.cli_root(host["target"], provision.cli_pins(host["target"]))
            before = root.exists(), provision.read_receipt(root)
            with self.assertRaises(provision.ProvisionError) as caught:
                provision.install_device_cli(True, opener=lambda *a, **k: _Response(b"\0" * size))
            self.assertEqual(caught.exception.code, "CHECKSUM_MISMATCH")
            self.assertEqual(before, (root.exists(), provision.read_receipt(root)))
            self.assertEqual(list(paths.DEPS_ROOT.glob("cli.staging-*")), [])

    @unittest.skipUnless(node_discovery.find_node()["ok"], "no usable Node.js")
    def test_offline_notices_follow_the_same_installation_and_still_require_the_pin(self):
        with tempfile.TemporaryDirectory() as folder:
            cli = Path(folder).resolve() / "CLI install"
            notice = cli / "linux-x64-gnu/THIRD_PARTY_NOTICES.txt"
            notice.parent.mkdir(parents=True)
            notice.write_text("wrong notice")
            runtime = paths.ENGINE_ROOT / "scripts/chromatic-runtime.mjs"
            result = subprocess.run(
                [node_discovery.find_node()["path"], str(runtime), "--notices", "linux-x64-gnu"],
                env={"HERMRETRO_CHROMATIC_CLI_DIR": str(cli)},
                capture_output=True,
                text=True,
                timeout=10,
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertIn(f"Unsafe or changed Chromatic storage file: {notice}", result.stderr)
            self.assertEqual(result.stdout, "")

    def test_cache_reuse_never_touches_an_existing_toolchain_or_a_foreign_folder(self):
        if os.environ.get("GB_STUDIO_SETUP_ROOT"):
            self.skipTest("location overridden by the environment")
        with tempfile.TemporaryDirectory() as scratch, throwaway_deps(Path(scratch) / "hr"):
            foreign = Path(scratch) / "not-a-setup-root"
            (foreign / "downloads").mkdir(parents=True)
            answer = seed_toolchain_cache(foreign)
            self.assertFalse(answer["seeded"])
            self.assertEqual(sorted(p.name for p in foreign.iterdir()), ["downloads"])
            self.assertEqual(list(paths.DEPS_ROOT.glob("toolchain.seeding-*")), [])

    def test_the_cli_download_matches_the_nodejs_that_runs_it(self):
        with (
            mock.patch.object(provision, "node_platform", return_value=("darwin", "x64")),
            mock.patch.object(host_os, "native_arch", return_value="arm64"),
        ):
            self.assertIsNone(provision.host_target()["target"])
        with mock.patch.object(provision, "node_platform", return_value=("darwin", "arm64")):
            self.assertEqual(provision.host_target()["target"], "darwin-arm64")


class SeedTests(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.enterContext(mock.patch.dict(os.environ, {"GB_STUDIO_SETUP_ROOT": ""}))
        self.enterContext(throwaway_deps(self.base))

    def test_seed_only_native_downloads_and_emulator_cache(self):
        source = self.base / "other"
        kept = [
            "downloads/hash-gbdk-linux64.tar.gz",
            "downloads/hash-uv-platform.tar.gz",
            "cache/uv/cache/a",
            "cache/wheels/digest/file.whl",
        ]
        skipped = [
            "downloads/hash-gb-studio-source.tar.gz",
            "downloads/hash-gbvm-source.tar.gz",
            "downloads/hash-yarn-cli-dist-4.4.1.tgz",
            "cache/yarn-global/archive",
        ]
        for name in kept + skipped:
            (source / name).parent.mkdir(parents=True, exist_ok=True)
            (source / name).write_text(name)
        (source / ".gb-studio-setup.json").write_text('{"schemaVersion":1,"owner":"codex-gb-studio-setup"}')
        self.assertTrue(seed_toolchain_cache(source)["seeded"])
        for name in kept:
            self.assertEqual((paths.setup_root() / name).read_text(), name)
        for name in skipped:
            self.assertFalse((paths.setup_root() / name).exists())
            self.assertEqual((source / name).read_text(), name)


class NodeIsAskedOnce(unittest.TestCase):
    def test_two_polls_start_node_once(self):
        provision._platform_of.cache_clear()
        node = {"found": True, "path": sys.executable, "version": "24.0.0", "required": "22", "ok": True}
        answer = subprocess.CompletedProcess([], 0, stdout="linux x64\n", stderr="")
        with (
            mock.patch.object(node_discovery, "find_node", return_value=node),
            mock.patch.object(provision.subprocess, "run", return_value=answer) as run,
        ):
            first, second = provision.node_platform(), provision.node_platform()
        self.assertEqual(first, ("linux", "x64"))
        self.assertEqual(second, first)
        self.assertEqual(run.call_count, 1)
        provision._platform_of.cache_clear()


class ProxySettingsReachDownloads(unittest.TestCase):
    def test_setup_scripts_get_them(self):
        node = {"found": True, "path": "/usr/bin/node", "version": "24.0.0", "required": "22", "ok": True}
        done = subprocess.CompletedProcess([], 0, stdout="{}", stderr="")
        with (
            mock.patch.dict(os.environ, PROXY),
            mock.patch.object(node_discovery, "find_node", return_value=node),
            mock.patch.object(provision.subprocess, "run", return_value=done) as run,
        ):
            provision._node("process.stdout.write('{}')", cwd=Path("/"))
        env = run.call_args.kwargs["env"]
        self.assertEqual({k: env.get(k) for k in PROXY}, PROXY)
