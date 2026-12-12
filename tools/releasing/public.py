"""Prepare a clean copy of the reviewed Desktop harness before touching a public ref."""

from __future__ import annotations

import tempfile
from contextlib import contextmanager
from pathlib import Path

from .remote import Stop, run


@contextmanager
def prepared(state: dict, runtime: str):
    if not runtime or not Path(runtime).is_absolute():
        raise Stop("set HERMES_RUNTIME_PY or pass --hermes-python with the full path of the Hermes Python")
    run(runtime, "-I", "-c", "import hermes_cli")
    with tempfile.TemporaryDirectory(prefix="hermretro-public-") as directory:
        tree = Path(directory) / "candidate"
        run("git", "worktree", "add", "--detach", "-q", str(tree), state["sha"])
        try:
            run("npm", "ci", "--prefix", str(tree / "tools/npm"), "--ignore-scripts", "--no-audit", "--no-fund")
            if run("git", "-C", str(tree), "status", "--porcelain", "--untracked-files=no"):
                raise Stop("Desktop harness checkout changed")
            yield tree / "tools/ci/desktop_install_check.py"
        finally:
            run("git", "worktree", "remove", str(tree))


def verify(state: dict, runtime: str, script: Path):
    source = ["--tag", state["tag"]] if state["rc"] else ["--github"]
    print(run(runtime, "-I", str(script), *source, "--expected-sha", state["sha"]))
