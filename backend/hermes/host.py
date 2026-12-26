"""The helpers every feature's Hermes side shares, and the engine tool handler. Features call them as ``host.<name>``
at call time, so one ``mock.patch.object(host, ...)`` reaches every module.

Handlers run wherever Hermes dispatches tools (gateway, plugin host or an isolated turn process). They hold no state
of their own: every call goes to the broker.
"""

from __future__ import annotations

import json
import logging
import os
import secrets
import threading
import time
from dataclasses import dataclass, field
from pathlib import Path

from .. import build, game, library, runs
from ..system import engines, paths, profiles
from ..toolchain import recorder
from . import api as hermes_api, chat_state, contracts, results, workflow

# try_connect is used by the feature modules as host.try_connect, so a test's patch here reaches them.
from ..broker import (
    BrokerRestarting,
    BrokerUnavailable,
    OtherCopyBusy,
    ensure_broker,
    try_connect,
)

logger = logging.getLogger(__name__)

_APPROVAL_TOOLS = {"chromatic_flash", "chromatic_play", "chromatic_setup", "chromatic_device_capture"}
# The capture actions that open the physical device's feed; the others read or close what is already open.
_CAPTURE_APPROVAL_ACTIONS = {"connect", "start_recording"}
FRAMES_DIR = "frames"


# Runtime session ids of delegated subagents alive in this process. The subagent_start hook and
# the child's tool calls run in the same process, so this is host-observed, not model-supplied.
@dataclass
class _Delegation:
    parent: str
    aliases: set[str] = field(default_factory=set)


_child_sessions: dict[str, _Delegation] = {}
_child_lock = threading.Lock()


def data_dir() -> Path:
    """The active profile's plugin data directory (``<profile_home>/plugin-data/hermretro``)."""
    return hermes_api.plugin_data_dir(paths.PLUGIN_ID)


def profile_home(identity: str | Path | None = None) -> Path:
    """The Hermes profile home directory containing ``plugin-data/hermretro``."""
    base = Path(identity) if identity is not None else data_dir()
    return base.parents[1]


def profile_identity() -> str:
    """The active profile's plugin data directory."""
    return str(data_dir().resolve())


def serves_studio(ctx) -> bool:
    return profiles.is_studio(ctx.profile_name)


def _attach_images() -> bool:
    """Any failure means "do not attach"; the saved files still carry the images."""
    return hermes_api.tool_results_take_images()


def is_child(session_id: str) -> bool:
    with _child_lock:
        return bool(session_id) and session_id in _child_sessions


def parent_session(session_id: str) -> str:
    with _child_lock:
        return _child_sessions[session_id].parent if session_id in _child_sessions else session_id


def on_subagent_start(child_session_id=None, parent_session_id=None, **_kwargs):
    if child_session_id:
        parent = str(parent_session_id or "")
        with _child_lock:
            root = _child_sessions[parent].parent if parent in _child_sessions else parent
            _child_sessions[str(child_session_id)] = _Delegation(root, {str(child_session_id)})


def rotate_child(old_session_id, session_id) -> bool:
    with _child_lock:
        if old_session_id not in _child_sessions:
            return False
        delegation = _child_sessions[old_session_id]
        delegation.aliases.add(session_id)
        _child_sessions[session_id] = delegation
        return True


def on_subagent_stop(child_session_id=None, **_kwargs):
    if child_session_id:
        with _child_lock:
            if delegation := _child_sessions.get(str(child_session_id)):
                for alias in delegation.aliases:
                    if _child_sessions.get(alias) is delegation:
                        del _child_sessions[alias]


