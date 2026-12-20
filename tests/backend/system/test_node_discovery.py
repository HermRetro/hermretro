import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.system import node_discovery, paths
from tests.support import isolated_home


def node_script(version):
    return f'#!/bin/sh\nif [ "$1" = -p ]; then printf "arm64 "; fi\necho {version}\n'


class NodeDiscovery(unittest.TestCase):
    def test_updated_broker_finds_native_node_only_in_its_own_hermes_store(self):
        home = isolated_home(self)
        root = home.base / "custom-hermes"
        translated = home.base / "bin" / "node"
        native = root / "tools" / "node-24.1.0-darwin-arm64" / "bin" / "node"
        for node, script in ((translated, "#!/bin/sh\necho x64 v24.1.0\n"), (native, node_script("v24.1.0"))):
            node.parent.mkdir(parents=True)
            node.write_text(script)
            node.chmod(0o755)
        # The old gateway forwards the shared data path, but strips HERMES_HOME.
        env = {"HOME": str(home.base), "HERMRETRO_HOME": str(root / "hermretro"), "PATH": str(translated.parent)}
        stamp = node_discovery._node_stamp
        with (
            mock.patch.dict(os.environ, env, clear=True),
            mock.patch.object(paths.hermes_home, "asked", return_value=None),
            mock.patch.object(node_discovery.host_os, "MACOS", True),
            mock.patch.object(
                node_discovery, "_node_stamp", lambda p: stamp(p) if Path(p) in (translated, native) else None
            ),
        ):
            for owner in (root, root / "profiles" / "work"):
                with mock.patch.object(paths, "PLUGIN_ROOT", owner / "plugins" / "hermretro"):
                    self.assertEqual(node_discovery.broker_node(str(translated)), str(native))
            # Moving the shared data folder leaves the studio profile linked to the same install.
            installed = root / "plugins" / "hermretro"
            installed.mkdir(parents=True)
            studio = root / "profiles" / "hermretro" / "plugins" / "hermretro"
            studio.parent.mkdir(parents=True)
            studio.symlink_to(installed, target_is_directory=True)
            with mock.patch.dict(os.environ, HERMRETRO_HOME=str(home.base / "external")):
                with mock.patch.object(paths, "PLUGIN_ROOT", installed):
                    self.assertEqual(node_discovery.broker_node(str(translated)), str(native))
                other = root / "profiles" / "other" / "plugins" / "hermretro"
                other.mkdir(parents=True)
                with mock.patch.object(paths, "PLUGIN_ROOT", other), self.assertRaisesRegex(RuntimeError, "arm64"):
                    node_discovery.broker_node(str(translated))
            with (
                mock.patch.object(paths, "PLUGIN_ROOT", home.base / "other" / "plugins" / "hermretro"),
                self.assertRaisesRegex(RuntimeError, "arm64"),
            ):
                node_discovery.broker_node(str(translated))

    def test_mac_skips_translated_node_and_uses_native_node(self):
        with (
            mock.patch.object(node_discovery.host_os, "MACOS", True),
            mock.patch.object(node_discovery, "_candidates", return_value=["translated", "native"]),
            mock.patch.object(node_discovery, "_node_stamp", return_value=(1,)),
            mock.patch.object(
                node_discovery.subprocess,
                "run",
                side_effect=[mock.Mock(stdout="x64 v25.1.0"), mock.Mock(stdout="arm64 v24.1.0")],
            ),
        ):
            self.assertEqual(node_discovery.find_node()["path"], "native")

    def test_custom_hermes_home_detects_node_installed_or_replaced_while_the_app_is_open(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            root = base / "custom-hermes"
            node = root / "tools" / "node-24.1.0-platform" / "bin" / "node"
            env = {
                "HOME": tmp,
                "HERMES_HOME": str(root / "profiles" / "hermretro"),
                "PATH": "",
                "GB_STUDIO_SETUP_ROOT": str(base / "setup"),
            }
            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, env, clear=True),
                mock.patch.object(paths.hermes_home, "asked", return_value=None),
                mock.patch.object(
                    node_discovery, "_node_stamp", side_effect=lambda p: real_stamp(p) if p == str(node) else None
                ),
                mock.patch.object(node_discovery, "_node_version", wraps=node_discovery._node_version) as probe,
            ):
                self.assertFalse(node_discovery.find_node()["ok"])
                node.parent.mkdir(parents=True)
                node.write_text(node_script("v24.1.0"))
                node.chmod(0o755)
                first = node_discovery.find_node()
                self.assertEqual((first["path"], first["version"], first["ok"]), (str(node), "24.1.0", True))
                self.assertEqual(node_discovery.find_node(), first)
                self.assertEqual(probe.call_count, 1, "polling does not run another version probe")
                replacement = node.with_name("new-node")
                replacement.write_text(node_script("v25.9.1"))
                replacement.chmod(0o755)
                replacement.replace(node)
                self.assertEqual(node_discovery.find_node()["version"], "25.9.1")
                self.assertEqual(probe.call_count, 2)

    def test_node_in_the_conventional_store_is_found_when_hermes_lives_elsewhere(self):
        # An older install: Hermes's root is a custom one, and Node is only in ~/.hermes/tools.
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            node = base / ".hermes" / "tools" / "node-99.1.2-linux-x64" / "bin" / "node"
            node.parent.mkdir(parents=True)
            node.write_text(node_script("v99.1.2"))
            node.chmod(0o755)
            env = {
                "HOME": tmp,
                "HERMES_HOME": str(base / "custom-hermes" / "profiles" / "hermretro"),
                "PATH": "",
                "GB_STUDIO_SETUP_ROOT": str(base / "setup"),
            }
            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, env, clear=True),
                mock.patch.object(paths.hermes_home, "asked", return_value=None),
                mock.patch.object(
                    node_discovery, "_node_stamp", side_effect=lambda p: real_stamp(p) if p == str(node) else None
                ),
            ):
                found = node_discovery.find_node()
            self.assertEqual((found["path"], found["version"], found["ok"]), (str(node), "99.1.2", True))

    def test_node_is_found_in_the_setup_folder_named_when_it_is_looked_for(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            node = base / "setup" / "node" / "v98.7.6" / "bin" / "node"
            node.parent.mkdir(parents=True)
            node.write_text(node_script("v98.7.6"))
            node.chmod(0o755)
            env = {
                "HOME": tmp,
                "HERMES_HOME": str(base / "hermes" / "profiles" / "hermretro"),
                "PATH": "",
                "GB_STUDIO_SETUP_ROOT": str(base / "setup"),
            }
            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, env, clear=True),
                mock.patch.object(paths.hermes_home, "asked", return_value=None),
                mock.patch.object(
                    node_discovery, "_node_stamp", side_effect=lambda p: real_stamp(p) if p == str(node) else None
                ),
            ):
                found = node_discovery.find_node()
            self.assertEqual((found["path"], found["version"], found["ok"]), (str(node), "98.7.6", True))

    def test_a_failed_candidate_before_a_working_one_is_not_probed_on_every_lookup(self):
        self.addCleanup(node_discovery._failed_probes.clear)
        with tempfile.TemporaryDirectory() as tmp:
            stalled, working = Path(tmp) / "shim" / "node", Path(tmp) / "bin" / "node"
            for node, version in ((stalled, "stalls"), (working, "v24.1.0")):
                node.parent.mkdir()
                node.write_text(node_script(version))
                node.chmod(0o755)
            probed: list[str] = []

            def probe(path):  # the stalled shim times out after 10 s in real life
                probed.append(path)
                return (24, 1, 0) if path == str(working) else None

            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, {"HERMRETRO_NODE": str(stalled), "PATH": str(working.parent), "HOME": tmp}),
                mock.patch.object(
                    node_discovery,
                    "_node_stamp",
                    side_effect=lambda p: real_stamp(p) if p in (str(stalled), str(working)) else None,
                ),
                mock.patch.object(node_discovery, "_node_version", side_effect=probe),
            ):
                for _ in range(3):
                    self.assertEqual(node_discovery.find_node()["path"], str(working))
                self.assertEqual(probed.count(str(stalled)), 1, "the failed candidate was probed again at once")
                stalled.write_text(node_script("v24.2.0"))  # changed: probe it now
                node_discovery.find_node()
                self.assertEqual(probed.count(str(stalled)), 2)
                node_discovery.find_node()
                self.assertEqual(probed.count(str(stalled)), 2)
                with mock.patch.object(node_discovery, "PROBE_RETRY_SECONDS", 0):  # and again once the cooldown is over
                    node_discovery.find_node()
                self.assertEqual(probed.count(str(stalled)), 3)
                self.assertEqual(probed.count(str(working)), 1, "the working one stays cached")

    def test_apple_silicon_homebrew_is_tried_before_usr_local(self):
        tried = []

        def version(candidate):
            tried.append(candidate)
            return None

        node_discovery._failed_probes.clear()  # every candidate is probed: none is cooling down from an earlier failure
        self.addCleanup(node_discovery._failed_probes.clear)
        with (
            mock.patch.dict(os.environ, {"PATH": ""}),
            mock.patch.object(node_discovery, "_node_stamp", return_value=(0,)),
            mock.patch.object(node_discovery, "_node_version", side_effect=version),
        ):
            node_discovery.find_node()
        self.assertLess(tried.index("/opt/homebrew/bin/node"), tried.index("/usr/local/bin/node"))

    def test_node_on_path_skips_the_other_stores(self):
        with (
            mock.patch.dict("os.environ", {"HERMRETRO_NODE": ""}),
            mock.patch.object(Path, "glob", side_effect=AssertionError("unnecessary scan")),
            mock.patch("shutil.which", return_value="/node"),
            mock.patch.object(node_discovery, "_node_stamp", return_value=(1,)),
            mock.patch.object(node_discovery, "_installed_node_version", return_value=(22, 1, 0)),
        ):
            self.assertTrue(node_discovery.find_node()["ok"])

    def test_find_git_remembers_a_passing_command_line_tools_probe(self):
        with (
            mock.patch.object(node_discovery, "_XCODE_CLT_OK", False),
            mock.patch.object(node_discovery.host_os, "MACOS", True),
            mock.patch.object(node_discovery, "find_command", return_value="/usr/bin/git"),
            mock.patch.object(node_discovery.subprocess, "run", return_value=mock.Mock(returncode=0)) as probe,
        ):
            self.assertEqual(node_discovery.find_git(), "/usr/bin/git")
            self.assertEqual(node_discovery.find_git(), "/usr/bin/git")
            probe.assert_called_once_with(["/usr/bin/xcode-select", "-p"], capture_output=True, timeout=5)
