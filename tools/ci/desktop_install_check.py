"""Exercise Desktop's Install from Git against this commit, or --github for the public release.

Run with Hermes's Python and -I. Node drives the Electron review and package copy, calling
back into the same Python for the gateway's install and the opening page's first RPC.
"""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PUBLIC = "https://github.com/ThePickle31/hermretro"


def isolated_env(work: Path) -> dict[str, str]:
    # No inherited tokens, SSH agent, Git configuration or developer profile overrides.
    return {
        "PATH": os.environ["PATH"],
        "HOME": str(work),
        "TMPDIR": str(work),
        "HERMES_HOME": str(work / ".hermes"),
        "GIT_CONFIG_NOSYSTEM": "1",
        "GIT_CONFIG_GLOBAL": os.devnull,
        "GIT_TERMINAL_PROMPT": "0",
        "CLAUDE_CONFIG_DIR": str(work / ".claude"),
        "CODEX_HOME": str(work / ".codex"),
    }


def check(github: bool) -> None:
    source_root = Path(os.environ.get("HERMES_SOURCE", Path.home() / ".hermes/hermes-agent"))
    desktop = source_root.resolve() / "apps" / "desktop"
    with tempfile.TemporaryDirectory(prefix="hermretro-desktop-", dir="/tmp") as folder:
        work = Path(folder).resolve()
        if work.is_relative_to((Path.home() / ".hermes").resolve()):
            sys.exit("FIX: run with /tmp outside your Hermes home")
        source = PUBLIC
        if not github:
            # Give any worktree the repository name Desktop sees on GitHub.
            (work / "hermretro").symlink_to(ROOT, target_is_directory=True)
            source = (work / "hermretro").as_uri()
        command = [
            "node",
            str(HERE / "desktop-install.mjs"),
            str(ROOT / "tools/npm/node_modules"),
            str(desktop),
            sys.executable,
            source,
        ]
        subprocess.run(command, check=True, env=isolated_env(work), cwd=work, stdin=subprocess.DEVNULL, timeout=600)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--github", action="store_true", help="test the public GitHub URL instead of local HEAD")
    args = parser.parse_args(argv)

    try:
        check(args.github)
    except (OSError, subprocess.SubprocessError) as exc:
        print(
            f"{exc}\nFIX: check the failed Desktop step or filesystem operation above and repeat with the same Hermes Python "
            f"and -I tools/ci/desktop_install_check.py{' --github' if args.github else ''}",
            file=sys.stderr,
        )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
