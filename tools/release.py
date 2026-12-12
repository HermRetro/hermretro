"""Owner release command. Start once, prepare or resume, read the draft, then publish its exact tag.

    python tools/release.py start [--rc] [--wait]
    python tools/release.py status
    python tools/release.py refresh TAG      # accept successful reruns of the original checks
    python tools/release.py abandon TAG      # only before the draft
    python tools/release.py recover GOOD_TAG # propose a new patch PR after a bad release
    python tools/release.py prepare [--wait] [--highlights TEXT] [--actions TEXT] [--limitations TEXT] [--testing TEXT]
    python tools/release.py publish vX.Y.Z --hermes-python PATH

Exit 2 means waiting for a version pull request or checks. Only publish can advance main.
"""

from __future__ import annotations

import argparse
import json
import os
import secrets
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ci import release_gate as gate
from releasing import checks, notes, public, recovery, remote
from releasing.remote import WAITING, Stop, run

REMOTE, BASE, MAIN = "origin", "dev", "main"
VERSION_LINE = re.compile(r"^version:[ \t]*[\"']?([^\"'\s#]+)[\"']?.*$", re.MULTILINE)
STABLE_TAG = re.compile(r"^v(\d+)\.(\d+)\.(\d+)$")
RC_TAG = re.compile(r"^v(\d+\.\d+\.\d+)-rc\.(\d+)$")


def manifest_version(text: str) -> str:
    match = VERSION_LINE.search(text)
    if not match:
        raise Stop("plugin.yaml has no version: line")
    return match.group(1)


def with_version(text: str, version: str) -> str:
    match = VERSION_LINE.search(text)
    if not match:
        raise Stop("plugin.yaml has no version: line")
    return text[: match.start(1)] + version + text[match.end(1) :]


def parse(version: str) -> tuple[int, int, int]:
    match = STABLE_TAG.match(f"v{version}")
    if not match:
        raise Stop(f"{version!r} is not X.Y.Z")
    return tuple(int(part) for part in match.groups())


def next_patch(version: str) -> str:
    major, minor, patch = parse(version)
    return f"{major}.{minor}.{patch + 1}"


def last_stable(tags: list[str]) -> str | None:
    stable = [tuple(int(part) for part in match.groups()) for tag in tags if (match := STABLE_TAG.match(tag))]
    return ".".join(map(str, max(stable))) if stable else None


def last_rc(tags: list[str], version: str) -> str | None:
    numbers = [int(match.group(2)) for tag in tags if (match := RC_TAG.match(tag)) and match.group(1) == version]
    return f"v{version}-rc.{max(numbers)}" if numbers else None


def next_rc(tags: list[str], version: str) -> str:
    latest = last_rc(tags, version)
    return f"v{version}-rc.{int(latest.rsplit('.', 1)[1]) + 1 if latest else 1}"


def version_pull_request(version: str) -> None:
    branch = f"chore/release-{version}"
    prs = json.loads(run("gh", "pr", "list", "--head", branch, "--base", BASE, "--state", "all", "--json", "state,url"))
    if live := [pr for pr in prs if pr["state"] == "OPEN"]:
        raise Stop(f"the version pull request is {live[0]['url']}: merge it when CI is green, then run again", WAITING)
    if closed := [pr for pr in prs if pr["state"] == "CLOSED"]:
        raise Stop(
            f"{closed[0]['url']} was closed without merging: reopen it, or delete the branch {branch} on "
            f"{REMOTE}, then run again"
        )
    if run("git", "ls-remote", "--heads", REMOTE, branch):
        # An earlier run pushed the branch, then stopped before the pull request: open it if it is only the version.
        run("git", "fetch", "-q", REMOTE, branch)
        changed = run("git", "diff", "--name-only", f"{REMOTE}/{BASE}...{REMOTE}/{branch}").split()
        said = manifest_version(run("git", "show", f"{REMOTE}/{branch}:plugin.yaml"))
        parent = run("git", "merge-base", f"{REMOTE}/{BASE}", f"{REMOTE}/{branch}")
        expected = with_version(run("git", "show", f"{parent}:plugin.yaml"), version)
        if (
            changed != ["plugin.yaml"]
            or said != version
            or run("git", "show", f"{REMOTE}/{branch}:plugin.yaml") != expected
        ):
            raise Stop(
                f"{REMOTE}/{branch} changes {changed} to version {said}, not only the version line to {version}: "
                "delete that branch, then run again"
            )
    else:
        with tempfile.TemporaryDirectory(prefix="hermretro-release-") as folder:
            tree = Path(folder) / "tree"
            run("git", "worktree", "add", "-q", "--detach", str(tree), f"{REMOTE}/{BASE}")
            try:
                manifest = tree / "plugin.yaml"
                manifest.write_text(with_version(manifest.read_text(encoding="utf-8"), version), encoding="utf-8")
                run("git", "-C", str(tree), "commit", "-q", "-am", f"chore(release): version {version}")
                run("git", "-C", str(tree), "push", "-q", REMOTE, f"HEAD:refs/heads/{branch}")
            finally:
                run("git", "worktree", "remove", str(tree))
    title, body = (
        f"chore(release): version {version}",
        f"## Summary\n\nSet the plugin version to {version}.\n\n## Why\n\nPrepare the next release.\n\n## Testing\n\nCI checks the version change. Full qualification follows the merge.",
    )
    url = run("gh", "pr", "create", "--base", BASE, "--head", branch, "--title", title, "--body", body)
    raise Stop(f"opened {url}: merge it when CI is green, then run again", WAITING)


