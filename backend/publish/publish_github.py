"""GitHub CLI owns authentication. Bind each operation to a reviewed public identity and CLI configuration."""

from __future__ import annotations

import json
import os
import re
import selectors
import subprocess
import tempfile
import time
from dataclasses import dataclass

from . import github_setup

__all__ = ["BRANCH", "GitHubError", "accounts", "identity", "missing_commit", "preview", "request", "valid_repo"]

HOST = "github.com"
TIMEOUT = 30
MAX_OUTPUT_BYTES = 1024 * 1024
MAX_ERROR_CHARS = 400
MAX_NAME_CHARS = 100
LOGIN = re.compile(r"^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$")
REPO_NAME = re.compile(r"^[A-Za-z0-9._-]{1,100}$")
# A branch name as GitHub reports one, safe to give git (no option, no range, no lock file).
BRANCH = re.compile(r"^(?!-)(?!.*\.\.)(?!.*//)[A-Za-z0-9._/-]{1,200}(?<![./])(?<!\.lock)$")
EMAIL_SHAPED = re.compile(r"\S+@\S+")
# Variables that would make gh or git use another account than the one this publish read.
TOKEN_VARIABLES = ("GH_TOKEN", "GITHUB_TOKEN", "GH_ENTERPRISE_TOKEN", "GITHUB_ENTERPRISE_TOKEN")
_TOKENS = re.compile(r"\bgh[pousr]_[A-Za-z0-9_]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}", re.I)
_STATUS = re.compile(r"^HTTP/[0-9.]+ (\d{3})")


class GitHubError(Exception):
    """``gh`` could not answer: ``code`` (``GH_MISSING``, ``GH_SIGNED_OUT``, ``GITHUB_UNAVAILABLE``), a sentence,
    and ``status`` (the HTTP status, None when there was none) and ``retry_after`` (seconds) when known."""

    def __init__(self, code: str, message: str, *, status: int | None = None, retry_after: int | None = None):
        super().__init__(message)
        self.code = code
        self.message = message
        self.status = status
        self.retry_after = retry_after
        self.write_possible = False

    def details(self) -> dict:
        found = {"status": self.status, "retryAfter": self.retry_after}
        return {key: value for key, value in found.items() if value is not None}


@dataclass(frozen=True)
class Identity:
    id: int
    login: str
    name: str
    node_id: str | None
    managed: bool

    @property
    def email(self) -> str:
        """GitHub's private address for the account: the user's own email never reaches GitHub."""
        return f"{self.id}+{self.login}@users.noreply.github.com"

    def public(self) -> dict:
        return {"installed": True, "signedIn": True, "login": self.login, "name": self.name, "id": self.id}


def find_gh() -> str | None:
    """The ``gh`` executable, found as Node is (``node_discovery.find_command``)."""
    return github_setup.find_gh()


def _viewer(gh, managed):
    status, headers, data = _api(gh, "user", managed)
    if status == 401:
        raise GitHubError("GH_SIGNED_OUT", "Sign in to github.com with GitHub CLI.", status=status)
    if status != 200 or not isinstance(data, dict):
        raise _unavailable(status, headers, "GitHub did not say who is signed in.")
    login, number = data.get("login"), data.get("id")
    if not isinstance(login, str) or not LOGIN.fullmatch(login) or not _positive(number):
        raise GitHubError("GITHUB_UNAVAILABLE", "GitHub did not confirm the account.", status=status)
    return Identity(number, login, clean_name(data.get("name")) or login, data.get("node_id"), managed)


def _configs():
    yield False
    # Previously installed studios can have a separate CLI configuration. Only gh opens it.
    if github_setup.config().is_dir():
        yield True


def identity(login: str | None = None) -> Identity:
    gh = find_gh()
    if not gh:
        raise GitHubError("GH_MISSING", "The GitHub CLI (gh) is not installed.")
    if login is not None and (not isinstance(login, str) or not LOGIN.fullmatch(login)):
        raise GitHubError("GH_SIGNED_OUT", "Choose an active GitHub account.")
    failure = signed_out = None
    active = False
    for managed in _configs():
        try:
            viewer = _viewer(gh, managed)
        except GitHubError as error:
            if error.code == "GH_SIGNED_OUT":
                signed_out = error
            elif login:
                failure = failure or error
            else:
                raise
            continue
        if not login or viewer.login.lower() == login.lower():
            return viewer
        active = True
    if failure:
        raise failure
    if active:
        raise GitHubError("GH_INACTIVE", f"Activate @{login} in GitHub CLI and try again.")
    raise signed_out