def _deliver(response: dict, name: str, context: str | None = None, extra: dict | None = None):
    """By now the tool has already run, so a failure here (the frames folder cannot be written, say) must not read as
    "the tool did not run"."""
    try:
        return results.encode(response, name, data_dir() / "frames", _attach_images(), context, extra)
    except Exception as error:
        logger.exception("Chromatic tool %s ran but its result could not be fully delivered", name)
        problem = f"{type(error).__name__}: {error}"
    try:
        plain = results.encode(response, name, None, False, context, extra)  # the same, without saving images
        payload = json.loads(plain) if isinstance(plain, str) else None
        if response.get("ok") and isinstance(payload, dict):
            payload["deliveryProblem"] = (
                "The tool ran. Its images could not be saved or attached "
                f"({problem}); the rest of the result is complete."
            )
            return json.dumps(payload)
        return plain
    except Exception:
        logger.exception("Chromatic tool %s: plain delivery failed too", name)
        if not response.get("ok") and not response.get("denied") and response.get("dispatched") is not False:
            return results.unknown_outcome(response, name)
        if not response.get("ok"):
            return json.dumps(
                {
                    "error": f"hermretro could not report why this call did not run ({problem}).",
                    "code": "ADAPTER_ERROR",
                    "dispatched": False,
                    "nextStep": results.ADAPTER_ERROR_NEXT_STEP,
                }
            )
        return json.dumps(
            {
                "error": f"The tool ran, but hermretro could not deliver its result ({problem}).",
                "code": "RESULT_NOT_DELIVERED",
                "dispatched": True,
                "nextStep": "The operation was sent to the engine. Inspect current state before deciding what to "
                "do; do not simply repeat it.",
            }
        )


# How many numbered folders a new game tries when other chats keep taking the free one.
NAME_ATTEMPTS = 5

# How long, in all, a tool call waits for a broker of older code to finish its work after an update (it then stops,
# and this call starts the new one), and how often it asks.
RESTART_WAIT = 120.0
RESTART_POLL = 1.0


def _broker_for_call():
    """The broker for an engine tool call. While one of older code finishes its work and makes way, this waits for the
    next one, up to RESTART_WAIT in all; a connection lost meanwhile is part of that handoff."""
    deadline = time.monotonic() + RESTART_WAIT
    restarting = None
    while True:
        try:
            return ensure_broker(deadline=deadline)
        except OtherCopyBusy:
            raise
        except BrokerRestarting as error:
            if not error.waits:
                raise
            restarting = error
        except BrokerUnavailable:
            if restarting is None:
                raise
        if deadline - time.monotonic() <= RESTART_POLL:
            raise restarting
        time.sleep(RESTART_POLL)


def _destination_taken(response: dict) -> bool:
    result = response.get("result") if response.get("ok") else None
    structured = (result or {}).get("structuredContent")
    return bool(result and result.get("isError") and isinstance(structured, dict)) and (
        structured.get("code") == "PROJECT_ALREADY_EXISTS"
    )


_STAY_IN_TOOLS = (
    "Do not build, play or edit the game outside the chromatic tools while they are unavailable, and do not "
    "save a workaround as a skill."
)


def broker_activity(ids: list[str], *, desktop=False) -> dict:
    if not ids:
        return {}
    client, _ = try_connect(paths.runtime_dir())
    if client is None:
        return {}
    try:
        with client:
            request = {"op": "activity", "profile": profile_identity(), "ids": ids, "limit": 1, "include_frame": False}
            if desktop:
                request["desktop"] = True
            return client.request(request)
    except (BrokerUnavailable, ValueError):
        return {}


