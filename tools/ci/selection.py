"""Bind Actions jobs to one comparison base and the shared test plan."""

from __future__ import annotations

import hashlib
import json
import os
import re
import subprocess
import sys
from dataclasses import asdict, replace
from http.client import HTTPException
from pathlib import Path
from urllib.request import urlopen

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from check import impact
from ci import changes, release_gate

REPO = release_gate.REPOSITORY
WORKFLOWS = {"ci": "All checks pass", "macos": release_gate.MAC_SUMMARY}


def public(path):
    with urlopen(f"https://api.github.com/repos/{REPO}/actions/{path}", timeout=6) as response:
        return json.load(response)


def prior(workflow, current, ancestors, api=public):
    """Newest successful push on this exact first-parent chain, never a PR, dispatch or retry of HEAD."""
    path = f"{workflow}.yml"
    runs = api(f"workflows/{path}/runs?branch=dev&event=push&status=success&per_page=30")
    by_sha = {}
    for run in runs["workflow_runs"]:
        sha = run["head_sha"]
        if sha not in ancestors or str(run["id"]) == current:
            continue
        if (
            run["path"] != ".github/workflows/" + path
            or run["repository"]["full_name"] != REPO
            or run["head_repository"]["full_name"] != REPO
            or run["event"] != "push"
            or run["head_branch"] != "dev"
            or run["status"] != "completed"
            or run["conclusion"] != "success"
            or sha in by_sha
        ):
            return None
        by_sha[sha] = run
    for sha in ancestors:
        if sha not in by_sha:
            continue
        run = by_sha[sha]
        number = int(run["id"])
        jobs = api(f"runs/{number}/jobs?per_page=100")
        if len(jobs["jobs"]) != jobs["total_count"] or any(j["run_id"] != number for j in jobs["jobs"]):
            return None
        summary = WORKFLOWS[workflow]
        if workflow == "macos" and any(j["name"] == release_gate.MAC_PARTIAL for j in jobs["jobs"]):
            summary = release_gate.MAC_PARTIAL
        release_gate.require(jobs["jobs"], {summary}, sha, run["run_attempt"])
        return sha
    return None


def fork(env):
    return env["GITHUB_EVENT_NAME"] == "pull_request" and env.get("HEAD_REPO") != env["GITHUB_REPOSITORY"]


def comparison_base(workflow, env):
    if env["GITHUB_EVENT_NAME"] == "pull_request":
        if fork(env):
            return ""
        return impact.git(impact.ROOT, "rev-parse", "HEAD^1").strip()
    if (
        env["GITHUB_EVENT_NAME"] != "push"
        or env["GITHUB_REPOSITORY"] != REPO
        or env["GITHUB_REF"] != "refs/heads/dev"
        or env.get("PUSH_FORCED") != "false"
    ):
        return ""
    try:
        head, *ancestors = impact.git(impact.ROOT, "rev-list", "--first-parent", "-32", "HEAD").splitlines()
        if head == env["GITHUB_SHA"] and ancestors:
            base = prior(workflow, env["GITHUB_RUN_ID"], ancestors)
            if base:
                return base
    except (OSError, HTTPException, subprocess.CalledProcessError, TypeError, ValueError, KeyError):
        pass
    return ""


# Rehearse shared qualification infrastructure once, as a dependency of the PR gate.
REHEARSE = (
    ".github/actions/",
    "tests/acceptance/",
    "tools/releasing/",
    "tools/release.py",
    "tools/check/cli.py",
    "tools/check/engine.py",
    "tools/check/unit_shards.py",
    "tools/check/unit_weights.json",
    "tools/check/impact.py",
    "tools/check/dependencies.py",
    *(
        f".github/workflows/{name}.yml"
        for name in ("ci", "macos", "release", "integration", "performance", "compatibility", "advisories")
    ),
    *(
        f"tools/ci/{name}.py"
        for name in (
            "toolchain_cache",
            "compiler_benchmark",
            "performance",
            "release_gate",
            "install_matrix",
            "studio_check",
            "coverage_ids",
            "changes",
            "selection",
            "verify_selection",
        )
    ),
    "tools/ci/acceptance_ids.json",
)


def choose(base, env):
    if not base:
        return impact.full("fork, manual run or no verified history")
    plan = impact.plan(base, local=False)
    # Release version PRs still verify the entire tree and installation, without exercising the broker.
    if (
        env["GITHUB_EVENT_NAME"] == "pull_request"
        and changes.changed(base, "HEAD") == ["plugin.yaml"]
        and not changes.needs_engine(base, "HEAD")
    ):
        return replace(plan, checks=[c for c in plan.checks if c != "acceptance"], parts=[], reason="version only")
    return plan