def checked_cli(account: Identity) -> str:
    """Recheck the same configuration. Never search for a replacement during an operation."""
    gh = find_gh()
    if not gh:
        raise GitHubError("GH_MISSING", "The GitHub CLI (gh) is not installed.")
    current = _viewer(gh, account.managed)
    if (current.id, current.login.lower()) != (account.id, account.login.lower()):
        raise GitHubError("GH_INACTIVE", "The active GitHub account changed. Review again.")
    return gh


def repository(account: Identity, repo: str, *, expected_id=None) -> dict:
    """What ``owner/name`` is on GitHub for this account: ``{state: missing}`` (404: none, or one it may not see),
    ``{state: found, id, fullName, url, defaultBranch, canPush, owner, ownerType, public}`` (``fullName`` its canonical
    name, ``owner`` its owner's login, ``ownerType`` ``User`` or ``Organization``), or ``{state: unknown, status,
    retryAfter?}`` when GitHub did not say (a 403, a rate limit, a timeout): never taken for missing."""
    gh = checked_cli(account)
    try:
        if not valid_repo(repo):
            raise GitHubError("INVALID_ARGUMENTS", "Invalid repository name.")
        status, headers, data = _api(gh, f"repos/{repo}", account.managed)
        if _positive(expected_id) and (
            status == 404 or (status == 200 and isinstance(data, dict) and data.get("id") != expected_id)
        ):
            alternate = _api(gh, f"repositories/{expected_id}", account.managed)
            if alternate[0] != 404:
                status, headers, data = alternate
        checked_cli(account)
    except GitHubError as error:
        if error.code != "GITHUB_UNAVAILABLE":
            raise
        return {"state": "unknown", **error.details()}
    if status == 404:
        return {"state": "missing"}
    if status == 401:
        raise GitHubError("GH_SIGNED_OUT", "GitHub refused the CLI's sign-in; sign in again.", status=status)
    if status != 200 or not isinstance(data, dict):
        return {"state": "unknown", **_unavailable(status, headers, "").details()}
    branch, full = data.get("default_branch"), data.get("full_name")
    permissions = data.get("permissions") if isinstance(data.get("permissions"), dict) else {}
    owner = data.get("owner") if isinstance(data.get("owner"), dict) else {}
    login, kind = owner.get("login"), owner.get("type")
    if not _positive(data.get("id")) or not (isinstance(full, str) and valid_repo(full)):
        return {"state": "unknown", "status": status}
    if not (isinstance(login, str) and LOGIN.match(login) and isinstance(kind, str)):
        return {"state": "unknown", "status": status}
    return {
        "state": "found",
        "id": data["id"],
        "fullName": full,
        "url": f"https://{HOST}/{full}",
        "defaultBranch": branch if isinstance(branch, str) and BRANCH.match(branch) else None,
        "canPush": permissions.get("push") is True,
        "owner": login,
        "ownerType": kind,
        "private": data.get("private") is True and data.get("visibility", "private") == "private",
        "public": data.get("private") is False and data.get("visibility", "public") == "public",
    }


def create(account: Identity, repo: str, *, private=False) -> int:
    visibility = "PRIVATE" if private else "PUBLIC"
    if not valid_repo(repo) or repo.split("/")[0].lower() != account.login.lower():
        raise GitHubError("OTHER_ACCOUNT", "Choose your own repository.")
    if not isinstance(account.node_id, str) or not account.node_id:
        raise GitHubError("OTHER_ACCOUNT", "GitHub did not confirm the repository owner.")
    # Bind ownership in the mutation itself. A switch after preflight must never redirect creation.
    body = {
        "query": """mutation($input: CreateRepositoryInput!) {
          createRepository(input: $input) { repository { databaseId nameWithOwner visibility owner { id } } }
        }""",
        "variables": {"input": {"ownerId": account.node_id, "name": repo.split("/")[1], "visibility": visibility}},
    }
    status, _, data = _api(checked_cli(account), "graphql", account.managed, method="POST", body=body)
    try:
        created = data["data"]["createRepository"]["repository"]
        if (
            status == 200
            and not data.get("errors")
            and _positive(created["databaseId"])
            and created["owner"]["id"] == account.node_id
            and created["visibility"] == visibility
            and created["nameWithOwner"].lower() == repo.lower()
        ):
            return created["databaseId"]
    except (KeyError, TypeError, AttributeError):
        pass
    raise GitHubError("CREATE_UNKNOWN", "Check whether GitHub created the repository before trying again.")