def other_copy_busy(error: OtherCopyBusy, conversation_id: str, session_id: str) -> dict:
    """Whether one of that copy's games is this chat's (hermretro's folder changed while the chat was working); unknown
    when that copy cannot be asked (an older version)."""
    own = None
    ids = [value for value in (conversation_id, session_id) if value]
    answer = broker_activity(ids)
    if answer.get("ok"):
        own = answer.get("matched") == "chat" and bool((answer.get("lane") or {}).get("alive"))
    where = f" ({error.plugin_root})" if error.plugin_root else ""
    if own:
        message = (
            f"This chat's game is still open in another copy of hermretro{where}: hermretro's plugin folder changed "
            "while this chat was working, and that copy keeps the chat's game until it has been idle for a while "
            "(longer while its player is open). Nothing was run."
        )
        next_step = "Tell the user the game tools are paused for that reason, and stop. " + _STAY_IN_TOOLS
    elif own is False:
        message = str(error) + " Nothing was run."
        next_step = (
            "Tell the user another copy of hermretro is running games in other chats and that the game tools work "
            "here once that copy has let go of them, some minutes after those games are closed, and stop: do not "
            "wait or sleep for it, and call the tool again only when the user asks. " + _STAY_IN_TOOLS
        )
    else:
        message = (
            str(error) + " One of those may be this chat's own game, if hermretro's plugin folder changed while it "
            "was working. Nothing was run."
        )
        next_step = (
            "Tell the user the game tools are paused until that copy of hermretro has let go of its games, some "
            "minutes after they are closed, and stop: do not wait or sleep for it. " + _STAY_IN_TOOLS
        )
    return {"error": message, "code": "UNAVAILABLE", "dispatched": False, "nextStep": next_step}


def engine_call(tool: str, args: dict, kwargs: dict, policy: dict | None = None) -> tuple[dict, str | None]:
    """``(the broker's response, chat_state's note for the result)``. ``policy``: the plugin settings the broker applies
    (hardware, the live player, the scratch folder). Raises OtherCopyBusy, BrokerRestarting and BrokerUnavailable."""
    conversation_id = str(kwargs.get("conversation_id") or "")
    session_id = str(kwargs.get("session_id") or "")
    owner = {"profile": profile_identity(), "conversation_id": conversation_id} if conversation_id else None
    origin = {
        "session_id": session_id,
        "task_id": str(kwargs.get("task_id") or ""),
        "delegated": is_child(session_id),
        "studio": True,
    }
    ids = [conversation_id, session_id]
    refused = runs.hardware_refusal(ids, tool)
    if refused is not None:
        return {"denied": {"code": refused[0], "message": refused[1]}}, None
    # A benchmark run's game is made in its run's folder, whatever the model asked for.
    run_game = runs.destination(ids) if tool in contracts.CREATORS else None
    if run_game is not None:
        args = {**args, "destinationPath": run_game}
    # New games live in the Studio's games folder unless the user asked for another place.
    automatic = tool in contracts.CREATORS and not args.get("destinationPath")
    with _broker_for_call() as client:
        for _attempt in range(NAME_ATTEMPTS):
            if automatic:
                paths.games_dir(create=True)
                args = {**args, "destinationPath": contracts.default_destination(args.get("name"))}
            try:
                response = client.call(owner, tool, args, origin=origin, policy=policy or {})
            except (BrokerUnavailable, ValueError) as error:
                # The request may have reached the engine even if the reply was lost or malformed.
                return {"ok": False, "dispatched": None, "error": str(error)}, None
            # Two chats making games of the same name can both pick the same free folder; the
            # engine refuses the second, which then takes the next free number.
            if not (automatic and _destination_taken(response)):
                break
    if conversation_id and session_id and session_id != conversation_id and not origin["delegated"]:
        try:  # a game's conversation keeps its game when compression rotates the session id
            registry().note_alias(profile_identity(), conversation_id, session_id)
        except Exception:
            logger.debug("hermretro: could not record the session alias", exc_info=True)
    context = chat_state.engine_result(
        tool,
        args,
        response,
        session_id=session_id,
        conversation_id=conversation_id,
        project=lambda: chat_project(conversation_id, session_id),
    )
    return response, _with_guidance(context, conversation_id, session_id)


