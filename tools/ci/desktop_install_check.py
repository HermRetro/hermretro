"""Exercise Desktop's Install from Git against this commit, or --github for the public release.

Run with Hermes's Python and -I. Node drives the Electron review and package copy, calling
back into the same Python for the gateway's install and the opening page's first RPC.
"""

from __future__ import annotations

import argparse
import os
import re
import shlex
import subprocess
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PUBLIC = "https://github.com/HermRetro/hermretro"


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


def check(
    github: bool,
    expected: str | None,
    tag: str | None,
    studio: bool,
    preflight: bool = False,
    warm_welcome: bool = False,
    trace_activation: bool = False,
    existing_home: bool = False,
) -> None:
    source_root = Path(os.environ.get("HERMES_SOURCE", Path.home() / ".hermes/hermes-agent"))
    desktop = source_root.resolve() / "apps" / "desktop"
    with tempfile.TemporaryDirectory(
        prefix="hermretro-desktop-", dir=os.environ.get("HERMRETRO_DESKTOP_TMP", "/tmp")
    ) as folder:
        work = Path(folder).resolve()
        if work.is_relative_to((Path.home() / ".hermes").resolve()):
            sys.exit("FIX: run with /tmp outside your Hermes home")
        source = PUBLIC
        env = isolated_env(work)
        if studio:
            env["HERMRETRO_TEST_START"] = str(time.monotonic())
        if existing_home:
            env["HERMRETRO_TEST_INITIALIZED"] = "1"
        if preflight:
            env["HERMRETRO_TEST_DESKTOP_PREFLIGHT"] = "1"
        if tag:
            # Desktop reviews the tip of the default branch. For an RC, give it a detached public clone.
            subprocess.run(
                ["git", "clone", "--depth=1", "--branch", tag, PUBLIC, "hermretro"],
                check=True,
                env=env,
                cwd=work,
                stdin=subprocess.DEVNULL,
                timeout=180,
            )
            source = (work / "hermretro").as_uri()
        elif not github:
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
        if expected:
            command.append(expected)
        subprocess.run(command, check=True, env=env, cwd=work, stdin=subprocess.DEVNULL, timeout=600)
        if studio:
            if trace_activation:
                env["HERMRETRO_TEST_TRACE"] = "1"
            if warm_welcome:
                env["HERMRETRO_TEST_WARM_WELCOME"] = "1"
            env["PATH"] = os.pathsep.join([str(Path(sys.executable).parent), env["PATH"]])
            subprocess.run(
                [sys.executable, "-I", str(HERE / "studio_check.py")],
                cwd=work,
                env=env,
                check=True,
                stdin=subprocess.DEVNULL,
                timeout=1800,
            )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--github", action="store_true", help="test the public GitHub URL instead of local HEAD")
    parser.add_argument("--expected-sha", help="require this exact reviewed and installed Git commit")
    parser.add_argument("--tag", help="clone a public RC tag into the disposable home before Desktop review")
    parser.add_argument("--studio", action="store_true", help="exercise first-run profile creation and reopen")
    parser.add_argument(
        "--preflight", action="store_true", help="run Desktop's default plugin preflight before installation"
    )
    parser.add_argument(
        "--warm-welcome", action="store_true", help="read welcome and begin setup in the same studio process"
    )
    parser.add_argument("--trace-activation", action="store_true", help="time Hermes activation phases (Python 3.12+)")
    parser.add_argument(
        "--existing-home", action="store_true", help="finish installing default plugins before the gateway install"
    )
    args = parser.parse_args(argv)
    if args.existing_home and (args.preflight or not args.studio):
        parser.error("--existing-home requires --studio without --preflight")
    if args.trace_activation and (not args.studio or not hasattr(sys, "monitoring")):
        parser.error("--trace-activation requires --studio and Python 3.12+")
    if args.warm_welcome and not args.studio:
        parser.error("--warm-welcome requires --studio")
    if args.expected_sha is not None and not re.fullmatch("[a-f0-9]{40}", args.expected_sha):
        parser.error("--expected-sha must be a full commit ID")
    if args.tag and (
        args.github or not args.expected_sha or not re.fullmatch(r"v[0-9]+\.[0-9]+\.[0-9]+-rc\.[0-9]+", args.tag)
    ):
        parser.error("--tag requires an RC tag and --expected-sha, without --github")

    try:
        check(
            args.github,
            args.expected_sha,
            args.tag,
            args.studio,
            args.preflight,
            args.warm_welcome,
            args.trace_activation,
            args.existing_home,
        )
    except (OSError, subprocess.SubprocessError) as exc:
        print(
            f"{exc}\nFIX: check the failed Desktop step or filesystem operation above and repeat with the same Hermes Python "
            f"and -I tools/ci/desktop_install_check.py {shlex.join(sys.argv[1:] if argv is None else argv)}",
            file=sys.stderr,
        )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
