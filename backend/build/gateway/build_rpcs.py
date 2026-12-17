from __future__ import annotations

from ...hermes import api as hermes_api, host
from ...hermes.declare import rpc
from ... import library
from ...library import bindings
from .. import plan_stages
from . import plan_cards, readiness

logger = host.logger


@rpc("build")
def rpc_build(ctx):
    """The Build page's game ↔ conversation binding. Params use ``stored`` (a stored session id), never
    ``session_id``: the gateway would authorize that as a live session and refuse the whole call.
      {action: "prepare", newGame?}              wait for plugin installs and check New Game tools before session creation
      {action: "start", stored, name?, plan?}     a New Game conversation, before its project exists
      {action: "bind", game, stored, replace?}    give a game its conversation (replace: the removed one's id)
      {action: "cancel", stored}                  forget a New Game conversation that made nothing
      {action: "unbind", game, stored}            stop editing: the game lets go of its conversation
      {action: "plan", game | stored}             a Plan first game's planning session, with its cards
      {action: "approve", game | stored, stage, review, pick?, rest?}   the user approves the review shown to them"""

    def build(params, **_kwargs):
        params = params if isinstance(params, dict) else {}
        action = params.get("action")
        try:
            # Plugin RPCs run off the gateway loop. Hold no library lock while Hermes reloads.
            if action == "prepare":
                ready, waited = hermes_api.wait_for_plugin_install()
                if not ready:
                    return {
                        "ok": False,
                        "code": "INSTALLING",
                        "error": "Hermes is still installing plugins. Try again.",
                    }
                if params.get("newGame") is True:
                    failure = readiness.new_game(bindings.kind(ctx))
                    if failure:
                        return failure
                return {"ok": True, "waited": waited}
            stored = params.get("stored")
            here = host.profile_identity()
            registry = host.registry()
            if action == "start":
                record = registry.build_start(
                    stored, here, params.get("name"), params.get("plan"), lambda: bindings.kind(ctx)
                )
                return {"ok": True, "pending": {key: record[key] for key in ("storedId", "name", "createdAt")}}
            if action == "bind":
                entry = registry.bind(str(params.get("game") or ""), stored, here, replace=params.get("replace"))
                return {"ok": True, "game": entry["id"], "session": library.public_session(entry.get("session"))}
            if action == "cancel":
                return {"ok": True, "cancelled": registry.build_cancel(stored, here)}
            if action == "unbind":
                return {"ok": True, "unbound": registry.unbind(str(params.get("game") or ""), stored, here)}
            if action in ("plan", "approve"):
                game = params.get("game")
                find = bindings.plan_in(here, game=str(game)) if game else bindings.plan_in(here, ids=[str(stored)])
                if action == "plan":
                    return {"ok": True, "plan": plan_cards.detail(find(registry.load()))}
                stages = plan_stages.approve(
                    registry,
                    find,
                    params.get("stage"),
                    params.get("review"),
                    rest=params.get("rest") is True,
                    pick=params.get("pick"),
                )
                return {
                    "ok": True,
                    "stages": plan_stages.public({"workflow" if "version" in stages else "stages": stages}),
                }
            return {"ok": False, "code": "INVALID", "error": "Unknown action."}
        except (library.BindingError, plan_stages.StageError) as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro build failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return build
