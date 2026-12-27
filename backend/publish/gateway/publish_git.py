"""Git is the only network access here.

Git runs as installs run it (``install_git``): it never prompts, reads none of the user's git configuration, hooks,
credential helpers, attributes or excludes, and every step is bounded with its output capped. Remote commands use GitHub CLI only
for github.com, with the reviewed username and redirects disabled. No global configuration is changed.

The index is written from the file list itself (``hash-object --no-filters``, ``update-index --index-info``), so no
ignore rule drops a file (the ROM under an ignored ``build/``), no attribute changes a byte, and a file the game no
longer has is not in the commit. The parent is fetched as a commit only and never checked out. Before the push the
commit is checked: its one parent is the reviewed head of the branch, and its tree holds exactly the copy's files, byte for byte.
"""

from __future__ import annotations

import contextvars
import hashlib
import os
import re
import shlex
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from ...game import layout
from ...install import install_git, install_source
from .. import github_repository, github_setup, publish_github
from .publish_scan import read

__all__ = ["blob_id", "run_git"]

CONFIG = (
    "-c", f"core.attributesFile={os.devnull}",
    "-c", f"core.excludesFile={os.devnull}",
    "-c", "core.autocrlf=false",
    "-c", "core.safecrlf=false",
    "-c", "commit.gpgSign=false",
    "-c", "tag.gpgSign=false",
    "-c", "push.gpgSign=false",
    "-c", "gc.auto=0",
    "-c", "init.defaultBranch=main",
)  # fmt: skip
# Seconds an upload may take while its bytes keep moving. One that stops moving ends after STALL_LIMIT.
UPLOAD_TIMEOUT = 1800
STALL_LIMIT = ("-c", "http.lowSpeedLimit=1", "-c", f"http.lowSpeedTime={install_git.CLONE_TIMEOUT}")
FILE_MODE = "100644"
# Seconds between tries while GitHub's git servers do not know a repository it just made.
NEW_REPOSITORY_WAITS = (1, 2, 4, 8, 15)
# What git says when the server cannot take branch and tag in one push.
_NO_ATOMIC = ("does not support --atomic", "atomic push is not supported", "the receiving end does not support")
# Where GitHub's push protection found a secret ("remote:            path: README.md:4").
_SECRET = re.compile(r"^remote: +path: (.+):(\d+) *$", re.M)


class PublishGitError(Exception):
    """A git step of a publish that failed: ``code`` (``NO_GIT``, ``TIMEOUT``, ``GIT``, ``NOT_PARENT``, ``TREE``,
    ``REMOTE_MOVED``, ``ATOMIC_UNSUPPORTED``, ``SECRET``, ``PUSH_FAILED``), a sentence without private details, and
    ``details`` (``problems``)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details


def remote_url(repo: str) -> str:
    """The HTTPS address git pushes ``owner/name`` to."""
    return f"{install_source.GITHUB}{repo}.git"


def once_known(step, *, new: bool):
    """``step()``, tried again on a repository GitHub just made (``new``) while git is told there is none."""
    for wait in NEW_REPOSITORY_WAITS if new else ():
        try:
            return step()
        except PublishGitError as error:
            if "remote: Repository not found" not in error.message:
                raise
        time.sleep(wait)
    return step()


def remote_refs(url: str, account: publish_github.Identity) -> dict[str, str]:
    """Every ref the remote advertises (``refs/heads/…``, ``refs/tags/…``, any other) and its commit, read outside
    any checkout. An empty repository advertises none."""
    with tempfile.TemporaryDirectory(prefix="hermretro-refs-") as outside:
        output = run_git(["ls-remote", "--", url], cwd=Path(outside), account=account)
    refs = {}
    for line in output.splitlines():
        commit, _, name = line.partition("\t")
        if install_git.is_commit(commit.strip()) and name.strip() != "HEAD":
            refs[name.strip()] = commit.strip()
    return refs


def read_remote(account: publish_github.Identity, repo: str, *, expected_id=None):
    """``repo`` as GitHub's API knows it (``github_repository.read``) and a function returning the refs it advertises
    (``remote_refs``), both read at once. A repository GitHub knows by another name has its refs read again under that
    name, since git follows no redirect."""
    with ThreadPoolExecutor(max_workers=1) as pool:
        refs = pool.submit(contextvars.copy_context().run, remote_refs, remote_url(repo), account)
        found = github_repository.read(account, repo, expected_id=expected_id)
    if found.get("fullName", repo) != repo:
        return found, lambda: remote_refs(remote_url(found["fullName"]), account)
    return found, refs.result


def previous_blobs(work: Path, url: str, account: publish_github.Identity, commit: str) -> dict[str, str]:
    """Recover an older receipt's missing file list from the verified parent, without checkout."""
    if not install_git.is_commit(commit):
        raise PublishGitError("NOT_PARENT", "The recorded commit is invalid.")
    previous = work / "previous"
    run_git(["init", "-q", "--bare", "--", str(previous)], cwd=work)
    run_git(
        ["fetch", "-q", "--depth=1", "--no-tags", "--filter=blob:none", "--", url, commit],
        cwd=previous,
        account=account,
        timeout=install_git.CLONE_TIMEOUT,
    )
    output = run_git(["ls-tree", "-r", "-z", commit], cwd=previous)
    blobs = {}
    for line in output.split("\0"):
        if line:
            details, name = line.split("\t", 1)
            blobs[name] = details.split()[2]
    return blobs


