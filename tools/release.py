"""Owner release command. Start once, prepare or resume, read the draft, then publish its exact tag.

    python tools/release.py start [--rc] [--wait] [--sha FULL_COMMIT]
    python tools/release.py status
    python tools/release.py refresh TAG      # accept successful reruns of the original checks
    python tools/release.py abandon TAG      # retire an unpublished candidate
    python tools/release.py recover GOOD_TAG # propose a new patch PR after a bad release
    python tools/release.py prepare [--wait] [--highlights TEXT] [--actions TEXT] [--limitations TEXT] [--testing TEXT]
    python tools/release.py publish vX.Y.Z --hermes-python PATH

Exit 2 means waiting for a version pull request or checks. Only publish can advance main.
"""

from __future__ import annotations

import json
import secrets
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ci import release_gate as gate
from releasing import arguments, checks, notes, public, recovery, remote
from releasing.remote import WAITING, Stop, run
from releasing.versions import (
    RC_TAG,
    STABLE_TAG,
    candidate_sha,
    last_stable,
    manifest_version,
    next_patch,
    next_rc,
    version_pull_request,
)

REMOTE, BASE, MAIN = "origin", "dev", "main"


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


def sdk_baseline(sha: str) -> str:
    """A development SDK checkout cannot be the advertised minimum for a release."""
    pinned = run("git", "show", f"{sha}:.github/workflows/ci.yml")
    minimum = re.search(r"^  HERMES_REF: ([a-f0-9]{40})$", pinned, re.M)
    if not minimum:
        raise Stop("CI has no pinned minimum Hermes commit")
    floor = re.compile(r'^requires_hermes: ">=(\d+\.\d+\.\d+)"$', re.M)
    versions = floor.findall(manifest(sha))
    if len(versions) != 1 or floor.findall(run("git", "show", f"{sha}:skills/plugin.yaml")) != versions:
        raise Stop("set the same stable requires_hermes floor in both manifests")
    tag = "v" + versions[0]
    upstream = "repos/NousResearch/hermes-agent"
    release = json.loads(run("gh", "api", f"{upstream}/releases/tags/{tag}"))
    if release["draft"] or release["prerelease"] or not release["published_at"]:
        raise Stop("the Hermes minimum must be an official stable release")
    commit = json.loads(run("gh", "api", f"{upstream}/commits/{tag}"))
    if commit["sha"] != minimum[1]:
        raise Stop(f"pin CI to the Hermes {tag} commit before releasing")
    tree_id = commit["commit"]["tree"]["sha"]
    tree = json.loads(run("gh", "api", f"{upstream}/git/trees/{tree_id}"))
    if not any(item["path"] == "hermes_sdk" and item["type"] == "tree" for item in tree["tree"]):
        raise Stop(f"Hermes {tag} does not ship the Python Plugin SDK")
    return minimum[1]