def _with_guidance(context: str | None, conversation_id: str, session_id: str) -> str | None:
    if context and not is_child(session_id):
        try:
            kind, bound = _chat_binding(conversation_id, session_id)
            if kind in ("game", "pending") and bound:
                context += " " + workflow.context(kind, bound, profile_identity(), resuming=True)
                access = library.Access(engines.recorded(bound), mode=build.modes.recorded(bound, profile_identity()))
                if (
                    kind == "game"
                    and bound.get("projectRoot")
                    and not access.native_chat
                    and not engines.of(access.engine).authoring_helpers
                ):
                    checks = build.pipeline.check_summary(Path(bound["projectRoot"]))
                    if checks:
                        context += " Test plan on disk: " + json.dumps(checks, separators=(",", ":"))
            elif runs.session_of([conversation_id, session_id]):
                access = library.engine_access(registry(), profile_identity(), [conversation_id, session_id])
                if engines.of(access.engine).authoring_helpers and access.root:
                    context += " " + workflow.rules(access.engine, access.components)
                    context += " " + build.authoring.progress(access.root, None)
        except Exception:
            logger.debug("hermretro: could not restore game guidance", exc_info=True)
    return context


def make_tool_handler(ctx, tool: dict):
    original = tool["name"]
    name = contracts.hermes_name(original)

    def handler(args: dict, **kwargs) -> object:
        conversation_id = str(kwargs.get("conversation_id") or "")
        session_id = str(kwargs.get("session_id") or "")
        try:
            policy = {
                "hardware_enabled": bool(ctx.get_config("hardware_enabled", False)),
                "live_player": bool(ctx.get_config("live_player", True)),
            }
            args = args if isinstance(args, dict) else {}
            if original == "device_capture" and policy["hardware_enabled"] and not recorder.available():
                return json.dumps({"error": "Tool unavailable.", "code": "UNKNOWN_TOOL", "dispatched": False})
            if original == "scene_apply" and "operationsPath" in args:
                # The broker reads an operations file only from the project or this profile's scratch folder.
                scratch = hermes_api.scratch_dir()
                policy["scratch_dir"] = str(scratch) if scratch else None
            replay = False
            if original == "rom_build" and "replayChecks" in args:
                args = args.copy()
                replay = args.pop("replayChecks")
                if type(replay) is not bool or (replay and ("sourcePath" in args or "projectPath" in args)):
                    return json.dumps(
                        {
                            "error": "Use boolean replayChecks only for the selected game.",
                            "dispatched": False,
                            "code": "INVALID_ARGUMENTS",
                            "nextStep": "Omit sourcePath and projectPath for replay, or omit replayChecks.",
                        }
                    )
            response, context = engine_call(original, args, kwargs, policy)
            extra = _build_extra(response, args, conversation_id, session_id) if original == "rom_build" else None
            if replay:
                from .playtesting import with_replay

                extra = with_replay(response, kwargs, extra)
                if extra and "playtest" in extra:
                    replay_context = extra["playtest"].pop(results.CONTEXT_KEY, None)
                    if context or replay_context:
                        note = chat_state.current_note(
                            session_id, conversation_id, lambda: chat_project(conversation_id, session_id)
                        )
                        context = _with_guidance(note, conversation_id, session_id)
            if original == "project_inspect" and args.get("summary") and not is_child(session_id):
                extra = _summary_extra(response, conversation_id, session_id)
            preview = (response.get("result") or {}).get("desktopPreview") if original == "web_preview" else None
            if preview and response.get("nativeChat") and not is_child(session_id):
                extra = {"desktopPreview": preview}
            return _deliver(response, name, context, extra)
        except OtherCopyBusy as error:
            return json.dumps(other_copy_busy(error, conversation_id, session_id))
        except BrokerRestarting as error:
            return json.dumps(broker_restarting(error))
        except BrokerUnavailable as error:
            return json.dumps(broker_unavailable(error))
        except Exception as error:  # a handler must never raise
            logger.exception("Chromatic tool %s failed in the host adapter", name)
            return json.dumps(
                {
                    "error": f"hermretro adapter error: {type(error).__name__}: {error}",
                    "code": "ADAPTER_ERROR",
                    "nextStep": results.ADAPTER_ERROR_NEXT_STEP,
                }
            )

    return handler


def _summary_extra(response: dict, conversation_id: str, session_id: str) -> dict | None:
    try:
        result = response.get("result") or {}
        root = (result.get("structuredContent") or {}).get("projectRoot")
        if root and root == chat_project(conversation_id, session_id):
            checks = build.pipeline.check_summary(Path(root))
            return {"testPlan": checks} if checks else None
    except Exception:
        logger.debug("hermretro: could not summarize the test plan", exc_info=True)
    return None