def accounts() -> list[str]:
    gh = find_gh()
    names = []
    if gh:
        for managed in _configs():
            try:
                names.append(_viewer(gh, managed).login)
            except GitHubError:
                continue
    return list(dict.fromkeys(names))


def valid_repo(repo) -> bool:
    """Whether ``repo`` is ``owner/name`` as GitHub allows them."""
    if not isinstance(repo, str) or repo.count("/") != 1:
        return False
    owner, name = repo.split("/")
    return (
        bool(LOGIN.match(owner) and REPO_NAME.match(name))
        and not name.startswith("-")
        and name not in (".", "..")
        and not name.endswith(".git")
    )


def clean_name(value) -> str | None:
    """A display or copyright name fit for public metadata, or None: text, one line, at most ``MAX_NAME_CHARS``, and
    nothing shaped like an email address."""
    if not isinstance(value, str):
        return None
    text = " ".join(value.split())
    if not text or len(text) > MAX_NAME_CHARS or EMAIL_SHAPED.search(text) or not text.isprintable():
        return None
    return text


def scrub(text: str) -> str:
    return _TOKENS.sub("[token]", text).strip()[:MAX_ERROR_CHARS]


def _api(
    gh: str, path: str, managed: bool, *, method="GET", body=None, etag=None, limit=None
) -> tuple[int | None, dict, object]:
    """``(status, headers, parsed body)`` of one GET to the REST API (``gh api --include``: gh prints the status line
    and headers before the body, also for an error status)."""
    args = ["api", "--include", "--hostname", HOST]
    if path == "user":
        args.extend(["--jq", "{id,login,name,node_id}"])
    if body is not None:
        args.extend(["--method", method, "--input", "-"])
    if etag:
        args.extend(["-H", "If-None-Match: " + etag])
    options = {"limit": MAX_OUTPUT_BYTES if limit is None else limit}
    if body is not None:
        options["payload"] = json.dumps(body).encode()
    if limit is None and path.startswith("repos/") and ("git/trees/" in path or "per_page=" in path):
        options["limit"] = 8 * MAX_OUTPUT_BYTES
    code, raw, error = _run(gh, [*args, "--", path], managed, **options)
    output = raw.decode("utf-8", "replace")
    head, _, body = output.replace("\r\n", "\n").partition("\n\n")
    lines = head.split("\n")
    match = _STATUS.match(lines[0]) if lines else None
    if match is None:
        if code != 0 and "auth login" in error:
            raise GitHubError("GH_SIGNED_OUT", "The GitHub CLI is not signed in to github.com.")
        raise GitHubError("GITHUB_UNAVAILABLE", "GitHub could not be reached.")
    headers = {}
    for line in lines[1:]:
        name, _, value = line.partition(":")
        headers[name.strip().lower()] = value.strip()
    try:
        data = json.loads(body) if body.strip() else None
    except ValueError:
        data = None
    return int(match.group(1)), headers, data


def _unavailable(status: int | None, headers: dict, message: str) -> GitHubError:
    """A GitHub answer that is neither yes nor no, with when to try again."""
    retry = None
    if headers.get("retry-after", "").isdigit():
        retry = int(headers["retry-after"])
    elif headers.get("x-ratelimit-remaining") == "0" and headers.get("x-ratelimit-reset", "").isdigit():
        retry = max(0, int(headers["x-ratelimit-reset"]) - int(time.time()))
    text = message or f"GitHub answered HTTP {status}."
    return GitHubError("GITHUB_UNAVAILABLE", text, status=status, retry_after=retry)


def environment_for(managed, environment):
    for key in (*TOKEN_VARIABLES, "GH_DEBUG", "DEBUG"):
        environment.pop(key, None)
    environment.update(
        {
            "GH_HOST": HOST,
            "GH_PROMPT_DISABLED": "1",
            "GH_NO_UPDATE_NOTIFIER": "1",
            "GH_NO_EXTENSION_UPDATE_NOTIFIER": "1",
            "GH_SPINNER_DISABLED": "1",
            "GH_PAGER": "",
            "NO_COLOR": "1",
        }
    )
    if managed:
        environment["GH_CONFIG_DIR"] = str(github_setup.config())
    return environment


