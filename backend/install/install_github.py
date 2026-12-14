"""Read public games without Git or an account. Only an explicitly requested preview uses GitHub CLI."""

from __future__ import annotations

import json
import urllib.error
import urllib.parse
import urllib.request
from contextlib import contextmanager
from contextvars import ContextVar

from ..publish import publish_github
from . import install_archive, install_git
from .install_source import GITHUB, Source, SourceError, _check_ref

__all__ = ["account", "download"]

_account = ContextVar("download_account", default=None)


@contextmanager
def account(login: str):
    try:
        identity = publish_github.identity(login)
    except publish_github.GitHubError as error:
        raise SourceError(error.code, error.message, status=error.status) from error
    state = _account.set(identity)
    try:
        yield identity.login
    finally:
        _account.reset(state)


def _read(source: Source, path: str, *, archive=False) -> bytes:
    repo = source.url[len(GITHUB) :].removesuffix(".git")
    url = f"https://api.github.com/repos/{repo}" + ("/" + path if path else "")
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "HermRetro"}
    limit = install_archive.MAX_ARCHIVE if archive else 2 * 1024 * 1024
    if viewer := _account.get():
        try:
            return publish_github.preview(viewer, url.removeprefix("https://api.github.com/"), limit, archive=archive)
        except publish_github.GitHubError as error:
            raise SourceError(error.code, error.message, status=error.status) from error
    opener = urllib.request.build_opener(install_git._NoRedirects)
    try:
        try:
            response = opener.open(urllib.request.Request(url, headers=headers), timeout=30)
        except urllib.error.HTTPError as error:
            with error:
                if error.code == 422 and path.startswith("commits/"):
                    try:
                        details = json.loads(error.read(8192))
                    except (ValueError, RecursionError):
                        details = None
                    if publish_github.missing_commit(url, details):
                        raise SourceError(
                            "GITHUB_ACCESS", "GitHub could not find this revision.", status=404
                        ) from error
                location = error.headers.get("Location", "")
                if not (archive and error.code == 302 and location.startswith("https://codeload.github.com/")):
                    raise
            response = opener.open(
                urllib.request.Request(location, headers={"User-Agent": "HermRetro"}),
                timeout=60,
            )
        with response:
            data = response.read(limit + 1)
        if len(data) > limit:
            raise SourceError("TOO_BIG", "This repository is too large. Import a game ZIP instead.")
        return data
    except urllib.error.HTTPError as error:
        with error:
            if error.code in (401, 403, 404, 429):
                raise SourceError(
                    "GITHUB_ACCESS",
                    "GitHub could not open this link. Check the link or account access.",
                    status=error.code,
                ) from error
    except (OSError, ValueError):
        pass
    raise SourceError("GITHUB_UNAVAILABLE", "Could not reach GitHub. Try again or import a ZIP.")


def _metadata(source, path):
    try:
        found = json.loads(_read(source, path))
        if isinstance(found, dict):
            return found
    except (ValueError, RecursionError):
        pass
    raise SourceError("GITHUB_UNAVAILABLE", "GitHub did not return repository details.")


def settle(source: Source) -> Source:
    if source.ref:
        return source
    if not source.tree:
        ref = _metadata(source, "").get("default_branch")
        if not isinstance(ref, str):
            raise SourceError("NO_BRANCH", "GitHub did not return a default branch.")
        _check_ref(ref)
        return source.with_ref(ref, source.subdir)
    # Resolve the longest matching branch or tag before interpreting the rest as a folder.
    parts = source.tree.split("/")
    if len(parts) > 32:
        raise SourceError("BAD_LINK", "Choose a shorter repository link.")
    for size in range(len(parts), 0, -1):
        ref = "/".join(parts[:size])
        try:
            _check_ref(ref)
        except SourceError:
            if size == 1:
                raise
            continue  # a valid folder name need not be a valid branch name
        candidate = source.with_ref(ref, "/".join(parts[size:]) or None)
        try:
            remote_commit(candidate)
            return candidate
        except SourceError as error:
            if error.code != "GITHUB_ACCESS" or error.status != 404 or size == 1:
                raise
    raise SourceError("NO_BRANCH", "Choose a branch or tag.")


def remote_commit(source: Source) -> str:
    ref = urllib.parse.quote(source.ref or "HEAD", safe="")
    commit = _metadata(source, f"commits/{ref}?per_page=1").get("sha")
    if not install_git.is_commit(commit):
        raise SourceError("BAD_COMMIT", "GitHub did not confirm a game version.")
    return commit


def download(source: Source, commit: str, folder):
    data = _read(source, "zipball/" + commit, archive=True)
    install_archive.unpack(data, folder, github=True, subdir=source.subdir)