def releases() -> dict[str, dict]:
    pages = json.loads(run("gh", "api", "--paginate", "--slurp", "repos/{owner}/{repo}/releases?per_page=100"))
    result = {}
    for page in pages:
        for item in page:
            tag = item["tag_name"]
            if tag in result:
                raise Stop(f"more than one release for {tag}")
            result[tag] = item
    return result


def stable(made: dict) -> str:
    last = last_stable(
        [name for name, r in made.items() if not r["draft"] and not r["prerelease"] and r["published_at"]]
    )
    if not last:
        raise Stop("no published stable release to upgrade from")
    return f"v{last}"


def manifest(sha: str) -> str:
    return run("git", "show", f"{sha}:plugin.yaml")


def claim(tip, refs, made, rc: bool):
    previous = stable(made)
    sha, baseline = refs[remote.DEV], refs[remote.MAIN]
    if refs.get(f"refs/tags/{previous}") != baseline or manifest_version(manifest(baseline)) != previous[1:]:
        raise Stop("main, manifest and published release disagree. Reconcile the earlier release first")
    tags = {key.removeprefix("refs/tags/") for key in refs if key.startswith("refs/tags/v")}
    unfinished = [
        name
        for name in tags | made.keys()
        if (STABLE_TAG.fullmatch(name) or RC_TAG.fullmatch(name))
        and (name not in made or made[name]["draft"] or name not in tags)
    ]
    if unfinished or any(key.startswith("refs/heads/release-candidates/") for key in refs):
        raise Stop(f"unreconciled candidate, tag or draft: {unfinished}")
    if sha == baseline or run("git", "merge-base", baseline, sha) != baseline:
        raise Stop("dev has no releasable changes or no longer descends from main")
    current, before = manifest(sha), manifest(baseline)
    version = manifest_version(current)
    if version == previous[1:]:
        version_pull_request(next_patch(version))
    if version != next_patch(previous[1:]):
        raise Stop("the release must be exactly one patch after the published version")
    tag = next_rc(list(tags), version) if rc else f"v{version}"
    hermes = run(
        "git", "ls-remote", "--exit-code", "https://github.com/NousResearch/hermes-agent.git", "refs/heads/main"
    ).split()[0]
    apple = checks.apple_source(sha)
    branch = f"release-candidates/{tag}/{baseline}/{hermes}/{apple}/{secrets.token_hex(8)}"
    if not gate.CANDIDATE.fullmatch(branch):
        raise Stop("invalid candidate revisions")
    pinned = run("git", "show", f"{sha}:.github/workflows/ci.yml")
    minimum = re.search(r"^  HERMES_REF: ([a-f0-9]{40})$", pinned, re.M)
    if not minimum:
        raise Stop("CI has no pinned minimum Hermes commit")
    state = dict(
        phase="checking",
        tag=tag,
        rc=rc,
        sha=sha,
        previous=previous,
        baseline=baseline,
        requires=notes.requirement(current),
        previous_requires=notes.requirement(before),
        branch=branch,
        apple=apple,
        hermes=hermes,
        minimum=minimum[1],
    )
    return remote.transition(tip, state, (remote.candidate_ref(state), "", sha)), state