def _run(gh, args, managed, *, payload=None, limit=MAX_OUTPUT_BYTES):
    """Drain both pipes under one deadline. Never spool an unbounded archive to disk."""
    command = [gh, *args]
    try:
        with tempfile.TemporaryFile() as source, selectors.DefaultSelector() as streams:
            if payload:
                source.write(payload)
                source.seek(0)
            with subprocess.Popen(
                command,
                env=environment_for(managed, os.environ.copy()),
                stdin=source,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
            ) as child:
                deadline = time.monotonic() + TIMEOUT
                output, errors = bytearray(), bytearray()
                try:
                    streams.register(child.stdout, selectors.EVENT_READ)
                    streams.register(child.stderr, selectors.EVENT_READ)
                    while streams.get_map():
                        remaining = deadline - time.monotonic()
                        if remaining <= 0:
                            raise subprocess.TimeoutExpired(command, TIMEOUT)
                        for key, _ in streams.select(remaining):
                            chunk = os.read(key.fd, 65536)
                            if not chunk:
                                streams.unregister(key.fileobj)
                            elif key.fileobj is child.stderr:
                                errors.extend(chunk[: 4000 - len(errors)])
                            elif len(output) + len(chunk) > limit:
                                raise GitHubError("TOO_BIG", "GitHub returned too much data.")
                            else:
                                output.extend(chunk)
                    code = child.wait(timeout=deadline - time.monotonic())
                    return code, bytes(output), errors.decode("utf-8", "replace")
                finally:
                    if child.poll() is None:
                        child.kill()
    except subprocess.TimeoutExpired as exc:
        raise GitHubError("GITHUB_UNAVAILABLE", f"GitHub did not answer within {TIMEOUT} seconds.") from exc
    except OSError as exc:
        raise GitHubError("GH_MISSING", "The GitHub CLI could not run.") from exc


def missing_commit(endpoint, body):
    """Only the commits endpoint's explicit missing-ref response permits a shorter ref."""
    return (
        "/commits/" in endpoint
        and isinstance(body, dict)
        and str(body.get("message", "")).startswith("No commit found for SHA:")
    )


def preview(account, endpoint, limit, *, archive=False):
    gh = checked_cli(account)
    if archive:
        code, data, _ = _run(gh, ["api", "--hostname", HOST, "--", endpoint], account.managed, limit=limit)
        if code:
            raise GitHubError("GITHUB_ACCESS", "GitHub could not open this archive.")
    else:
        status, headers, body = _api(gh, endpoint, account.managed, limit=limit)
        if status == 422 and missing_commit(endpoint, body):
            status = 404
        if status in (401, 403, 404, 429):
            raise GitHubError("GITHUB_ACCESS", "Check the link or GitHub account access.", status=status)
        if status != 200 or not isinstance(body, dict):
            raise _unavailable(status, headers, "Could not read the GitHub revision.")
        data = json.dumps(body).encode()
    checked_cli(account)
    return data


def _positive(value) -> bool:
    return isinstance(value, int) and not isinstance(value, bool) and value > 0


def request(account, endpoint, *, method="GET", body=None, missing=False, etag=None):
    """Authenticated REST for the reviewed repository. A missing optional object differs from a failed read."""
    gh = checked_cli(account)
    status = None
    try:
        status, headers, data = _api(gh, endpoint, account.managed, method=method, body=body, etag=etag)
        checked_cli(account)
        return _response(status, headers, data, missing, etag)
    except GitHubError as error:
        # The second identity check can fail after GitHub has accepted the write.
        # Only the operation's own response can establish that it was refused.
        if method != "GET":
            error.write_possible = (
                error.code not in ("GH_MISSING", "GH_SIGNED_OUT")
                if status is None
                else 200 <= status < 300 or status == 408 or status >= 500
            )
        raise


def _response(status, headers, data, missing, etag):
    if status == 304 and etag:
        return None, etag
    if status == 404 and missing:
        return None, None
    if status == 401:
        raise GitHubError("GH_SIGNED_OUT", "Reconnect your GitHub account.", status=status)
    if status in (200, 201, 202) and isinstance(data, (dict, list)):
        return data, headers.get("etag")
    if status in (404, 409, 422):
        raise GitHubError(
            "REMOTE_CHANGED", "Check access, repository and branch on GitHub before retrying.", status=status
        )
    raise _unavailable(
        status, headers, "GitHub did not confirm this request. Check the connection and repository permissions."
    )
