import fcntl
import io
import subprocess
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import check_resources as resources
from check import cli, common


class BoundedChecks(unittest.TestCase):
    def test_bounded_fix_is_launched_with_literal_arguments_before_it_can_write(self):
        with (
            mock.patch.object(resources, "run_bounded", return_value=7) as launch,
            mock.patch.object(cli, "fix", side_effect=AssertionError("fix escaped the scope")),
        ):
            self.assertEqual(cli.main(["fix", "--bounded", "--strict", "--hermes-source=/tmp/$source dir"]), 7)
        launch.assert_called_once_with(ROOT, ["--strict", "--hermes-source=/tmp/$source dir", "fix"])

    def test_individual_commands_keep_literal_arguments_and_a_shorter_limit(self):
        from tools.dev import __main__ as dev
        from tools.check import check_resources

        argv = ["node", "-e", "console.log('$HOME')", "--", "-n", "one two"]
        with mock.patch.object(check_resources, "_run", return_value=17) as run:
            self.assertEqual(dev.main(["bounded", "--", *argv]), 17)
            run.assert_called_once_with(ROOT, argv, 4_000_000 * 1024, "5min")
            run.reset_mock()
            self.assertNotEqual(dev.main(["bounded", "--"]), 0)
            self.assertNotEqual(dev.main(["bounded", "node"]), 0)
            run.assert_not_called()

    def test_individual_commands_use_path_only_inside_a_verified_scope(self):
        argv = ["node", "--version"]
        with (
            tempfile.TemporaryDirectory() as temp,
            mock.patch.object(resources, "_control_group", return_value=Path(temp)),
            mock.patch.object(resources, "_verify_scope", side_effect=[OSError("wrong limit"), None]),
            mock.patch.object(resources.os, "sched_getaffinity", return_value={1}, create=True),
            mock.patch.object(resources.os, "sched_setaffinity", create=True),
            mock.patch.dict(resources.os.environ, INVOCATION_ID="scope"),
            mock.patch.object(resources.os, "execvp", side_effect=FileNotFoundError("node")) as execute,
        ):
            (Path(temp) / "cgroup.procs").write_text(str(resources.os.getpid()))
            self.assertEqual(resources._inside_scope("ctl", "unit", 4096, argv), 1)
            execute.assert_not_called()
            self.assertEqual(resources._inside_scope("ctl", "unit", 4096, argv), 1)
            execute.assert_called_once_with("node", argv)
            self.assertNotIn("INVOCATION_ID", resources.os.environ)

    def test_kernel_controls_must_match_and_leave_room_in_shared_cgroup(self):
        with tempfile.TemporaryDirectory() as temp, mock.patch.object(resources, "CGROUP_ROOT", Path(temp)):
            parent = Path(temp) / "app.slice"
            group = parent / "check.scope"
            group.mkdir(parents=True)
            (parent / "memory.max").write_text("max\n")
            memory = resources.MAX_MEMORY
            (group / "memory.max").write_text(f"{memory}\n")
            (group / "memory.swap.max").write_text(f"{resources.MAX_SWAP}\n")
            (group / "memory.oom.group").write_text("1\n")
            resources._verify_scope(group, memory)

            (group / "memory.swap.max").write_text("max\n")
            with self.assertRaisesRegex(OSError, "memory.swap.max"):
                resources._verify_scope(group, memory)
            (group / "memory.swap.max").write_text(f"{resources.MAX_SWAP}\n")
            (parent / "memory.max").write_text(f"{memory}\n")
            (parent / "memory.current").write_text("0\n")
            with self.assertRaisesRegex(OSError, "shared systemd memory limit"):
                resources._verify_scope(group, memory)

            (parent / "memory.max").write_text(f"{8 * 1024 * resources.MIB}\n")
            (parent / "memory.current").write_text(f"{5 * 1024 * resources.MIB}\n")
            with self.assertRaisesRegex(OSError, "shared systemd memory limit"):
                resources._verify_scope(group, memory)
            (parent / "memory.current").write_text(f"{1024 * resources.MIB}\n")
            resources._verify_scope(group, memory)

    def test_signal_status_and_cleanup_name_the_scope_that_was_launched(self):
        calls = []

        def run(command, **kwargs):
            if command == ["systemd-run", "--version"]:
                return subprocess.CompletedProcess(command, 0, "systemd 254")
            calls.append(command)
            if command[0] == "systemd-run":
                return subprocess.CompletedProcess(command, -9)
            if "show" in command:
                return subprocess.CompletedProcess(command, 0, f"/app.slice/{command[-1]}\n")
            return subprocess.CompletedProcess(command, 0)

        with (
            tempfile.TemporaryDirectory() as temp,
            mock.patch.dict(resources.os.environ, XDG_RUNTIME_DIR=temp),
            mock.patch.object(resources.sys, "platform", "linux"),
            mock.patch.object(resources.shutil, "which", side_effect=lambda name: name),
            mock.patch.object(resources.Path, "is_file", return_value=True),
            mock.patch.object(resources.os, "sysconf", side_effect=[8 * 1024**2, 4096], create=True),
            mock.patch.object(resources.subprocess, "run", side_effect=run),
        ):
            with redirect_stdout(io.StringIO()) as stdout:
                self.assertEqual(resources.run_bounded(ROOT, ["--json", "plan"]), 137)
            self.assertEqual(stdout.getvalue(), "", "the scope banner must not precede a JSON plan")
        launch, show, stop = calls
        unit = next(flag.split("=")[1] for flag in launch if flag.startswith("--unit="))
        self.assertIn("--expand-environment=no", launch)
        self.assertEqual(launch[-3:], [str(ROOT / "tools" / "check.py"), "--json", "plan"])
        self.assertEqual(show[-1], unit)
        self.assertEqual(stop, ["systemctl", "--user", "stop", unit])

    def test_budget_serializes_worktrees_and_releases_even_on_failure(self):
        with tempfile.TemporaryDirectory() as temp, mock.patch.dict(resources.os.environ, XDG_RUNTIME_DIR=temp):
            path = Path(temp) / "hermretro-check.lock"
            with self.assertRaisesRegex(RuntimeError, "interrupted"):
                with resources._budget() as (fd, lock):
                    self.assertEqual(lock, str(path))
                    with path.open() as other, self.assertRaises(BlockingIOError):
                        fcntl.flock(other, fcntl.LOCK_EX | fcntl.LOCK_NB)
                    with mock.patch.dict(resources.os.environ, HERMRETRO_CHECK_LOCK=lock):
                        with self.assertRaisesRegex(OSError, "nest"), resources._budget():
                            self.fail("nested run would wait for itself")
                    raise RuntimeError("interrupted")
            with path.open() as other:
                fcntl.flock(other, fcntl.LOCK_EX | fcntl.LOCK_NB)

    def test_a_contended_budget_waits_for_the_same_lock_before_yielding(self):
        with (
            tempfile.TemporaryDirectory() as temp,
            mock.patch.dict(resources.os.environ, XDG_RUNTIME_DIR=temp),
            mock.patch.object(fcntl, "flock", side_effect=[BlockingIOError(), None]) as acquire,
            resources._budget() as (fd, _),
        ):
            self.assertEqual(
                acquire.call_args_list,
                [
                    mock.call(fd, fcntl.LOCK_EX | fcntl.LOCK_NB),
                    mock.call(fd, fcntl.LOCK_EX),
                ],
            )

    def test_budget_refuses_a_link_in_the_runtime_directory(self):
        with tempfile.TemporaryDirectory() as temp, mock.patch.dict(resources.os.environ, XDG_RUNTIME_DIR=temp):
            (Path(temp) / "hermretro-check.lock").symlink_to(Path(temp) / "target")
            with self.assertRaises(OSError), resources._budget():
                self.fail("followed a link")

    def test_allowed_cores_before_siblings_with_a_stable_fallback(self):
        with tempfile.TemporaryDirectory() as temp, mock.patch.object(resources, "TOPOLOGY", Path(temp)):
            mask = {0, 1, 3, 4, 5, 6, 7, 9}
            self.assertEqual(resources._cpu_selection(mask), [0, 1, 3, 4, 5, 6])
            for cpu in mask:
                path = Path(temp) / f"cpu{cpu}/topology/thread_siblings_list"
                path.parent.mkdir(parents=True)
                path.write_text(f"{cpu // 2 * 2}-{cpu // 2 * 2 + 1}")
            self.assertEqual(resources._cpu_selection(mask), [0, 3, 4, 6, 9, 1])
            self.assertEqual(resources._cpu_selection({3, 7}), [3, 7])

    def test_worker_counts_respect_affinity_and_fall_back_to_host(self):
        with (
            mock.patch.object(common.os, "cpu_count", return_value=20),
            mock.patch.object(common.os, "sched_getaffinity", side_effect=[{2, 5}, OSError()], create=True),
        ):
            self.assertEqual(common.available_cpus(), 2)
            self.assertEqual(common.available_cpus(), 20)
