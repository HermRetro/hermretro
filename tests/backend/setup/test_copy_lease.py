import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import unittest
from pathlib import Path
from unittest import mock

from backend.toolchain import copy_lease


class Lease(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.copy = Path(temp.name) / "engine-2.0.1-0123456789ab"
        self.copy.mkdir()
        copy_lease.create(self.copy)  # published with it

    def is_unused(self) -> bool:
        with copy_lease.unused(self.copy) as unused:
            return unused

    def test_a_free_copy_is_unused(self):
        self.assertTrue(self.is_unused())

    def test_a_copy_from_before_leases_is_in_use_unless_the_caller_knows_better(self):
        copy_lease.path_for(self.copy).unlink()
        self.assertFalse(self.is_unused())
        self.assertFalse(copy_lease.path_for(self.copy).exists())
        with copy_lease.unused(self.copy, unleased_is_unused=True) as unused:  # the broker is stopped
            self.assertTrue(unused)

    def test_a_copy_not_there_yet_is_unused(self):
        with copy_lease.unused(self.copy.with_name("engine-2.0.2-0123456789ab")) as unused:
            self.assertTrue(unused)

    def test_a_worker_waiting_on_a_removed_lease_learns_the_copy_went(self):
        # It opened the lease file and waits for its lock while a removal holds it, then deletes copy and lease.
        waiting, outcome = threading.Event(), []
        real_flock = copy_lease.fcntl.flock

        def flock(descriptor, operation):
            if operation == copy_lease.fcntl.LOCK_SH:
                waiting.set()
            return real_flock(descriptor, operation)

        def worker():
            try:
                outcome.append(copy_lease.hold(self.copy))
            except FileNotFoundError as error:
                outcome.append(error)

        with mock.patch.object(copy_lease.fcntl, "flock", flock), copy_lease.unused(self.copy) as unused:
            self.assertTrue(unused)
            thread = threading.Thread(target=worker)
            thread.start()
            self.assertTrue(waiting.wait(10), "the worker never reached its lock")
            self.copy.rmdir()  # removed under the exclusive lease, the lease file with it
            copy_lease.path_for(self.copy).unlink()
        thread.join(10)
        self.assertIsInstance(outcome[0], FileNotFoundError, "it holds the old file's lock as if the copy were there")

    def test_a_worker_keeps_the_lease_after_its_starter_lets_go(self):
        lease = copy_lease.hold(self.copy)
        worker = subprocess.Popen(  # what EngineProcess starts, with the lease passed down (keep_fds)
            [sys.executable, "-c", "import sys; sys.stdin.read()"], stdin=subprocess.PIPE, pass_fds=(lease,)
        )
        self.addCleanup(worker.wait, 10)
        os.close(lease)  # the broker's own descriptor, closed once the worker runs (or the broker died)
        self.assertFalse(self.is_unused(), "the worker still runs in it")
        worker.stdin.close()  # the worker exits
        worker.wait(10)
        self.assertTrue(self.is_unused())

    def test_a_removal_holding_it_holds_it_alone(self):
        with copy_lease.unused(self.copy) as unused:
            self.assertTrue(unused)
            self.assertFalse(self.is_unused(), "a second removal or a replacement waits its turn")


LAUNCHER = Path(__file__).resolve().parents[3] / "engine" / "scripts" / "start-mcp.mjs"


@unittest.skipUnless(shutil.which("node"), "node is missing")
class Launcher(unittest.TestCase):
    def test_server_runs_in_the_launcher_with_the_inherited_descriptors(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "runtime"
            root.mkdir()
            shutil.copyfile(LAUNCHER.parents[1] / "package.json", root / "package.json")
            (root / "dist").mkdir()
            (root / "dist/server.js").write_text(
                'import { fstatSync } from "node:fs";'
                'console.log(JSON.stringify([process.pid, ...process.argv.slice(2).map(n => fstatSync(Number(n)).ino)]));'
            )
            held = copy_lease.hold(root)
            self.addCleanup(os.close, held)
            cli = os.dup(held)
            self.addCleanup(os.close, cli)
            for leases in ((), (held,), (held, cli)):
                with subprocess.Popen(
                    ["node", LAUNCHER, *map(str, leases)],
                    pass_fds=leases,
                    stdout=subprocess.PIPE,
                    text=True,
                    env={**os.environ, "GB_STUDIO_RUNTIME_ROOT": str(root)},
                ) as process:
                    output, _ = process.communicate(timeout=30)
                    self.assertEqual(process.returncode, 0)
                    self.assertEqual(json.loads(output), [process.pid, *[os.fstat(fd).st_ino for fd in leases]])
