"""Studio-only sharing. Job admission consumes the review once, including across retries."""

import shlex
from dataclasses import replace

from ...hermes import host
from ...hermes.declare import rpc
from .. import github_setup, publish_github
from ...game import licence
from ...system import flags
from ...library.gateway import JobError, jobs
from ...library.gateway import answered, bad, game_param, game_root, request_id, started
from . import discover, discover_listing, export_game, manage, publish_game, publish_tools, reviews, sign_in


def _require_discover(listing):
    enabled = flags.read().enabled
    if "discover" not in enabled:
        raise JobError("FLAG_OFF", "Discover is not turned on.")
    if isinstance(listing, dict) and listing.get("mirror") is True and "discover_hosting" not in enabled:
        raise JobError("FLAG_OFF", "Temporary Discover hosting is not turned on.")


@rpc("game_share")
@answered
def rpc_game_share(params: dict) -> dict:
    action = params.get("action")
    if action in discover.ACTIONS or (action == "review" and params.get("discover") is not None):
        _require_discover(params.get("discover"))
    if action in discover.ACTIONS:
        game = game_param(params, "id" if "id" in params else "game")
        return discover.handle(game_root(game), params)
    game = game_param(params)
    root = game_root(game)
    kind = params.get("kind", "export")
    if kind not in ("export", "publish"):
        return bad("Choose Export or GitHub.")
    scope = ("studio", game, str(root), kind)

    def entry():
        return host.registry().get(game) if game_root(game) == root else None

    if action in ("saveCard", "changeVisibility", "unlink"):
        return manage.handle(root, entry, params)
    if action == "cancel":
        return jobs.cancel_share(request_id(params), game)
    if action == "review":
        if kind == "export":
            return export_game.export(root, entry, params, scope)
        visibility = params.get("visibility", "public")
        if visibility not in ("private", "public", "current"):
            return bad("Choose Public or Private.")
        listing = params.get("discover")
        # Older studios bundled first upload and submission. The separate Publish tab
        # names an existing upload, which must still match under the game lock.
        commit = params.get("publishedCommit")
        if listing is not None and "visibility" in params and (not isinstance(commit, str) or not commit):
            return bad("Upload to GitHub before publishing on Discover.")
        options = replace(
            publish_tools.options_for(params), discover=listing, visibility=visibility, published_commit=commit
        )
        answer = publish_game.check(root, entry, options, scope)
        return {**answer, "licenses": list(licence.LICENSES)}
    if action != "confirm":
        return bad("Review the game before sharing.")
    key = params.get("review")
    submit = params.get("submit") is True

    def admit():
        nonlocal review
        review = reviews.get(key, scope, consume=True)
        # The confirmation can omit every listing field. The stored review decides what would be published.
        if submit or review.options.get("discover") is not None:
            _require_discover(review.options.get("discover"))
        if submit:
            discover_listing.check_rights(review.options.get("discover") if kind == "publish" else None)

    def run(job):
        job.step("checking")
        if kind == "export":
            return export_game.export(root, entry, review.options, scope, review, job)
        return publish_game.check(
            root,
            entry,
            publish_game.Options(**review.options),
            scope,
            review=review,
            job=job,
            submit=discover.submit_published if submit else None,
        )

    review = None
    return started(request_id(params), {"kind": kind, "game": game, "review": key, "submit": submit}, run, admit)


@rpc("game_share_setup")
@answered
def rpc_game_share_setup(params: dict) -> dict:

    action = params.get("action")
    if action == "status":
        gh = publish_github.find_gh()
        return {
            "ok": True,
            "git": bool(github_setup.git()),
            "installer": bool(github_setup.git_installer()),
            "gh": bool(gh),
            "loginCommand": shlex.join(sign_in.command(gh)) if gh else None,
            "accounts": publish_github.accounts(),
            "version": github_setup.VERSION,
        }
    if action == "signIn":
        return sign_in.start()
    if action == "signInStatus":
        return sign_in.status(params.get("signIn"))
    if action == "cancelSignIn":
        return sign_in.cancel(params.get("signIn"))
    if action in ("installGit", "installCli"):
        game = game_param(params)

        def run(job):
            job.step("installing")
            if action == "installGit":
                github_setup.install_git()
            else:
                github_setup.install()
            return {"ok": True}

        return started(request_id(params), {"kind": action, "game": game}, run, lambda: game_root(game))
    return bad("Choose a setup step.")
