"""Run hermretro's checks, the same way here and in CI.

    python tools/check.py                fast checks: unit, bundle, engine, lint, page, credentials, scan
    python tools/check.py plan           explain affected checks (--json for machine output)
    python tools/check.py affected       run the plan against origin/dev or --base REF
    python tools/check.py marketplace    scan the shipped tree and validate both registrations with Hermes
    python tools/check.py capture        focus on capture (also emulator or compiler)
    python tools/check.py full           fast checks plus the real-engine acceptance run
    python tools/check.py unit page      only the named checks
    python tools/check.py fix            apply the linters' automatic fixes and the Python formatting, then lint
    python tools/check.py finish         the same fixes, then rebuild the generated files and the engine's manifest

Checks: unit (Python unit tests), bundle (generated files match page/), engine (the engine's dist/server.js is what
its modules build, and the engine's tests in tests/engine/ pass), lint (ESLint over page/: the boundaries between pages and a few correctness rules; ruff over the
Python: likely bugs, then one formatting for everyone, from .dev/py, made by python tools/py/setup.py), page (page
tests in jsdom), credentials (plugin credential policy), scan (credentials and
Hermes's install scanner on exactly what a commit would ship: must be "safe"), acceptance
(real engine, compiler and emulator; needs a toolchain: tools/ci/prepare_toolchain.py; --part author, compiler, repeat or play
runs that part of it alone).

Every failure ends with a line starting "FIX:". In GitHub Actions the results also go to the run summary.
Options: --hermes-source DIR (a hermes-agent checkout for the scan; default $HERMES_SOURCE, then
~/.hermes/hermes-agent; an installed Hermes is scanned with its own Python), --strict (CI: a check that cannot run fails instead of being skipped),
--bounded (local Linux: run checks in a separate systemd scope with memory and swap limits).
"""

from __future__ import annotations

import argparse
import hashlib
import shlex
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

from check import check_resources, impact, step_summary
from check.acceptance import check_acceptance
from check.bundle import check_bundle
from check.common import ROOT, Skip, cache_shipped_files, run, shipped_files, tail
from check.credentials import check_credentials
from check.engine import check_engine
from check.lint import check_lint
from check.lint_tools import (
    LINT_SETUP,
    RUFF_CHECK,
    RUFF_FORMAT,
    RUFF_SETUP,
    engine_lint,
    lint_tools_missing,
    page_lint,
    ruff_missing,
)
from check.page import check_page
from check.scan import check_admission, check_scan
from check.unit import check_unit

FAST = ["unit", "bundle", "engine", "lint", "page", "credentials", "scan"]
ALL = FAST + ["acceptance"]


def tree_digest() -> dict[str, str]:
    names = [name for name in shipped_files() if name.endswith((".py", ".js", ".jsx", ".mjs"))]
    return {name: hashlib.sha256((ROOT / name).read_bytes()).hexdigest() for name in names}


def apply_fixes() -> bool:
    if missing := ruff_missing():
        print(f"{missing}\nFIX: {RUFF_SETUP}")
        return False
    before = tree_digest()
    steps = [RUFF_CHECK[:2] + ["--fix", "--quiet", *RUFF_CHECK[2:]], RUFF_FORMAT]
    if node := shutil.which("node"):
        steps.append([*page_lint(node), "--fix"])
        steps.append([*engine_lint(node), "--fix"])
    else:
        print("node is not installed: the page lint's fixes and the engine's format were not applied")
    for cmd in steps:
        run(cmd)
    after = tree_digest()
    changed = sorted(name for name in after if before.get(name) != after[name])
    print(f"fixed {len(changed)} files" + "".join(f"\n  {name}" for name in changed))
    return True


def fix(args) -> int:
    return main(["lint", *(["--strict"] if args.strict else [])]) if apply_fixes() else 1


GENERATED = [
    ["node", "tools/bundle/bundle.mjs"],
    ["node", "tools/engine/bundle.mjs"],
    [sys.executable, "tools/engine/manifest.py", "write"],
]


def finish(args) -> int:
    if not shutil.which("node"):
        print("node is not installed\nFIX: install Node.js 22 or newer, then python tools/dev setup")
        return 1
    if missing := lint_tools_missing():
        print("; ".join(missing) + f"\nFIX: {LINT_SETUP}")
        return 1
    apply_fixes()
    for cmd in GENERATED:
        done = run(cmd)
        if done.returncode:
            said = tail(done.stdout + done.stderr)
            print(said if "FIX:" in said else f"{said}\nFIX: {shlex.join(cmd)}, and fix what it reports")
            return 1
    print("rebuilt the generated files and the engine's manifest")
    return 0


CHECKS = {
    "unit": check_unit,
    "bundle": check_bundle,
    "engine": check_engine,
    "lint": check_lint,
    "page": check_page,
    "credentials": check_credentials,
    "scan": check_scan,
    "marketplace": check_admission,
    "acceptance": check_acceptance,
}


class CheckParser(argparse.ArgumentParser):
    def error(self, message):
        super().error(f"{message}\nFIX: run python tools/check.py --help for valid checks and options")