def _build_extra(response: dict, args: dict, conversation_id: str, session_id: str) -> dict | None:
    """The test plan's checks whose results this build left on an earlier ROM. Never raises: the build has already
    run."""
    if response.get("nativeChat"):
        return None
    try:
        result = response.get("result") if response.get("ok") else None
        structured = (result or {}).get("structuredContent")
        if not isinstance(structured, dict) or result.get("isError") or structured.get("success") is not True:
            return None
        root = structured.get("projectRoot") or chat_project(conversation_id, session_id)
        built = game.project.built_rom_sha256(structured)
        left = build.pipeline.after_build(Path(root), args, built) if isinstance(root, str) and root else None
        return {"testPlan": left} if left else None
    except Exception:
        logger.debug("hermretro: could not read the test plan after a build", exc_info=True)
        return None


def broker_restarting(error: BrokerRestarting) -> dict:
    again = "in a minute" if error.waits else "in a few minutes; if it still answers this, tell the user"
    return {
        "error": f"{error} Nothing was run.",
        "code": "RESTARTING",
        "dispatched": False,
        "nextStep": f"Call it again {again}. Do not stop or restart hermretro's background processes yourself. "
        + _STAY_IN_TOOLS,
    }


def broker_unavailable(error: BrokerUnavailable) -> dict:
    return {
        "error": str(error),
        "code": "UNAVAILABLE",
        "dispatched": False,
        "nextStep": "Load the skill hermretro:setup for how to prepare this machine. " + _STAY_IN_TOOLS,
    }


def registry() -> library.Registry:
    return library.Registry(paths.library_dir())


def game_root(identifier) -> Path | None:
    entry = registry().get(identifier) if game.valid_id(identifier) else None
    root = Path(entry["projectRoot"]) if entry else None
    return root if root is not None and root.is_dir() else None


def _chat_binding(conversation_id: str, session_id: str) -> tuple[str | None, dict | None]:
    """What this chat is on the Build page: ``("game", entry)``, ``("pending", record)`` (a New Game conversation
    whose project does not exist yet) or ``(None, None)``."""
    ids = [value for value in (conversation_id, session_id) if value]
    return registry().binding_for(profile_identity(), ids) if ids else (None, None)


def bound_game(conversation_id: str, session_id: str) -> dict | None:
    kind, entry = _chat_binding(conversation_id, session_id)
    return entry if kind == "game" and isinstance(entry, dict) else None


def chat_project(conversation_id: str, session_id: str) -> str | None:
    """The project this chat works on: the game whose Build conversation it is, else its broker lane's
    selection (memory only, never starts the broker or a worker), else the library game whose chat link is
    this conversation. A game's own chat always answers its game, so no other game can stand in for it."""
    ids = [value for value in (conversation_id, session_id) if value]
    if not ids:
        return None
    bound = bound_game(conversation_id, session_id)
    if bound is not None and isinstance(bound.get("projectRoot"), str):
        return bound["projectRoot"]
    answer = broker_activity(ids)
    if answer.get("ok") and answer.get("matched") == "chat":
        root = (answer.get("lane") or {}).get("project_root")
        if isinstance(root, str) and root:
            return root
    here = profile_identity()
    linked = [
        entry
        for entry in registry().load()["games"].values()
        if isinstance(entry, dict)
        and isinstance(entry.get("chat"), dict)
        and entry["chat"].get("profile") in (None, here)
        and (entry["chat"].get("conversationId") in ids or entry["chat"].get("sessionId") in ids)
    ]
    linked.sort(key=lambda entry: -(entry.get("updatedAt") or 0))
    return linked[0]["projectRoot"] if linked and isinstance(linked[0].get("projectRoot"), str) else None


