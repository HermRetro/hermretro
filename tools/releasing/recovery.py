"""Restore a known-good runtime on dev through a reviewed forward patch. Never rewrite a published tag."""

from __future__ import annotations

import json
import tempfile
from pathlib import Path

from .remote import DEV, MAIN, WAITING, Stop, run

# Keep the current checks, release process and contributor rules. Restore generated files with their sources.
RUNTIME = (
    "__init__.py",
    "art",
    "backend",
    "desktop",
    "engine",
    "page",
    "player",
    "plugin.yaml",
    "profile",
    "skills",
    "THIRD_PARTY_NOTICES.md",
)


def stage(tree: Path, source: str, version: str, with_version):
    run("git", "-C", str(tree), "restore", "--source", source, "--staged", "--worktree", "--", *RUNTIME)
    manifest = tree / "plugin.yaml"
    manifest.write_text(with_version(manifest.read_text(), version))
    run("git", "-C", str(tree), "add", "plugin.yaml")


def restore_merge(version: str, main: str, dev: str) -> dict | None:
    """Use the recovery PR identity even if its squash title or version line changed."""
    endpoint = f"repos/{{owner}}/{{repo}}/pulls?state=all&base=dev&head={{owner}}:fix/recover-{version}"
    pages = json.loads(run("gh", "api", "--paginate", "--slurp", endpoint))
    merged = {}
    for page in pages:
        for pr in page:
            if pr["state"] == "open":
                raise Stop(f"finish recovery PR #{pr['number']} before starting a release", WAITING)
            if pr["merged_at"]:
                merged[pr["merge_commit_sha"]] = pr["number"]
    if not merged:
        return None
    commits = run("git", "rev-list", "--first-parent", f"{main}..{dev}").splitlines()
    if not merged.keys() <= set(commits):
        raise Stop("recovery merge is outside the fetched dev history. Reconcile the recovery PR before starting")
    sha = next(commit for commit in commits if commit in merged)
    return {"sha": sha, "pr": merged[sha]}


def propose(refs, made, previous, tag, version, with_version):
    source = refs.get(f"refs/tags/{tag}")
    record = made.get(tag)
    baseline = refs[MAIN]
    if (
        not source
        or not record
        or record["draft"]
        or record["prerelease"]
        or not record["published_at"]
        or source == baseline
        or run("git", "merge-base", source, baseline) != source
        or run("git", "merge-base", baseline, refs[DEV]) != baseline
    ):
        raise Stop("recovery requires an earlier published stable ancestor of the current release")
    branch = f"fix/recover-{version}"
    if run("git", "ls-remote", "--heads", "origin", branch):
        raise Stop(f"inspect the existing {branch} recovery before continuing")
    title = f"fix(release): restore the {tag} runtime as {version}"
    with tempfile.TemporaryDirectory(prefix="hermretro-recovery-") as folder:
        tree = Path(folder) / "tree"
        run("git", "worktree", "add", "-q", "--detach", str(tree), refs[DEV])
        try:
            stage(tree, source, version, with_version)
            run("git", "-C", str(tree), "commit", "-qm", title)
            run("git", "-C", str(tree), "push", "-q", "origin", f"HEAD:refs/heads/{branch}")
        finally:
            run("git", "worktree", "remove", str(tree))
    body = (
        f"## Summary\n\nRestore the runtime from {tag} ({source}) as {version}. Keep the current tests and release tools."
        f"\n\n## Why\n\nRecover from {previous} while preserving existing tags and main history."
        "\n\n## Testing\n\nReview the restored files and require CI, upgrade and full qualification before release."
    )
    url = run("gh", "pr", "create", "--base", "dev", "--head", branch, "--title", title, "--body", body)
    raise Stop(f"review {url} and its tests before merging. Then use start", WAITING)


def validate_retired(refs, made, retired):
    """A rejected public tag stays immutable and may never become a published release."""
    for tag, record in retired.items():
        if refs.get(f"refs/tags/{tag}") != record["sha"]:
            raise Stop(f"retired tag {tag} changed")
        item = made.get(tag)
        if item and (not item["draft"] or item["id"] != record["id"] or item["target_commitish"] != record["sha"]):
            raise Stop(f"reconcile the retired draft for {tag}")


def release_base(refs, made, previous, retired):
    validate_retired(refs, made, retired)
    baseline = refs.get(f"refs/tags/{previous}")
    main = refs[MAIN]
    if baseline == main:
        return baseline, previous[1:]
    # A failed public install already advanced main. Keep upgrading from the last published release.
    for tag, record in retired.items():
        if record["sha"] == main and not record["rc"] and record["baseline"] == baseline:
            return baseline, tag[1:]
    raise Stop("main and published release disagree. Reconcile the earlier release first")