def verify_refs(tip: str, state: dict, refs: dict):
    sha, tag, before = state["sha"], state["tag"], state["baseline"]
    branch = gate.CANDIDATE.fullmatch(state["branch"])
    if (
        not branch
        or any(state[name] != value for name, value in branch.groupdict().items())
        or state["rc"] != bool(RC_TAG.fullmatch(tag))
    ):
        raise Stop("the candidate does not match the journal")
    promoted = state["phase"] in ("promoted", "published")
    if (
        refs.get(remote.CONTROL) != tip
        or refs.get(f"refs/tags/{state['previous']}") != before
        or refs.get(remote.tag_ref(state)) != (sha if promoted else None)
        or refs[remote.MAIN] != (sha if promoted and not state["rc"] else before)
        or refs.get(remote.candidate_ref(state)) != (None if state["phase"] in ("published", "abandoned") else sha)
    ):
        raise Stop("the release journal, candidate, baseline, tag or main changed")
    if (
        manifest_version(manifest(sha)) != tag[1:].split("-")[0]
        or sha == before
        or run("git", "merge-base", before, sha) != before
        or run("git", "merge-base", sha, refs[remote.DEV]) != sha
    ):
        raise Stop("the candidate version or ancestry changed")


def check_draft(item: dict, state: dict, *, published=False):
    if (
        item["tag_name"] != state["tag"]
        or item["target_commitish"] != state["sha"]
        or item["prerelease"] != state["rc"]
        or item["draft"] == published
        or item["id"] != state["release_id"]
        or notes.digest(item["body"] or "") != state["notes_digest"]
        or bool(item["published_at"]) != published
    ):
        raise Stop("unexpected release ID, tag, target, type, publication state or notes")


def draft(tip, state, args):
    state["evidence"] = checks.verified(state, args.wait, args.retry_infra)
    body = notes.compose(state, args.highlights, args.actions, args.limitations, args.testing)
    state["notes_digest"] = notes.digest(body)
    verify_refs(tip, state, remote.refs())
    made = releases()
    if stable(made) != state["previous"]:
        raise Stop("the published upgrade baseline changed")
    item = made.get(state["tag"])
    if not item:
        payload = dict(
            tag_name=state["tag"],
            name=state["tag"],
            target_commitish=state["sha"],
            draft=True,
            prerelease=state["rc"],
            body=body,
        )
        item = json.loads(run("gh", "api", "repos/{owner}/{repo}/releases", "--input", "-", data=json.dumps(payload)))
    state.update(phase="ready", release_id=item["id"])
    check_draft(item, state)
    remote.transition(tip, state)
    print(f"Read {item['html_url']} before publishing\n{body}")


def promote_and_verify(tip, state, runtime, script, item, made):
    if state["phase"] == "ready":
        check_draft(item, state)
        if stable(made) != state["previous"] or checks.qualify(state) != state["evidence"]:
            raise Stop("the baseline or qualified runs changed. Prepare fresh evidence first")
        verify_refs(tip, state, remote.refs())
        tip = remote.promote(tip, state)
        state["phase"] = "promoted"
    verify_refs(tip, state, remote.refs())
    check_draft(item, state)
    public.verify(state, runtime, script)
    if checks.qualify(state) != state["evidence"]:
        raise Stop("the qualified jobs changed after promotion")
    made = releases()
    if stable(made) != state["previous"]:
        raise Stop("the upgrade baseline changed after promotion")
    check_draft(made[state["tag"]], state)
    verify_refs(tip, state, remote.refs())
    run(
        "gh",
        "api",
        "-X",
        "PATCH",
        f"repos/{{owner}}/{{repo}}/releases/{state['release_id']}",
        "--input",
        "-",
        data=json.dumps({"draft": False, "make_latest": "false" if state["rc"] else "true"}),
    )
    return tip


def publish(tip, state, runtime):
    if state["phase"] not in ("ready", "promoted"):
        raise Stop("prepare and read this candidate's draft first")
    made = releases()
    item = made[state["tag"]]
    if item["draft"]:
        with public.prepared(state, runtime) as script:
            tip = promote_and_verify(tip, state, runtime, script, item, made)
    elif state["phase"] != "promoted":
        raise Stop("publication without a matching promotion")
    made = releases()
    check_draft(made[state["tag"]], state, published=True)
    expected = state["previous"] if state["rc"] else state["tag"]
    latest = run("gh", "api", "repos/{owner}/{repo}/releases/latest", "--jq", ".tag_name")
    if stable(made) != expected or latest != expected:
        raise Stop(f"the latest published stable release should be {expected}")
    verify_refs(tip, state, remote.refs())
    state["phase"] = "published"
    tip = remote.transition(tip, state, (remote.candidate_ref(state), state["sha"], ""))
    verify_refs(tip, state, remote.refs())
    print(made[state["tag"]]["html_url"])


def refresh(tip, state):
    item = releases()[state["tag"]]
    check_draft(item, state)
    evidence = checks.qualify(state)
    for name, old in state["evidence"].items():
        new = evidence[name]
        if new["id"] != old["id"] or new["attempt"] < old["attempt"]:
            raise Stop(f"cannot replace the recorded {name} run or use an older attempt")
    verify_refs(tip, state, remote.refs())
    state["evidence"] = evidence
    remote.transition(tip, state)
    print(f"Review the new attempts and draft again before publishing: {item['html_url']}")


