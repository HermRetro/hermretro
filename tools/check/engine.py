from __future__ import annotations

import re
import shlex

from check.common import ROOT, Skip, need, run, tail, test_files

SWIFT_TESTS = {
    "swift": "tests/engine/native-capture-swift.test.mjs",
    "scaler": "tests/engine/native-capture-benchmark.test.mjs",
    "replay": "tests/engine/native-replay.test.mjs",
}
ENGINE_FLAGS = [
    "--import",
    "./tests/engine/register.mjs",
    "--test",
    "--test-reporter=spec",
]
ENGINE_TESTS = [
    *ENGINE_FLAGS,
    # Node's default is no limit: a test that hangs would end only with the whole run, unnamed.
    "--test-timeout=120000",
    "tests/engine/**/*.test.mjs",
]


def engine_schedule(args, *, macos: bool) -> tuple[list[str], dict[str, str]]:
    """Validate before splitting. A Swift-only plan leaves just the bundle check in the parallel phase."""
    pattern = ENGINE_TESTS[-1]
    files = test_files(args, "engine", pattern)
    if files == [pattern]:
        found = sorted(path.relative_to(ROOT).as_posix() for path in ROOT.glob(pattern))
        if not found:
            raise AssertionError(
                f"no engine tests match {pattern}\nFIX: point ENGINE_TESTS in tools/check/engine.py at them"
            )
        if macos:
            files = found
    if not macos:
        return files, {}
    swift = {name: path for name, path in SWIFT_TESTS.items() if path in files}
    return [path for path in files if path not in swift.values()], swift


def check_engine(args) -> str:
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
    if not args.engine_files:
        return built
    tests = [*ENGINE_TESTS[:-1], *args.engine_files]
    return f"{built}; {run_tests(node, tests)}"


def check_swift(args, *, name: str) -> str:
    # Only the recording test builds four programs. The scaler and replay use the regular engine timeout.
    flags = [*ENGINE_FLAGS, "--test-timeout=300000"] if name == "swift" else ENGINE_TESTS[:-1]
    return run_tests(need("node"), [*flags, args.swift_tests[name]])


def run_tests(node: str, tests: list[str]) -> str:
    tested = run([node, *tests])
    said = (tested.stdout + tested.stderr).strip()
    counts = dict(re.findall(r"^\u2139 (pass|fail|skipped) (\d+)$", said, re.M))
    if tested.returncode:
        raise AssertionError(tail(said, 40) + f"\nFIX: {shlex.join(['node', *tests])}, and fix what fails")
    skipped = f", {counts['skipped']} skipped" if counts.get("skipped", "0") != "0" else ""
    return f"{counts.get('pass', '?')} engine tests passed{skipped}"