def claim(tip, refs, made, args, prior):
    previous = stable(made)
    retired = prior.get("retired", {})
    dev, main = refs[remote.DEV], refs[remote.MAIN]
    baseline, current_version = recovery.release_base(refs, made, previous, retired)
    if manifest_version(manifest(baseline)) != previous[1:] or manifest_version(manifest(main)) != current_version:
        raise Stop("the release manifests and tags disagree")
    tags = {key.removeprefix("refs/tags/") for key in refs if key.startswith("refs/tags/v")}
    unfinished = [
        name
        for name in tags | made.keys()
        if (STABLE_TAG.fullmatch(name) or RC_TAG.fullmatch(name))
        and name not in retired
        and (name not in made or made[name]["draft"] or name not in tags)
    ]
    if unfinished or any(key.startswith("refs/heads/release-candidates/") for key in refs):
        raise Stop(f"unreconciled candidate, tag or draft: {unfinished}")
    if dev == main or run("git", "merge-base", main, dev) != main:
        raise Stop("dev has no releasable changes or no longer descends from main")
    version = next_patch(current_version)
    restore = recovery.restore_merge(version, refs, made)
    if manifest_version(manifest(dev)) == current_version:
        if args.sha or notes.input_digest(args):
            raise Stop("start the version PR first, then supply --sha or release text after it merges")
        version_pull_request(version)
    if manifest_version(manifest(dev)) != version:
        raise Stop("the release must be exactly one patch after main")
    requested = args.sha or (restore["sha"] if restore else None)
    sha = candidate_sha(main, dev, version, requested)
    if not restore and prior.get("baseline") == baseline:
        # A rejected promotion may already have restored the runtime since the last published release.
        restore = prior.get("restore")
    if restore:
        boundary = restore.get("reconciled", restore["sha"])
        if run("git", "merge-base", boundary, sha) != boundary:
            raise Stop("the requested candidate predates the recovery merge")
        if run("git", "merge-base", boundary, main) != boundary:
            recovery.reconcile(restore, sha, version)
    if not args.sha and prior and (prior["phase"] == "abandoned" or prior["rc"]) and dev != sha:
        raise Stop("name the corrected commit with start --sha FULL_COMMIT")
    current, before = manifest(sha), manifest(baseline)
    rc = args.rc
    tag = next_rc(list(tags), version) if rc else f"v{version}"
    hermes = run(
        "git", "ls-remote", "--exit-code", "https://github.com/NousResearch/hermes-agent.git", "refs/heads/main"
    ).split()[0]
    apple = checks.apple_source(sha)
    branch = f"release-candidates/{tag}/{baseline}/{hermes}/{apple}/{secrets.token_hex(8)}"
    if not gate.CANDIDATE.fullmatch(branch):
        raise Stop("invalid candidate revisions")
    minimum = sdk_baseline(sha)
    state = dict(
        phase="checking",
        main=main,
        retired=retired,
        restore=restore,
        input_digest=notes.input_digest(args),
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
        minimum=minimum,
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
    promoted = state["phase"] in ("promoted", "published") or tag in state["retired"]
    if (
        refs.get(remote.CONTROL) != tip
        or refs.get(f"refs/tags/{state['previous']}") != before
        or refs.get(remote.tag_ref(state)) != (sha if promoted else None)
        or refs[remote.MAIN] != (sha if promoted and not state["rc"] else state["main"])
        or refs.get(remote.candidate_ref(state)) != (None if state["phase"] in ("published", "abandoned") else sha)
    ):
        raise Stop("the release journal, candidate, baseline, tag or main changed")
    if (
        manifest_version(manifest(sha)) != tag[1:].split("-")[0]
        or sha == state["main"]
        or run("git", "merge-base", state["main"], sha) != state["main"]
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
    tag = state["tag"]
    supplied = notes.input_digest(args)
    if state["phase"] == "checking":
        if supplied and not state["input_digest"]:
            state["input_digest"] = supplied
            tip = remote.transition(tip, state)
        notes.require_inputs(state, args)
        state["evidence"] = checks.verified(state, args.wait, args.retry_infra)
        state["notes_digest"] = notes.digest(notes.compose(state, **notes.inputs(args)))
        state["phase"] = "drafting"
        tip = remote.transition(tip, state)
    elif supplied:
        notes.require_inputs(state, args)
    verify_refs(tip, state, remote.refs())
    made = releases()
    if stable(made) != state["previous"]:
        raise Stop("the published upgrade baseline changed")
    item = made.get(tag)
    if not item:
        notes.require_inputs(state, args)
        body = notes.compose(state, **notes.inputs(args))
        if notes.digest(body) != state["notes_digest"]:
            raise Stop("release notes changed since preparation")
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
    print(f"Read {item['html_url']} before publishing\n{item['body']}")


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
        retired = state.get("retired", {})
        _, version = recovery.release_base(refs, made, previous, retired)
        recovery.propose(refs, made, f"v{version}", args.tag, next_patch(version))
        return
    if not state or state["phase"] in ("published", "abandoned"):
        if args.command != "start":
            if state and state["phase"] == "published" and args.tag == state["tag"]:
                check_draft(releases()[state["tag"]], state, published=True)
                print(f"{args.tag} already published")
                return
            raise Stop("no pending release. Use start for a new release")
        tip, state = claim(tip, refs, releases(), args, state)
    elif args.command == "start" and (state["rc"] != args.rc or (args.sha and args.sha != state["sha"])):
        raise Stop(f"finish {state['tag']} before starting another release")
    if args.command in ("publish", "abandon", "refresh") and args.tag != state["tag"]:
        raise Stop(f"the frozen release is {state['tag']}")
    if args.command == "refresh":
        if state["phase"] not in ("ready", "promoted"):
            raise Stop("refresh requires an existing draft")
        refresh(tip, state)
        return
    if args.command == "abandon":
        item = releases().get(state["tag"])
        if state["phase"] == "promoted":
            if item:
                check_draft(item, state)
            state["retired"][state["tag"]] = dict(
                id=state["release_id"], sha=state["sha"], baseline=state["baseline"], rc=state["rc"]
            )
        elif item:
            raise Stop("inspect and discard the unpromoted GitHub draft before abandoning this candidate")
        remote.transition(tip, {**state, "phase": "abandoned"}, (remote.candidate_ref(state), state["sha"], ""))
        return
    if args.command == "publish":
        publish(tip, state, args.hermes_python)
    elif state["phase"] in ("checking", "drafting"):
        draft(tip, state, args)
    elif state["phase"] == "ready":
        if notes.input_digest(args):
            notes.require_inputs(state, args)
        item = releases()[state["tag"]]
        check_draft(item, state)
        if checks.qualify(state) != state["evidence"]:
            raise Stop("a qualification attempt changed. Reconcile its evidence before publishing")
        print(f"{item['html_url']}\n{item['body']}")
    else:
        print(f"Resume with publish {state['tag']}")


def main(argv=None):
    args = arguments.parse(__doc__, argv)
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
