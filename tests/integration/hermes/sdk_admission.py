"""Check both shipped manifests. Fail on any strict finding outside the reviewed host adapter inventory."""

import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]


def inspect(root):
    from hermes_cli.plugin_validate import validate_plugin_dir

    sys.path.insert(0, str(root))
    from backend.hermes.api import USED

    # The generic CLI reports a module import for managed_scope, whose specific
    # capability is tested separately. Each adapter import is allowed only once.
    remaining = {
        (
            "api_chats.py" if module == "persistence_assembly" else "api.py",
            module if module == "hermes_cli.managed_scope" else f"{module}.{attribute}",
        )
        for module, attribute in USED
    }
    if len(remaining) > 21:
        raise SystemExit("FIX: remove the new non-SDK dependency")
    for package in (root / "skills", root):
        report = validate_plugin_dir(package, require_sdk=True)
        unexpected = []
        for name, ok, detail in report.checks:
            if ok:
                continue
            match = re.fullmatch(
                r"backend/hermes/(api(?:_chats)?\.py):\d+ (\S+): only public hermes_sdk imports are allowed", detail
            )
            if name == "Python SDK" and package == root and match and match.groups() in remaining:
                remaining.remove(match.groups())
                print("Reviewed compatibility import:", detail, flush=True)
            else:
                unexpected.append(f"{name}: {detail}")
        if unexpected:
            raise SystemExit("\n".join(unexpected) + "\nFIX: resolve new SDK or manifest findings")
        print(f"{package.name}: {len(report.failures)} strict findings", flush=True)
    if remaining:
        raise SystemExit(f"FIX: retire unused or newly supported adapter entries: {sorted(remaining)}")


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
