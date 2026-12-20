from __future__ import annotations

import re
import shlex
from concurrent.futures import ThreadPoolExecutor

from check.common import ROOT, Skip, need, run, tail, test_files

ENGINE_TESTS = [
    "--import",
    "./tests/engine/register.mjs",
    "--test",
    "--test-reporter=spec",
    # Node's default is no limit: a test that hangs would end only with the whole run, unnamed.
    "--test-timeout=120000",
    "tests/engine/**/*.test.mjs",
]
ENGINE_RUNNER = "tools/check/engine-runner.mjs"
DEADLINE = 300
UNFINISHED = re.compile(r"^unfinished after \d+ s: (.*)$", re.M)


def check_engine(args) -> str:
    selected = test_files(args, "engine", ENGINE_TESTS[-1])
    every = sorted(path.relative_to(ROOT).as_posix() for path in ROOT.glob(ENGINE_TESTS[-1]))
    files = every if selected == [ENGINE_TESTS[-1]] else selected
    if not files:
        raise AssertionError(
            f"no engine tests match {ENGINE_TESTS[-1]}\nFIX: check ENGINE_TESTS in tools/check/engine.py"
        )
    node = need("node")
    with ThreadPoolExecutor(max_workers=2) as pool:
        bundle_future = pool.submit(run, [node, "tools/engine/bundle.mjs", "--check"])
        tests_future = pool.submit(run_tests, node, files, selected)
        result = bundle_future.result()
        output = (result.stdout + result.stderr).strip()
        missing = next(
            (
                line
                for line in output.splitlines()
                if line.startswith("esbuild and the engine's packages were not found")
            ),
            None,
        )
        if missing and result.returncode:
            raise Skip(f"{missing}\nFIX: python tools/dev setup")
        if result.returncode:
            # The bundler's own FIX line names its --check run; this one names the command to run instead.
            reason = "\n".join(line for line in output.splitlines() if not line.startswith("FIX:"))
            raise AssertionError(
                tail(reason) + "\nFIX: node tools/engine/bundle.mjs, then commit engine/dist/server.js "
                "with the engine's modules (never edit it by hand)"
            )
        built = output.splitlines()[-1] if output else "ok"
        tested = tests_future.result()
    return f"{built}; {tested}"


def run_tests(node: str, files: list[str], selected: list[str]) -> str:
    tested = run([node, ENGINE_RUNNER, str(DEADLINE), *files])
    said = (tested.stdout + tested.stderr).strip()
    counts = dict(re.findall(r"^\u2139 (pass|fail|skipped) (\d+)$", said, re.M))
    if hung := UNFINISHED.search(said):
        unfinished = hung[1].split()
        raise AssertionError(
            tail(said, 40) + f"\nFIX: {shlex.join(['node', *ENGINE_TESTS[:-1], *unfinished])} never ends: "
            "close the server, child process, watcher or timer its tests leave open"
        )
    if tested.returncode:
        command = ["node", *ENGINE_TESTS[:-1], *selected]
        raise AssertionError(tail(said, 40) + f"\nFIX: {shlex.join(command)}, and fix what fails")
    skipped = f", {counts['skipped']} skipped" if counts.get("skipped", "0") != "0" else ""
    return f"{counts.get('pass', '?')} engine tests passed{skipped}"
