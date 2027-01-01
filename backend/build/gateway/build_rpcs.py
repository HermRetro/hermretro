from __future__ import annotations

from ...hermes import api as hermes_api, host
from ...hermes.declare import rpc
from ...broker import discard_rom
from ... import library
from ...library import bindings
from .. import plan_stages
from . import plan_audio, plan_cards, plan_documents, plan_previews

logger = host.logger


@rpc("build")
def rpc_build(ctx):
    """The Build page's game ↔ conversation binding. Params use ``stored`` (a stored session id), never
    ``session_id``: the gateway would authorize that as a live session and refuse the whole call.
      {action: "prepare"}                        wait out an active Hermes plugin install before session creation or resume
      {action: "start", stored, name?, plan?, engineRelease?}   a New Game conversation, before its project exists
      {action: "bind", game, stored, replace?}    give a game its conversation (replace: the removed one's id)
      {action: "cancel", stored}                  forget a New Game conversation that made nothing
      {action: "unbind", game, stored}            stop editing: the game lets go of its conversation
      {action: "plan", game | stored}             a Guided session, with its cards
      {action: "sound", game, stored, review, kind, index, mode, offset?}    stereo samples for one Guided preview
      {action: "approve", game?, stored, stage, review, pick?, rest?, delegate?, skip?, audio?, topics?}   settle a review
      {action: "answer", game?, stored, review, answers}    save a batch of Guided answers
      {action: "preferences", game?, stored, review, skip, topics?, finish?}   set review preferences for the game
      {action: "withdraw", game?, stored, review}   take back a card before answering it with a message
      {action: "revisit", game?, stored, stage, review, decision?, topics?}   reopen a decision or return to the draft brief"""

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
            if action in ("plan", "sound", "answer", "approve", "revisit", "preferences", "withdraw"):
                game = params.get("game")
                find = bindings.plan_in(here, game=str(game)) if game else bindings.plan_in(here, ids=[str(stored)])
                if action == "sound":
                    return plan_audio.chunk(find(registry.load()), params)
                if action == "plan":
                    return {"ok": True, "plan": plan_cards.detail(find(registry.load()))}
                if action == "preferences":
                    stages = plan_stages.preferences(
                        registry,
                        find,
                        params.get("review"),
                        stored,
                        params.get("skip"),
                        topics=params.get("topics"),
                        finish=params.get("finish"),
                    )
                    if stages.get("live"):
                        plan_documents.write((find(registry.load()) or {}).get("projectRoot"), stages)
                    return {"ok": True, "stages": plan_stages.public({"stages": stages})}
                if action == "withdraw":
                    stages = plan_stages.withdraw(registry, find, params.get("review"), stored)
                    return {"ok": True, "stages": plan_stages.public({"stages": stages})}
                if action == "revisit":
                    stages = plan_stages.revisit(
                        registry,
                        find,
                        params.get("stage"),
                        params.get("review"),
                        stored,
                        decision=params.get("decision"),
                        topics=params.get("topics"),
                    )
                    return {"ok": True, "stages": plan_stages.public({"stages": stages})}
                if action == "answer":
                    stages = plan_stages.answer(
                        registry, find, params.get("review"), stored, params.get("answers"), plan_previews.select
                    )
                else:
                    stages = plan_stages.approve(
                        registry,
                        find,
                        params.get("stage"),
                        params.get("review"),
                        stored=stored,
                        skip=params.get("skip"),
                        topics=params.get("topics"),
                        delegate=params.get("delegate") is True,
                        audio=params.get("audio"),
                        rest=params.get("rest") is True,
                        pick=params.get("pick"),
                    )
                bound = find(registry.load()) or {}
                if action == "answer":
                    plan_documents.apply_identity(bound, stages)
                plan_documents.write(bound.get("projectRoot"), stages)
                return {"ok": True, "stages": plan_stages.public({"stages": stages})}
            return {"ok": False, "code": "INVALID", "error": "Unknown action."}
        except (library.BindingError, plan_stages.StageError) as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro build failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return build