def execute(args):
    if args.command == "status":
        refs = remote.refs()
        state = remote.journal(refs.get(remote.CONTROL), observe=True)
        if not state:
            print("No release in progress")
            return
        print(json.dumps(state, indent=2))
        if state["phase"] == "checking":
            checks.pending(state, dispatch=False)
        return
    repo = json.loads(run("gh", "repo", "view", "--json", "nameWithOwner,defaultBranchRef"))
    if repo["nameWithOwner"] != gate.REPOSITORY or repo["defaultBranchRef"]["name"] != MAIN:
        raise Stop("expected the hermretro repository with default branch main")
    run("git", "fetch", "-q", "--no-tags", REMOTE, BASE, MAIN)
    refs = remote.refs()
    tip = refs.get(remote.CONTROL)
    state = remote.journal(tip)
    if state:
        verify_refs(tip, state, refs)
    if args.command == "recover":
        if state and state["phase"] not in ("published", "abandoned"):
            raise Stop("reconcile the active release before proposing recovery")
        if not STABLE_TAG.fullmatch(args.tag):
            raise Stop("recovery requires a stable tag")
        made = releases()
        previous = stable(made)
        recovery.propose(refs, made, previous, args.tag, next_patch(previous[1:]), with_version)
        return
    if not state or state["phase"] in ("published", "abandoned"):
        if args.command != "start":
            if state and state["phase"] == "published" and args.tag == state["tag"]:
                check_draft(releases()[state["tag"]], state, published=True)
                print(f"{args.tag} already published")
                return
            raise Stop("no pending release. Use start for a new release")
        tip, state = claim(tip, refs, releases(), args.rc)
    elif args.command == "start" and state["rc"] != args.rc:
        raise Stop(f"finish {state['tag']} before starting another release")
    if args.command in ("publish", "abandon", "refresh") and args.tag != state["tag"]:
        raise Stop(f"the frozen release is {state['tag']}")
    if args.command == "refresh":
        if state["phase"] not in ("ready", "promoted"):
            raise Stop("refresh requires an existing draft")
        refresh(tip, state)
        return
    if args.command == "abandon":
        if state["phase"] != "checking" or state["tag"] in releases():
            raise Stop("only an unpromoted candidate without a draft may be abandoned")
        remote.transition(tip, {**state, "phase": "abandoned"}, (remote.candidate_ref(state), state["sha"], ""))
        return
    if args.command == "publish":
        publish(tip, state, args.hermes_python)
    elif state["phase"] == "checking":
        draft(tip, state, args)
    elif state["phase"] == "ready":
        item = releases()[state["tag"]]
        check_draft(item, state)
        if checks.qualify(state) != state["evidence"]:
            raise Stop("a qualification attempt changed. Reconcile its evidence before publishing")
        print(f"{item['html_url']}\n{item['body']}")
    else:
        print(f"Resume with publish {state['tag']}")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument(
        "command", choices=("start", "prepare", "status", "publish", "abandon", "recover", "refresh"), nargs="?"
    )
    parser.add_argument("tag", nargs="?")
    parser.add_argument("--publish", dest="legacy_tag", metavar="TAG")
    parser.add_argument("--rc", action="store_true")
    parser.add_argument("--wait", action="store_true")
    parser.add_argument("--retry-infra", action="store_true", help="retry failed runner setup once")
    parser.add_argument("--hermes-python", default=os.environ.get("HERMES_RUNTIME_PY"))
    for name in ("highlights", "limitations", "actions", "testing"):
        parser.add_argument(f"--{name}", default="")
    args = parser.parse_args(argv)
    if args.legacy_tag:
        if args.command or args.tag:
            parser.error("pass only one publish command")
        args.command, args.tag = "publish", args.legacy_tag
    if not args.command:
        args.command = "start"
    if args.command in ("publish", "abandon", "recover", "refresh"):
        if not args.tag:
            parser.error("name the exact release tag")
        args.tag = "v" + args.tag.removeprefix("v")
    elif args.tag:
        parser.error("this command takes no tag")
    if args.rc and args.command != "start":
        parser.error("choose --rc when starting the candidate")
    try:
        if args.command == "status":
            execute(args)
        else:
            with remote.locked():
                execute(args)
        return 0
    except Stop as stop:
        print(stop, file=sys.stdout if stop.code == WAITING else sys.stderr)
        return stop.code
    except (ValueError, KeyError, OSError, subprocess.CalledProcessError) as exc:
        print(f"Release stopped: {exc}. Inspect status before resuming.", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
