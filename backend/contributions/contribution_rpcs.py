"""Only a user action in the studio can approve an outbound change or run downloaded code."""

from ..hermes.declare import rpc
from ..install import install_source
from ..publish import publish_github
from ..library.gateway import JobError
from ..library.gateway import answered, game_param, game_root, request_id, started
from . import service, monitor


@rpc("game_contributions")
@answered
def rpc_game_contributions(params):
    game = game_param(params)
    root = game_root(game)
    action = params.get("action", "status")
    if action == "status":
        login = params.get("account")
        if "account" in params and (not isinstance(login, str) or not login.strip() or params.get("local") is not True):
            raise JobError("BAD_ACCOUNT", "Choose a GitHub account for the comparison.")
        return service.view(root, include_files=params.get("local") is True, login=login)
    if action in ("pause", "resume", "ack", "dismiss", "connected"):
        return service.change(root, action, event=params.get("event"), key=params.get("review"))
    if action not in ("confirm", "test", "refresh"):
        raise JobError("BAD_ACTION", "Choose a contribution action.")
    key = params.get("review")

    def run(job):
        try:
            job.step("checking")
            if action == "refresh":
                monitor.refresh(root, force=True)
                return service.view(root)
            return service.confirm(root, key, test=action == "test")
        except BlockingIOError as error:
            raise JobError("GAME_BUSY", "A contribution is being updated. Try again.") from error
        except (publish_github.GitHubError, install_source.SourceError) as error:
            if error.code in ("GH_MISSING", "GH_SIGNED_OUT"):
                service.change(root, "setup")
                raise JobError(error.code, "Reconnect GitHub and review the changes again.") from error
            raise JobError(error.code, error.message) from error

    return started(
        request_id(params),
        {"kind": "contribution", "game": game, "action": action, "review": key},
        run,
        lambda: game_root(game),
    )
