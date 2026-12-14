from __future__ import annotations

import re
import shlex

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


def check_engine(args) -> str:
    files = test_files(args, "engine", ENGINE_TESTS[-1])
    if files == [ENGINE_TESTS[-1]] and not any(ROOT.glob(files[0])):
        raise AssertionError(f"no engine tests match {files[0]}\nFIX: check ENGINE_TESTS in tools/check/engine.py")
    node = need("node")
    result = run([node, "tools/engine/bundle.mjs", "--check"])
    output = (result.stdout + result.stderr).strip()
    missing = next(
        (line for line in output.splitlines() if line.startswith("esbuild and the engine's packages were not found")),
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
    return f"{built}; {run_tests(node, [*ENGINE_TESTS[:-1], *files])}"


def run_tests(node: str, tests: list[str]) -> str:
    tested = run([node, *tests])
    said = (tested.stdout + tested.stderr).strip()
    counts = dict(re.findall(r"^\u2139 (pass|fail|skipped) (\d+)$", said, re.M))
    if tested.returncode:
        raise AssertionError(tail(said, 40) + f"\nFIX: {shlex.join(['node', *tests])}, and fix what fails")
    skipped = f", {counts['skipped']} skipped" if counts.get("skipped", "0") != "0" else ""
    return f"{counts.get('pass', '?')} engine tests passed{skipped}"
