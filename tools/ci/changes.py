"""Select real-engine, comparison and Hermes checks from two revisions.

    python tools/ci/changes.py OLD NEW     prints engine=true or engine=false for $GITHUB_OUTPUT
    python tools/ci/changes.py --hermes OLD NEW     prints hermes=scan, hermes=install or hermes=full
    python tools/ci/changes.py --compare ci|release OLD NEW     prints compare=true or compare=false

A change to plugin.yaml's `version:` line alone does not need the run: the engine run only records the value, its
parsing is tested by the unit tests (tests/repo/test_version.py) and a changed fingerprint by the update job's check.
The shared planner selects acceptance groups across the full comparison range, including cancelled pushes.
Paths come from `git diff --no-renames -z` so a move counts as both sides and no file name can split a line.
"""

from __future__ import annotations

import re
import subprocess
import sys

ENGINE = re.compile(
    r"^(backend/|engine/|player/|tests/acceptance/|__init__\.py$|plugin\.yaml$|tools/check(\.py$|/)|tools/ci/"
    r"|\.github/(workflows|actions)/|profile/)"
)
# Each parallel job already checks its IDs against the manifest. Repeat the entire suite when
# the grouping, execution or evidence changes. Each workflow defines its own matrix.
COMPARISON = {
    "tests/acceptance/broker_acceptance.py",
    "tests/acceptance/fixture.py",
    "tools/check/acceptance.py",
    "tools/check/cli.py",
    "tools/ci/acceptance_ids.json",
    "tools/ci/changes.py",
    "tools/ci/selection.py",
    "tools/ci/verify_selection.py",
    "tools/check/impact.py",
    "tools/ci/coverage_ids.py",
    ".github/workflows/integration.yml",
}
# The same line tools/releasing/versions.py changes (VERSION_LINE there).
VERSION_LINE = re.compile(r"^version:[ \t]*[\"']?([^\"'\s#]+)[\"']?.*$")


def git(*args: str) -> str:
    done = subprocess.run(["git", *args], capture_output=True, text=True)
    if done.returncode:
        sys.exit(
            f"git {' '.join(args)} failed: {done.stderr.strip()}\nFIX: the checkout needs both revisions "
            "(actions/checkout with fetch-depth: 2)"
        )
    return done.stdout


def only_version_line(diff: str) -> bool:
    changed = [line for line in diff.splitlines() if line[:1] in "+-" and not line.startswith(("+++", "---"))]
    removed = [line[1:] for line in changed if line[0] == "-"]
    added = [line[1:] for line in changed if line[0] == "+"]
    return len(removed) == len(added) == 1 and all(VERSION_LINE.match(line) for line in removed + added)


def changed(old: str, new: str) -> list[str]:
    fields = git("diff", "--no-color", "--no-renames", "-z", "--name-only", old, new).split("\0")
    return [path for path in fields if path]


def needs_engine(old: str, new: str) -> bool:
    names = changed(old, new)
    plain = git("diff", "--no-color", "--no-ext-diff", "--no-renames", "-U0", old, new, "--", "plugin.yaml")
    if names == ["plugin.yaml"] and only_version_line(plain):
        return False
    return any(ENGINE.match(name) for name in names)


def hermes_checks(old: str, new: str) -> str:
    """Same-repository PRs and verified dev pushes can narrow Hermes checks. Every tree still gets the install scan."""
    # With renames disabled, each raw record is a header and one path. A move includes a deletion.
    records = git("diff", "--no-renames", "--raw", "-z", old, new).split("\0")
    if records == [""]:
        return "full"
    page = bundle = False
    for header, name in zip(records[:-1:2], records[1::2], strict=True):
        before, after, _, _, status = header.split()
        if (before, after, status) not in {(":000000", "100644", "A"), (":100644", "100644", "M")}:
            return "full"
        if not name.isprintable():
            return "full"
        if name in {"README.md", "AGENTS.md"} or (
            name.startswith((".agents/skills/", ".github/")) and name.endswith(".md")
        ):
            continue
        if name.startswith("page/") and name.endswith("/README.md"):
            continue
        if name.startswith("tests/") and name.endswith((".py", ".test.mjs")):
            continue
        if name == "desktop/plugin.js":
            bundle = True
            continue
        if name in {"page/core/rpc-names.js", "page/core/tool-words.js"}:
            return "full"
        if name.startswith(
            ("page/pages/", "page/app/", "page/core/", "page/areas/", "page/shared/", "page/backgrounds/")
        ) and name.endswith((".js", ".jsx")):
            page = True
            continue
        return "full"
    if bundle and not page:
        return "full"
    return "install" if page else "scan"


def needs_comparison(workflow: str, names: list[str]) -> bool:
    paths = COMPARISON | {f".github/workflows/{workflow}.yml"}
    if workflow == "release":
        # Only Intel carries adaptive timeout samples across acceptance groups.
        paths.update({"tools/ci/release_gate.py", "tests/acceptance/progress.py"})
    return not paths.isdisjoint(names)


def main(argv: list[str]) -> int:
    if len(argv) == 3 and argv[0] == "--hermes":
        print(f"hermes={hermes_checks(*argv[1:])}")
        return 0
    if len(argv) == 4 and argv[0] == "--compare" and argv[1] in ("ci", "release"):
        compare = needs_comparison(argv[1], changed(argv[2], argv[3]))
        print(f"compare={'true' if compare else 'false'}")
        return 0
    if len(argv) != 2:
        print(
            "usage: python tools/ci/changes.py [--hermes | --compare ci|release] OLD NEW\nFIX: pass the two revisions",
            file=sys.stderr,
        )
        return 2
    print(f"engine={'true' if needs_engine(*argv) else 'false'}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