def main(argv: list[str] | None = None, *, selection: impact.Plan | None = None) -> int:
    parser = CheckParser(description=(__doc__ or "").strip().splitlines()[0])
    parser.add_argument(
        "checks",
        nargs="*",
        help="fast (default), full, plan, affected, capture, emulator, compiler, fix, finish, or check names: "
        + ", ".join(CHECKS),
    )
    parser.add_argument("--hermes-source")
    parser.add_argument("--strict", action="store_true")
    parser.add_argument("--bounded", action="store_true", help="limit a local Linux run in its own systemd scope")
    parser.add_argument(
        "--part", action="append", default=[], help="acceptance: author, compiler, repeat or play (default all)"
    )
    parser.add_argument("--base", help="compare plan or affected with the merge base of REF (default origin/dev)")
    parser.add_argument("--json", action="store_true", help="print the plan as JSON")
    parser.add_argument(
        "--explain", action="store_true", help="show the paths, dependencies and fallback behind a plan"
    )
    parser.add_argument(
        "--replay", type=int, metavar="N", help="model the last N changes ending at --base, default origin/dev"
    )
    args = parser.parse_args(argv)
    if args.explain or args.replay is not None:
        if args.checks != ["plan"] or (args.explain and args.replay is not None):
            parser.error("use plan with either --explain or --replay N")
        if args.replay is not None and args.replay < 1:
            parser.error("replay requires a positive count")
    args.selection = selection
    if args.json and args.checks != ["plan"]:
        parser.error("--json requires plan")
    if args.base is not None and args.checks not in (["plan"], ["affected"]):
        parser.error("--base requires plan or affected")
    if set(args.checks) & {"plan", "affected", *impact.FOCUS} and (args.part or len(args.checks) != 1):
        parser.error("use one selector without --part")
    if args.bounded:
        check_args = (
            (["--strict"] if args.strict else [])
            + ([f"--hermes-source={args.hermes_source}"] if args.hermes_source is not None else [])
            + ([f"--base={args.base}"] if args.base is not None else [])
            + (["--explain"] if args.explain else [])
            + ([f"--replay={args.replay}"] if args.replay else [])
            + (["--json"] if args.json else [])
            + [f"--part={part}" for part in args.part]
        )
        return check_resources.run_bounded(ROOT, check_args + args.checks)
    names = args.checks or ["fast"]
    if args.replay:
        from check.impact.replay import report

        try:
            print(report(args.base or "origin/dev", args.replay, args.json))
            return 0
        except (OSError, ValueError, subprocess.CalledProcessError) as error:
            print(f"{error}\nFIX: check --base and the local Git history", file=sys.stderr)
            return 1
    if names[0] in ("plan", "affected", *impact.FOCUS):
        focus = names[0] if names[0] in impact.FOCUS else None
        choice = impact.plan(args.base or "origin/dev", focus=focus)
        if args.explain:
            from check.impact.report import explanation

            print(explanation(choice, args.base or "origin/dev", args.json), flush=True)
        else:
            print(choice.report(args.json), flush=True)
        if names == ["plan"]:
            return 0
        args.selection = choice
        args.part = choice.parts
        names = choice.checks
    if names == ["fix"]:
        return fix(args)
    if names == ["finish"]:
        return finish(args)
    wanted = [c for name in names for c in (FAST if name == "fast" else ALL if name == "full" else [name])]
    unknown = [name for name in wanted if name not in CHECKS]
    if unknown:
        parser.error("unknown check: " + ", ".join(unknown))

    if "lint" in wanted and (missing := lint_tools_missing()):
        row = ("lint", "FAILED", 0.0, "; ".join(missing) + f"\nnothing else ran\nFIX: {LINT_SETUP}")
        print(f"{row[1]:>7}  {row[0]:<10} {row[2]:5.1f} s  " + row[3].replace("\n", "\n         "), flush=True)
        step_summary.write([row])
        return 1

    def one(name: str) -> tuple[str, str, float, str]:
        start = time.monotonic()
        state, detail = "FAILED", ""
        try:
            state, detail = "ok", CHECKS[name](args)
        except Skip as skip:
            state, detail = ("FAILED" if args.strict else "skipped"), str(skip)
            if args.strict and "\nFIX:" not in detail:
                detail += "\nFIX: install what is missing (see AGENTS.md, \"Commands\")"
        except AssertionError as error:
            state, detail = "FAILED", str(error)
        return name, state, time.monotonic() - start, detail

    def show(row: tuple[str, str, float, str]) -> None:
        name, state, seconds, detail = row
        print(f"{state:>7}  {name:<10} {seconds:5.1f} s  {detail.splitlines()[0] if detail else ''}", flush=True)
        if state != "ok" and "\n" in detail:
            print("\n".join("         " + line for line in detail.splitlines()[1:]), flush=True)

    # CI runs the install scan as a required job. Check credentials even without a local Hermes.
    if "marketplace" in wanted:
        args.strict = True
        wanted.append("scan")
    if "scan" in wanted and "credentials" not in wanted:
        wanted.append("credentials")
    ordered = list(dict.fromkeys(wanted))
    args.with_lint = "lint" in ordered
    alone = ["acceptance"] if "acceptance" in ordered else []
    together = [name for name in ordered if name not in alone]
    rows = []
    with cache_shipped_files():
        with ThreadPoolExecutor(max_workers=max(1, len(together))) as pool:
            for future in as_completed([pool.submit(one, name) for name in together]):
                rows.append(future.result())
                show(rows[-1])
        for name in alone:
            rows.append(one(name))
            show(rows[-1])
    rows.sort(key=lambda row: ordered.index(row[0]))
    step_summary.write(rows)
    return 1 if any(row[1] == "FAILED" for row in rows) else 0