def changed_since(
    work: Path, url: str, account: publish_github.Identity, base: str, head: str
) -> dict[str, bool] | None:
    """Every path that differs between ``base`` and its descendant ``head`` and whether ``head`` still holds it; None
    when ``base`` is not in ``head``'s history. Only commits and trees are fetched."""
    remote = work / "remote"
    run_git(["init", "-q", "--bare", "--", str(remote)], cwd=work)
    run_git(
        ["fetch", "-q", "--no-tags", "--filter=blob:none", "--", url, head],
        cwd=remote,
        account=account,
        timeout=install_git.CLONE_TIMEOUT,
    )
    if base not in run_git(["rev-list", head], cwd=remote).split():
        return None
    listed = run_git(["diff", "--name-status", "--no-renames", "-z", base, head], cwd=remote).split("\0")
    return {name: status != "D" for status, name in zip(listed[::2], listed[1::2], strict=False)}


def blob_id(data: bytes) -> str:
    """The git object id of a file holding ``data``."""
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


def commit(
    work: Path,
    snapshot: Path,
    names: list[str],
    *,
    parent: str | None,
    url: str,
    account: publish_github.Identity,
    author: tuple[str, str],
    message: str,
) -> str:
    """Commit exactly ``names`` (relative to ``snapshot``) in a new repository under ``work``, on ``parent`` (fetched
    from ``url`` as a commit only) or as the first commit, ``author`` (name, email) its author and committer. Returns
    the commit, checked against the snapshot."""
    repository = Path(work) / "repo"
    run_git(["init", "-q", "--", str(repository)], cwd=Path(work))
    where = ["--git-dir", str(repository / ".git"), "--work-tree", str(snapshot)]
    if parent:
        run_git([*STALL_LIMIT, *where, "fetch", "-q", "--depth=1", "--no-tags", "--", url, parent], cwd=snapshot,
             account=account, timeout=UPLOAD_TIMEOUT)  # fmt: skip
        if run_git([*where, "cat-file", "-t", parent], cwd=snapshot).strip() != "commit":
            raise PublishGitError("NOT_PARENT", "The last publish's commit could not be fetched.")
    paths = "".join(_quoted(name) + "\n" for name in names).encode()
    ids = run_git([*where, "hash-object", "-w", "--no-filters", "--stdin-paths"], cwd=snapshot, stdin=paths).split()
    if len(ids) != len(names):
        raise PublishGitError("TREE", "git did not store every file of the game.")
    index = "".join(f"{FILE_MODE} {blob}\t{name}\0" for blob, name in zip(ids, names, strict=True)).encode()
    run_git([*where, "update-index", "--add", "-z", "--index-info"], cwd=snapshot, stdin=index)
    tree = run_git([*where, "write-tree"], cwd=snapshot).strip()
    name, email = author
    people = {"GIT_AUTHOR_NAME": name, "GIT_AUTHOR_EMAIL": email, "GIT_COMMITTER_NAME": name,
              "GIT_COMMITTER_EMAIL": email}  # fmt: skip
    arguments = ["commit-tree", tree, *(["-p", parent] if parent else []), "-F", "-"]
    made = run_git([*where, *arguments], cwd=snapshot, stdin=message.encode(), identity=people).strip()
    if not install_git.is_commit(made):
        raise PublishGitError("GIT", "git did not report the commit it made.")
    _verify(where, snapshot, names, made, parent)
    return made