def tool_result_payload(result) -> dict | None:
    """A tool result as the model saw it, as a dict: the JSON text parsed, or the multimodal envelope's text
    summary parsed; None when it is neither (a hook gets ``result`` exactly as Hermes delivered it)."""
    if isinstance(result, dict) and result.get("_multimodal"):
        result = result.get("text_summary")
    if isinstance(result, str):
        try:
            result = json.loads(result)
        except ValueError:
            return None
    return result if isinstance(result, dict) else None


def library_game_for(candidates) -> tuple[str, Path] | None:
    """For the first of ``candidates`` inside a library game. The deepest root wins, so a project inside another game's
    folder is never taken for that game."""
    index = game.ownership.root_index(registry().load()["games"])
    for candidate in candidates:
        if not isinstance(candidate, str) or not candidate:
            continue
        try:
            real = Path(os.path.realpath(candidate))
        except (OSError, ValueError):
            continue
        found = game.ownership.owner_in(index, real)
        if found is not None:
            return game.game_id(found[2]), found[2]
    return None


def needs_hardware_approval(name, args):
    if name == "chromatic_device_capture":
        action = args.get("action")
        return isinstance(action, str) and action in _CAPTURE_APPROVAL_ACTIONS
    return name in _APPROVAL_TOOLS


def make_pre_tool_call(ctx):
    def pre_tool_call(tool_name=None, args=None, **_kwargs):
        """Send every hardware-changing call through Hermes's own human-approval gate.
        Denial, timeout or nobody to ask all leave the tool unrun. (The vendor download's approval is setup's:
        setup/hooks.py; GitHub publish approval is publish's: publish/gateway/hooks.py.)"""
        if tool_name not in _APPROVAL_TOOLS or not ctx.get_config("hardware_enabled", False):
            return None  # disabled hardware is refused by the broker; nothing to approve
        args = args or {}
        if tool_name == "chromatic_device_capture":
            if not recorder.available():
                return {"action": "block", "message": "Tool unavailable."}
            return capture_approval(args)
        if tool_name == "chromatic_flash":
            message = (
                "Write a ROM to the cartridge in the connected Chromatic. Existing cartridge game data is "
                f"erased, saves may be lost and no backup is made. ROM: {args.get('romPath')} "
                f"({args.get('expectedSizeBytes')} bytes, SHA-256 {args.get('expectedSha256')})."
            )
        elif tool_name == "chromatic_play":
            message = (
                "Stream a host-emulated demo to the connected Chromatic. This loads a streaming image into "
                f"the device; it does not write the cartridge. ROM: {args.get('romPath')}."
            )
        else:
            message = (
                "Chromatic device setup: " + str(args.get("command")) + ". Installing drivers changes "
                "system USB access; cartridge detection reconfigures the device."
            )
        return _hardware_approval(tool_name, message)

    return pre_tool_call


def _hardware_approval(tool_name: str, message: str) -> dict:
    # An engine request ID can be reused. Hermes session and permanent approvals must cover only this call.
    return {
        "action": "approve",
        "message": message,
        "rule_key": f"hermretro:{tool_name}:request:{secrets.token_hex(16)}",
    }


def capture_approval(args):
    """Watching or recording the device writes nothing to it, but still asks every time. A fresh rule key keeps
    Hermes's session and permanent approval choices from covering a later capture."""
    action = args.get("action")
    if not isinstance(action, str) or action not in _CAPTURE_APPROVAL_ACTIONS:
        return None  # a malformed action is the engine's to refuse
    if action == "connect":
        selection = args.get("selection") if isinstance(args.get("selection"), dict) else {}
        feed = "video and audio" if selection.get("audioId") else "video"
        message = f"Watch the connected Chromatic's USB {feed} feed ({selection.get('videoLabel')})."
    else:
        duration = args.get("durationMs")
        if isinstance(duration, bool) or not isinstance(duration, (int, float)):
            duration = 180_000  # the engine's default is 3 minutes
        message = (
            f"Record the connected Chromatic's USB feed (video, and audio when connected) for up to "
            f"{duration / 1000:g} s."
        )
    return _hardware_approval("chromatic_device_capture", message)
