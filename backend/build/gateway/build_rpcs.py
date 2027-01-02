from __future__ import annotations

from ... import library
from ...broker import discard_rom
from ...hermes import api as hermes_api
from ...hermes import host
from ...hermes.declare import rpc
from ...library import bindings

logger = host.logger


@rpc("build")
def rpc_build(ctx):
    """The Build page's game ↔ conversation binding. Params use ``stored`` (a stored session id), never
    ``session_id``: the gateway would authorize that as a live session and refuse the whole call.
      {action: "prepare"}                        wait out an active Hermes plugin install before session creation or resume
      {action: "start", stored, name?, engineRelease?}   a New Game conversation, before its project exists
      {action: "bind", game, stored, replace?}    give a game its conversation (replace: the removed one's id)
      {action: "cancel", stored}                  forget a New Game conversation that made nothing
      {action: "unbind", game, stored}            stop editing: the game lets go of its conversation
    """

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
                return {"ok": True, "waited": waited}
            stored = params.get("stored")
            here = host.profile_identity()
            registry = host.registry()
            if action == "start":
                record = registry.build_start(
                    stored,
                    here,
                    params.get("name"),
                    params.get("plan"),
                    bindings.kind,
                    engine_release=params.get("engineRelease"),
                )
                return {"ok": True, "pending": {key: record[key] for key in ("storedId", "name", "createdAt")}}
            if action == "bind":
                entry = registry.bind(str(params.get("game") or ""), stored, here, replace=params.get("replace"))
                return {"ok": True, "game": entry["id"], "session": library.public_session(entry.get("session"))}
            if action == "cancel":
                prefix = library.engine_access(registry, here, [stored]).attachment_prefix
                cancelled = registry.build_cancel(stored, here)
                if cancelled and prefix:
                    discard_rom(here, stored, prefix)
                return {"ok": True, "cancelled": cancelled}
            if action == "unbind":
                return {"ok": True, "unbound": registry.unbind(str(params.get("game") or ""), stored, here)}
            return {"ok": False, "code": "INVALID", "error": "Unknown action."}
        except library.BindingError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro build failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return build