def fork_paths(env):
    """The checkout contains trusted base code. Read the fork's merge as Git data only."""
    head, base = env["GITHUB_SHA"], env["BASE_SHA"]
    try:
        if impact.git(impact.ROOT, "rev-parse", head + "^1").strip() != base:
            return None
        return sorted(
            impact.paths(impact.ROOT, "diff", "--no-ext-diff", "--no-renames", "--name-only", "-z", base, head, "--")
        )
    except (OSError, ValueError, subprocess.CalledProcessError):
        return None


def schedule(plan, base, env, *, fork_fallback=False):
    pr = env["GITHUB_EVENT_NAME"] == "pull_request"
    names = changes.changed(base, "HEAD") if pr and base else []
    if fork(env):
        # A recovered fetch must not narrow the full schedule already selected by the trusted gate.
        names = None if fork_fallback else fork_paths(env)
    rehearsal = names is None or any(path.startswith(REHEARSE) for path in names)
    compare = pr and (names is None or changes.needs_comparison("ci", names))
    partial = plan.areas != ["full"]
    if plan.parts != [p for p in impact.PARTS if p in plan.parts] or bool(plan.parts) != ("acceptance" in plan.checks):
        raise ValueError("invalid acceptance selection")
    if compare and plan.parts != list(impact.PARTS):
        raise ValueError("sequential comparison requires every acceptance group")
    mac = []
    if pr and not rehearsal and "macos" in plan.jobs:
        mac.append("macos-latest")
        if not partial or "capture" in plan.areas:
            mac.append("macos-15-intel")
    # Preserve the install policy for shipped files that have additional non-import dependencies.
    hermes = changes.hermes_checks(base, "HEAD") if base and partial else "full"
    if "validate" in plan.jobs or "update" in plan.jobs:
        hermes = "full"
    elif "install" in plan.jobs and hermes == "scan":
        hermes = "install"
    payload = json.dumps(asdict(plan), sort_keys=True).encode()
    return dict(
        head=env["GITHUB_SHA"],
        base=base,
        digest=hashlib.sha256(payload).hexdigest(),
        partial=partial,
        fork_fallback=names is None,
        python=["3.14", "3.11"] if "compatibility" in plan.jobs else ["3.14"],
        page=bool({"lint", "page", "bundle"} & set(plan.checks)),
        hermes=hermes,
        parts=plan.parts,
        compare=compare,
        rehearsal=rehearsal,
        mac=mac,
        apple="macos" in plan.jobs,
    )


def bound(env, spec):
    head = impact.git(impact.ROOT, "rev-parse", "HEAD").strip()
    if head != (env["BASE_SHA"] if fork(env) else env["GITHUB_SHA"]):
        raise ValueError("checkout does not match the event")
    base = spec["base"]
    if env["GITHUB_EVENT_NAME"] == "pull_request":
        if base != comparison_base("ci", env):
            raise ValueError("wrong merge parent")
    elif base and (
        env["GITHUB_EVENT_NAME"] != "push"
        or not re.fullmatch("[0-9a-f]{40}", base)
        or base not in impact.git(impact.ROOT, "rev-list", "--first-parent", "-32", "HEAD").splitlines()[1:]
    ):
        raise ValueError("unexpected comparison base")
    plan = choose(base, env)
    if schedule(plan, base, env, fork_fallback=spec.get("fork_fallback") is True) != spec:
        raise ValueError("test plan changed")
    return plan


def execute(group, env):
    from check import cli

    plan = bound(env, json.loads(env["TEST_PLAN"]))
    wanted = {"unit": ("unit", "engine"), "compatibility": ("unit",), "page": ("bundle", "lint", "page")}[group]
    checks = [name for name in wanted if name in plan.checks]
    if not checks:
        raise ValueError("empty selection")
    return cli.main([*checks, "--strict"], selection=plan)


def main(workflow, env):
    base = comparison_base(workflow, env)
    plan = choose(base, env)
    spec = schedule(plan, base, env)
    report = plan.report()
    print(report)
    with open(env["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        print("plan=" + json.dumps(spec, separators=(",", ":")), file=output)
    with open(env["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
        print("### Affected checks", file=summary)
        print("\n".join("    " + line for line in report.splitlines()), file=summary)
        print(f"\nHermes coverage: {spec['hermes']}. Release rehearsal: {spec['rehearsal']}.", file=summary)


if __name__ == "__main__":
    try:
        if sys.argv[1] == "run":
            sys.exit(execute(sys.argv[2], os.environ))
        main(sys.argv[1], os.environ)
    except (OSError, KeyError, ValueError, subprocess.CalledProcessError) as exc:
        sys.exit(f"{exc}\nFIX: verify the checkout and the selected test plan")