def push(
    work: Path, url: str, account: publish_github.Identity, *, commit: str, branch: str, tag: str, old: str | None
) -> None:
    """One atomic push of ``commit`` as ``refs/heads/<branch>`` and ``refs/tags/<tag>``: the branch only while it is
    at ``old`` (absent when None), the tag only while it does not exist. Nothing is forced; nothing falls back to
    separate pushes. Raises ``PublishGitError`` (``REMOTE_MOVED``: an expectation failed; ``SECRET``: GitHub found
    secrets, one of ``problems`` for each place)."""
    repository = Path(work) / "repo"
    leases = [f"--force-with-lease=refs/heads/{branch}:{old or ''}", f"--force-with-lease=refs/tags/{tag}:"]
    arguments = [*STALL_LIMIT, "--git-dir", str(repository / ".git")]
    arguments += ["push", "--porcelain", "--atomic", "--no-verify", *leases]
    arguments += ["--", url, f"{commit}:refs/heads/{branch}", f"{commit}:refs/tags/{tag}"]
    code, output, error = _run(arguments, cwd=Path(work), account=account, timeout=UPLOAD_TIMEOUT)
    if code == 0:
        return
    if "remove secret" in error and (places := dict.fromkeys(_SECRET.findall(error))):
        problems = [
            layout.finding("SECRET", path, f"GitHub blocked a secret in {path}, line {line}.", line=int(line))
            for path, line in places
        ]
        raise PublishGitError("SECRET", " ".join(item["message"] for item in problems), problems=problems)
    said = f"{output}\n{error}"
    if "stale info" in said:
        raise PublishGitError("REMOTE_MOVED", "The repository changed since it was read; nothing was pushed.")
    if any(sign in said.lower() for sign in _NO_ATOMIC):
        raise PublishGitError("ATOMIC_UNSUPPORTED", "The server cannot take the branch and the tag in one push.")
    raise PublishGitError("PUSH_FAILED", publish_github.scrub(error or output) or "git push failed.")


def _verify(where: list[str], snapshot: Path, names: list[str], made: str, parent: str | None) -> None:
    """The commit's one parent is ``parent`` (none for a first publish) and its tree holds exactly ``names``, each a
    plain file with the snapshot's bytes."""
    parents = run_git([*where, "rev-list", "--parents", "-n", "1", made], cwd=snapshot).split()
    if parents != [made, *([parent] if parent else [])]:
        raise PublishGitError("NOT_PARENT", "The new commit is not the last publish's direct child.")
    listing = run_git([*where, "ls-tree", "-r", "-z", "--full-tree", made], cwd=snapshot)
    found = {}
    for item in listing.split("\0"):
        if item:
            meta, _, path = item.partition("\t")
            found[path] = tuple(meta.split(" "))
    wanted = {}
    for name in names:
        data, _size = read(snapshot, name)
        if data is None:
            raise PublishGitError("TREE", f"{name} is too large to publish.")
        wanted[name] = (FILE_MODE, "blob", blob_id(data))
    if found != wanted:
        raise PublishGitError("TREE", "The commit does not hold exactly the game's files.")


def _quoted(name: str) -> str:
    """A path as ``hash-object --stdin-paths`` reads it back exactly (C-quoted; a name with a control character is
    refused before it gets here)."""
    return '"' + name.replace("\\", "\\\\").replace('"', '\\"') + '"'


def run_git(
    args: list[str],
    *,
    cwd: Path,
    account: publish_github.Identity | None = None,
    timeout: int = install_git.QUICK_TIMEOUT,
    stdin: bytes | None = None,
    identity: dict | None = None,
) -> str:
    code, output, error = _run(args, cwd=cwd, account=account, timeout=timeout, stdin=stdin, identity=identity)
    if code != 0:
        raise PublishGitError("GIT", publish_github.scrub(error) or "git failed.")
    return output


def _run(
    args: list[str],
    *,
    cwd: Path,
    account: publish_github.Identity | None = None,
    timeout: int = install_git.QUICK_TIMEOUT,
    stdin: bytes | None = None,
    identity: dict | None = None,
) -> tuple[int, str, str]:
    git = github_setup.git()
    if git is None:
        raise PublishGitError("NO_GIT", "git is not installed; install it to publish games.")
    environment = publish_github.environment_for(bool(account and account.managed), install_git.git_environment())
    remote = []
    if account:
        try:
            gh = publish_github.cli()
        except publish_github.GitHubError as error:
            raise PublishGitError(error.code, error.message) from error
        remote = [
            "-c",
            "http.followRedirects=false",
            "-c",
            f"credential.https://github.com.username={account.login}",
            "-c",
            f"credential.https://github.com.helper=!{shlex.quote(gh)} auth git-credential",
        ]
    environment.update({"GIT_ATTR_NOSYSTEM": "1", **(identity or {})})
    try:
        code, output, error = install_git.run_command(
            [git, *install_git.SAFE_CONFIG, *CONFIG, *remote, *args], cwd, environment, timeout, stdin
        )
    except install_source.SourceError as failure:
        raise PublishGitError(failure.code, publish_github.scrub(failure.message)) from failure
    if code and "Operation too slow" in error:
        raise PublishGitError("TIMEOUT", "The connection to GitHub stalled; check it and retry.")
    return code, output, error
