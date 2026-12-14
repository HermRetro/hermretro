"""Studio-only sharing. Job admission consumes the review once, including across retries."""

import shlex

from ...hermes import host
from ...hermes.declare import rpc
from .. import github_setup, publish_github
from ...catalog import licence
from ...library.gateway import jobs
from ...library.gateway import answered, bad, game_param, game_root, request_id, started
from . import export_game, publish_game, publish_tools, reviews


@rpc("game_share")
@answered
def rpc_game_share(params: dict) -> dict:
    game = game_param(params)
    root = game_root(game)
    action = params.get("action")
    kind = params.get("kind", "export")
    if kind not in ("export", "publish"):
        return bad("Choose Export or GitHub.")
    scope = ("studio", game, str(root), kind)

    def entry():
        return host.registry().get(game) if game_root(game) == root else None

    if action == "cancel":
        return jobs.cancel_share(request_id(params), game)
    if action == "review":
        if kind == "export":
            return export_game.export(root, entry, params, scope)
        answer = publish_game.check(root, entry, publish_tools.options_for(params), scope)
        return {**answer, "licenses": list(licence.LICENSES)}
    if action != "confirm":
        return bad("Review the game before sharing.")
    key = params.get("review")

    def admit():
        nonlocal review
        review = reviews.get(key, scope, consume=True)

    def run(job):
        job.step("checking")
        if kind == "export":
            return export_game.export(root, entry, review.options, scope, review, job)
        return publish_game.check(root, entry, publish_game.Options(**review.options), scope, review=review, job=job)

    review = None
    return started(request_id(params), {"kind": kind, "game": game, "review": key}, run, admit)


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
            "loginCommand": shlex.join([gh, "auth", "login", "--hostname", "github.com", "--web"]) if gh else None,
            "accounts": publish_github.accounts(),
            "version": github_setup.VERSION,
        }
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
