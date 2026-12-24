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
from check import impact, unit_home
from check.impact.partition import batches
from check.paths import PAGE_OUTPUTS, documentation, hermes_for
from ci import changes, release_gate

REPO = release_gate.REPOSITORY
WORKFLOWS = {"ci": "All checks pass", "macos": release_gate.MAC_SUMMARY}
PROVEN = ["proven"]
UNREADABLE = (OSError, HTTPException, subprocess.CalledProcessError, TypeError, ValueError, KeyError)


def public(path):
    with urlopen(f"https://api.github.com/repos/{REPO}/{path}", timeout=6) as response:
        return json.load(response)


def run_jobs(number, api):
    jobs = api(f"actions/runs/{number}/jobs?per_page=100")
    if len(jobs["jobs"]) != jobs["total_count"] or any(j["run_id"] != number for j in jobs["jobs"]):
        raise ValueError("incomplete job listing")
    return jobs["jobs"]


def prior(workflow, current, ancestors, api=public):
    """Newest successful push on this exact first-parent chain, never a PR, dispatch or retry of HEAD."""
    path = f"{workflow}.yml"
    runs = api(f"actions/workflows/{path}/runs?branch=dev&event=push&status=success&per_page=30")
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
        jobs = run_jobs(int(run["id"]), api)
        summary = WORKFLOWS[workflow]
        if workflow == "macos" and any(j["name"] == release_gate.MAC_PARTIAL for j in jobs):
            summary = release_gate.MAC_PARTIAL
        release_gate.require(jobs, {summary}, sha, run["run_attempt"])
        return sha
    return None


def fork(env):
    return env["GITHUB_EVENT_NAME"] == "pull_request" and env.get("HEAD_REPO") != env["GITHUB_REPOSITORY"]


def comparison_base(workflow, env):
    if env["GITHUB_EVENT_NAME"] == "pull_request":
        if fork(env):
            return ""
        return commit("HEAD^1")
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
    except UNREADABLE:
        pass
    return ""


def commit(revision):
    return impact.git(impact.ROOT, "rev-parse", revision).strip()


def passed_on_pull_request(base, env, api=public):
    """A merge repeats its pull request when that run passed on the same tree and parent, and the parent is green.

    A fork's run follows the fork's own workflow, so it proves nothing. A version bump alone keeps its own run for
    the release, and a change to CI keeps it because a pull request does not run the parts only a push does.
    """
    if env["GITHUB_EVENT_NAME"] != "push" or not base or base != commit("HEAD^1"):
        return False
    names = changes.changed(base, "HEAD")
    if names == ["plugin.yaml"] or any(name.startswith((".github/", "tools/ci/")) for name in names):
        return False
    sha, tested = env["GITHUB_SHA"], f"Passed {commit('HEAD^{tree}')} on {base}"
    try:
        [pull] = [p for p in api(f"commits/{sha}/pulls") if p["merge_commit_sha"] == sha]
        if pull["head"]["repo"]["full_name"] != REPO:
            return False
        head = pull["head"]["sha"]
        [run] = api(f"actions/workflows/ci.yml/runs?head_sha={head}&event=pull_request&per_page=1")["workflow_runs"]
        if (
            run["path"] != ".github/workflows/ci.yml"
            or run["head_repository"]["full_name"] != REPO
            or run["event"] != "pull_request"
            or run["conclusion"] != "success"
        ):
            return False
        jobs = run_jobs(int(run["id"]), api)
        release_gate.require(jobs, {WORKFLOWS["ci"]}, head, run["run_attempt"])
        [summary] = [j for j in jobs if j["name"] == WORKFLOWS["ci"]]
        return any(s["name"] == tested and s["conclusion"] == "success" for s in summary["steps"])
    except UNREADABLE:
        return False


