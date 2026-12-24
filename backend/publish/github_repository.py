"""A repository's state on GitHub, read in one GraphQL query that names the signed-in account beside it."""

from __future__ import annotations

from . import publish_github
from .publish_github import BRANCH, HOST, LOGIN, GitHubError, Identity, valid_repo

QUERY = """query($owner: String!, $name: String!) {
  viewer { databaseId login }
  repository(owner: $owner, name: $name) {
    databaseId nameWithOwner visibility viewerPermission isEmpty owner { __typename login } defaultBranchRef { name }
  }
}"""
PUSH = ("ADMIN", "MAINTAIN", "WRITE")


def read(account: Identity, repo: str, *, expected_id=None) -> dict:
    """What ``owner/name`` is on GitHub for this account, read as the account itself (another one signed in is
    ``GH_INACTIVE``): ``{state: missing, certain}`` (none; not ``certain``: or a private one this sign-in may not open),
    ``{state: found, id, fullName, url,
    defaultBranch, canPush, owner, ownerType, public}`` (``fullName`` its canonical name, ``owner`` its owner's login,
    ``ownerType`` ``User`` or ``Organization``), or ``{state: unknown, status, retryAfter?}`` when GitHub did not say
    (any other error, a rate limit, a timeout): never taken for missing. With ``expected_id``, a name that is missing
    or another repository's is looked up by that ID; one no longer found by it may be private to this sign-in."""
    if not valid_repo(repo):
        raise GitHubError("INVALID_ARGUMENTS", "Invalid repository name.")
    gh = publish_github.cli()
    try:
        found = _query(gh, account, repo)
        if publish_github.positive(expected_id) and found["state"] != "unknown" and found.get("id") != expected_id:
            status, headers, data = publish_github._api(gh, f"repositories/{expected_id}", account.managed)
            _signed_in(status)
            if status == 404:
                found = found if _opens_private(headers) else {"state": "missing", "certain": False}
            else:
                full = data.get("full_name") if status == 200 and isinstance(data, dict) else None
                found = _query(gh, account, full) if valid_repo(full) else _unknown(status, headers)
    except GitHubError as error:
        if error.code != "GITHUB_UNAVAILABLE":
            raise
        return {"state": "unknown", **error.details()}
    return found


def _query(gh, account, repo):
    owner, name = repo.split("/")
    body = {"query": QUERY, "variables": {"owner": owner, "name": name}}
    status, headers, data = publish_github._api(gh, "graphql", account.managed, method="POST", body=body)
    _signed_in(status)
    answer = data.get("data") if status == 200 and isinstance(data, dict) else None
    viewer = answer.get("viewer") if isinstance(answer, dict) else None
    if not (isinstance(viewer, dict) and publish_github.positive(viewer.get("databaseId"))):
        return _unknown(status, headers)
    if (viewer["databaseId"], str(viewer.get("login")).lower()) != (account.id, account.login.lower()):
        raise publish_github.account_changed()
    node, errors = answer.get("repository"), data.get("errors")
    if errors:
        missing = node is None and all(
            isinstance(item, dict) and item.get("type") == "NOT_FOUND" and item.get("path") == ["repository"]
            for item in errors
        )
        return {"state": "missing", "certain": _opens_private(headers)} if missing else _unknown(status, headers)
    node = node if isinstance(node, dict) else {}
    full, owner = node.get("nameWithOwner"), node.get("owner") if isinstance(node.get("owner"), dict) else {}
    login, kind = owner.get("login"), owner.get("__typename")
    if not publish_github.positive(node.get("databaseId")) or not (isinstance(full, str) and valid_repo(full)):
        return {"state": "unknown", "status": status}
    if not (isinstance(login, str) and LOGIN.match(login) and isinstance(kind, str)):
        return {"state": "unknown", "status": status}
    ref = node.get("defaultBranchRef")
    branch = ref.get("name") if isinstance(ref, dict) else None
    if ref is None and node.get("isEmpty") is True:
        # GraphQL names no default branch before the first push; REST names the one it will be.
        status, headers, data = publish_github._api(gh, f"repos/{full}", account.managed)
        _signed_in(status)
        if status != 200:
            return _unknown(status, headers)
        branch = data.get("default_branch") if isinstance(data, dict) else None
    return {
        "state": "found",
        "id": node["databaseId"],
        "fullName": full,
        "url": f"https://{HOST}/{full}",
        "defaultBranch": branch if isinstance(branch, str) and BRANCH.match(branch) else None,
        "canPush": node.get("viewerPermission") in PUSH,
        "owner": login,
        "ownerType": kind,
        "private": node.get("visibility") == "PRIVATE",
        "public": node.get("visibility") == "PUBLIC",
    }


def _opens_private(headers) -> bool:
    return "repo" in headers.get("x-oauth-scopes", "").replace(" ", "").split(",")


def _signed_in(status):
    if status == 401:
        raise GitHubError("GH_SIGNED_OUT", "GitHub refused the CLI's sign-in; sign in again.", status=status)


def _unknown(status, headers) -> dict:
    return {"state": "unknown", **publish_github.unavailable(status, headers, "").details()}
