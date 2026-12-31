"""Check both shipped manifests. Reject every strict SDK finding."""

import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]


def inspect(root):
    from hermes_cli.plugin_validate import validate_plugin_dir
    from pm import ensure

    # Desktop validation uses Hermes's pinned Node, even when Node is already on PATH.
    ensure("node", explicit=True)
    for package in (root / "skills", root):
        report = validate_plugin_dir(package, require_sdk=True)
        if report.failures or report.warnings:
            failures = [f"{name}: {detail}" for name, ok, detail in report.checks if not ok]
            failures.extend(report.warnings)
            raise SystemExit("\n".join(failures) + "\nFIX: resolve all SDK and manifest findings")
        print(f"{package.name}: 0 strict findings", flush=True)


def main():
    # Match a clean Git install. Ignore untracked dependencies, work logs and local Hermes checkouts.
    with tempfile.TemporaryDirectory(prefix="hr-admission-") as directory:
        work = Path(directory).resolve()
        package = work / "hermretro"
        package.mkdir()
        files = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT)
        for name in os.fsdecode(files).split("\0"):
            if name:
                (package / name).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(ROOT / name, package / name, follow_symlinks=False)
        subprocess.run(
            [sys.executable, "-I", "-B", __file__, "--worker"],
            cwd=work,
            env=dict(
                PATH=os.environ["PATH"],
                HOME=str(work),
                HERMES_HOME=str(work / ".hermes"),
                HERMES_RUNTIME_DIR=str(work / "tools"),
                TMPDIR=str(work),
                HERMES_DISABLE_LAZY_INSTALLS="1",
            ),
            check=True,
            timeout=300,
            stdin=subprocess.DEVNULL,
        )


if __name__ == "__main__":
    if sys.argv[1:] == ["--worker"]:
        inspect(Path.cwd() / "hermretro")
    else:
        main()