# Rehearse shared qualification infrastructure once, as a dependency of the PR gate.
REHEARSE = (
    ".github/actions/",
    "tests/acceptance/",
    "tests/integration/",
    "tools/releasing/",
    "tools/release.py",
    "tools/check/cli.py",
    "tools/check/engine.py",
    "tools/check/engine-runner.mjs",
    "tools/check/unit_shards.py",
    "tools/check/unit_home.py",
    "tools/check/page-runner.mjs",
    "tools/check/impact/",
    "tools/check/paths.py",
    *(
        f".github/workflows/{name}.yml"
        for name in ("ci", "macos", "release", "studio", "integration", "performance", "compatibility", "advisories")
    ),
    *(
        f"tools/ci/{name}.py"
        for name in (
            "toolchain_cache",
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


def fork_scope(names):
    """Allow only documentation and page sources with known generated outputs."""
    if not names or any(not name.isprintable() or name.startswith(REHEARSE) for name in names):
        return None
    if all(documentation(n) for n in names):
        return "docs"
    if (
        all(
            documentation(n) or n in PAGE_OUTPUTS or (n.startswith("page/pages/") and n.endswith((".js", ".jsx")))
            for n in names
        )
        and hermes_for(names) == "install"
    ):
        return "page"
    return None


def fork_plan(scope):
    # No contributor-provided test list. Even a docs fork runs the full Linux unit suite.
    page = scope == "page"
    return impact.Plan(
        [scope],
        "verified fork paths",
        ["unit", "credentials", "scan"] + (["bundle", "lint", "page"] if page else []),
        ["unit", "scan"] + (["lint", "page", "install"] if page else []),
        [],
        None,
        [],
        None if page else [],
    )


def proven_plan():
    modules = [m for m in unit_home.test_modules(impact.ROOT) if m.startswith("tests.repo.")]
    return impact.Plan(PROVEN, "passed on its pull request", ["unit"], ["unit"], [], modules, [], [])


def version_plan(plan):
    return replace(plan, checks=[c for c in plan.checks if c != "acceptance"], parts=[], reason="version only")


def hermes_mode(plan, mode):
    if "validate" in plan.jobs or "update" in plan.jobs:
        return "full"
    if "install" in plan.jobs and mode == "scan":
        return "install"
    return mode


def choose(base, env):
    if fork(env):
        names = fork_paths(env)
        scope = fork_scope(names)
        if scope and changes.hermes_checks(env["BASE_SHA"], env["GITHUB_SHA"]) != "full":
            return fork_plan(scope)
    if not base:
        return impact.full("fork, manual run or no verified history")
    plan = impact.plan(base, local=False)
    # Release version PRs still verify the entire tree and installation, without exercising the broker.
    if (
        env["GITHUB_EVENT_NAME"] == "pull_request"
        and changes.changed(base, "HEAD") == ["plugin.yaml"]
        and not changes.needs_engine(base, "HEAD")
    ):
        return version_plan(plan)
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
    if fork(env) and plan.areas != ["full"] and (not names or plan.areas != [fork_scope(names)]):
        raise ValueError("fork paths no longer match selection")
    rehearsal = names is None or any(path.startswith(REHEARSE) for path in names)
    compare = pr and (names is None or changes.needs_comparison(names))
    partial = plan.areas != ["full"]
    if plan.parts != [p for p in impact.PARTS if p in plan.parts] or bool(plan.parts) != ("acceptance" in plan.checks):
        raise ValueError("invalid acceptance selection")
    if compare and plan.parts != list(impact.PARTS):
        raise ValueError("sequential comparison requires every acceptance group")
    mac = ["macos-latest"] if pr and not rehearsal and "macos" in plan.jobs else []
    # Preserve the install policy for shipped files that have additional non-import dependencies.
    hermes = changes.hermes_checks(base, "HEAD") if base and partial else "full"
    if fork(env) and partial:
        hermes = hermes_for(names)
    proven = plan.areas == PROVEN
    hermes = "scan" if proven else hermes_mode(plan, hermes)
    payload = json.dumps(asdict(plan), sort_keys=True).encode()
    return dict(
        head=env["GITHUB_SHA"],
        base=base,
        tree="" if fork(env) else commit("HEAD^{tree}"),
        proven=proven,
        digest=hashlib.sha256(payload).hexdigest(),
        partial=partial,
        fork_fallback=names is None,
        python=["3.14", "3.11"] if "compatibility" in plan.jobs else ["3.14"],
        page=bool({"lint", "page", "bundle"} & set(plan.checks)),
        hermes=hermes,
        parts=plan.parts,
        batches=batches(plan.parts, pr=pr),
        compare=compare,
        rehearsal=rehearsal,
        mac=mac,
        apple="macos" in plan.jobs,
    )


def bound(env, spec):
    head = commit("HEAD")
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
    if spec["proven"] and (env["GITHUB_EVENT_NAME"] != "push" or base != commit("HEAD^1")):
        raise ValueError("only a merge can repeat a pull request")
    if spec["proven"]:
        plan = proven_plan()
    elif fork(env) and spec.get("fork_fallback") is True:
        plan = impact.full("fork, manual run or no verified history")
    else:
        plan = choose(base, env)
    if schedule(plan, base, env, fork_fallback=spec.get("fork_fallback") is True) != spec:
        raise ValueError("test plan changed")
    return plan


def execute(group, env):
    from check import cli

    spec = json.loads(env["TEST_PLAN"])
    if fork(env):
        # The gate and verifier run on the trusted base. Workers have the amended merge.
        # Recheck both the original and finished trees before running a reduced profile.
        scope = fork_scope(fork_paths(env))
        base = env["BASE_SHA"]
        finished = changes.changed(base, "HEAD")
        if (
            not scope
            or fork_scope(finished) != scope
            or commit("HEAD^1") != base
            or changes.hermes_checks(base, "HEAD") == "full"
        ):
            raise ValueError("finished fork exceeds the selected profile")
        plan = fork_plan(scope)
        if schedule(plan, "", env) != spec:
            raise ValueError("fork schedule changed")
    else:
        plan = bound(env, spec)
    wanted = {"unit": ("unit", "engine"), "compatibility": ("unit",), "page": ("bundle", "lint", "page")}[group]
    checks = [name for name in wanted if name in plan.checks]
    if not checks:
        raise ValueError("empty selection")
    return cli.main([*checks, "--strict"], selection=plan)


def main(workflow, env):
    base = comparison_base(workflow, env)
    if workflow == "ci" and passed_on_pull_request(base, env):
        plan = proven_plan()
    else:
        plan = choose(base, env)
    spec = schedule(plan, base, env)
    if base and env["GITHUB_EVENT_NAME"] == "pull_request":
        from check.impact.report import explanation

        report = explanation(plan, base, local=False)
    else:
        report = plan.report()
    report += "\nRunner groups: " + (", ".join(spec["batches"]) or "none")
    print(report)
    with open(env["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        print("plan=" + json.dumps(spec, separators=(",", ":")), file=output)
    with open(env["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
        print("### Affected checks", file=summary)
        print("\n".join("    " + line for line in report.splitlines()), file=summary)
        hermes = "covered by the pull request" if spec["proven"] else spec["hermes"]
        print(f"\nHermes coverage: {hermes}. Release rehearsal: {spec['rehearsal']}.", file=summary)


if __name__ == "__main__":
    try:
        if sys.argv[1] == "run":
            sys.exit(execute(sys.argv[2], os.environ))
        main(sys.argv[1], os.environ)
    except (OSError, KeyError, ValueError, subprocess.CalledProcessError) as exc:
        sys.exit(f"{exc}\nFIX: verify the checkout and the selected test plan")
