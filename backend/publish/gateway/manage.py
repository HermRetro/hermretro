"""Explicit studio edits, separate from upload reviews and confirmations."""

from ...game import game_card, layout, release
from ...library.gateway import JobError
from .. import github_repository, publish_github
from . import publish_game, publish_git, publish_unlink, reviews


def change_visibility(record, params):
    name, number = record.get("repo"), record.get("repoId")
    target = params.get("visibility")
    if not (
        publish_github.valid_repo(name)
        and type(number) is int
        and number > 0
        and params.get("repo") == name
        and params.get("repoId") == number
        and target in ("private", "public")
        and params.get("account")
        and type(params.get("accountId")) is int
    ):
        raise JobError("BAD_PARAMS", "Review the repository and visibility again.")
    account = publish_github.identity(params["account"])
    if target == "public":
        found, refs = publish_git.read_remote(account, name, expected_id=number)
    else:
        found = github_repository.read(account, name, expected_id=number)
    if not (
        account.id == params["accountId"]
        and found.get("id") == number
        and found.get("fullName") == name
        and found.get("ownerType") == "User"
        and found["owner"].lower() == account.login.lower()
        and found["canPush"]
        and found.get("private" if target == "public" else "public")
    ):
        raise JobError("REVIEW_CHANGED", "The repository, account or visibility changed. Review again.")
    if target == "public":
        branch, recorded, heads = found.get("defaultBranch"), record.get("branch"), refs()
        if branch != recorded and f"refs/heads/{recorded}" in heads:
            raise JobError("BRANCH_CHANGED", "The default branch changed. Check the repository on GitHub.")
        if not record.get("commit") or heads.get(f"refs/heads/{branch}") != record["commit"]:
            raise JobError("REMOTE_MOVED", "The branch changed since the last upload. Check it on GitHub.")
    # Address the immutable repository ID, never a replacement at the old name.
    updated = publish_github.request(account, f"repositories/{number}", method="PATCH", body={"visibility": target})
    if not isinstance(updated, dict) or updated.get("id") != number or updated.get("visibility") != target:
        raise JobError("REPO_UNKNOWN", "Check visibility on GitHub before trying again.")
    return {"ok": True, "visibility": target}


def save_card(root, params):
    fields = params.get("fields")
    if (
        not isinstance(fields, dict)
        or not fields
        or fields.keys() - {"title", "tagline", "description", "genres", "license", "author"}
    ):
        raise JobError("BAD_PARAMS", "Choose game details to edit.")
    if "author" in fields and not publish_github.clean_name(fields["author"]):
        raise JobError("BAD_PARAMS", "Enter a copyright name, not an email address.")
    with game_card.folder_lock(root):
        card = game_card.load(root, required=True)
        if not card or game_card.card_path(root).is_symlink() or reviews.digest(card) != params.get("cardRevision"):
            raise JobError("REVIEW_CHANGED", "Game details changed. Reopen them before editing.")
        result = game_card.update(root, fields, genres_from_user=True if "genres" in fields else None)
        if not result["ok"]:
            raise JobError("BAD_PARAMS", " ".join(result["problems"]))
        if "author" in fields:
            game_card.set_fields(root, {"author": publish_github.clean_name(fields["author"])})
        if "license" in fields or "author" in fields:
            layout.ensure(root, publishing=True)
        return {"ok": True}


def handle(root, entry, params):
    with publish_game._game_lock(root):
        publish_game._entry(entry)
        if params["action"] == "unlink":
            return _coded(lambda: publish_unlink.unlink(root, params))
        record = release.published(root)
        if (
            not record
            or release.installed(root)
            or release.pending(root)
            or params.get("commit") != record.get("commit")
        ):
            raise JobError("REVIEW_CHANGED", "Check the latest upload before editing this game.")
        if params["action"] == "saveCard":
            return save_card(root, params)
        return _coded(lambda: change_visibility(record, params))


def _coded(step):
    try:
        return step()
    except (publish_github.GitHubError, publish_git.PublishGitError) as error:
        raise JobError(error.code, error.message) from error
