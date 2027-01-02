"""Where a studio chat stands, told to it again after a context compaction: Hermes's compaction summary keeps what the
agent did but not reliably where it stands, and it drops the skill pages the agent was following.

The note rides in hermretro's own engine result, so it is there whatever the hook order, with images too. It waits for
the next engine result because Hermes has no hook that adds context mid-turn, and ``pre_llm_call`` runs once per user
turn while a studio chat compacts inside its tool loop. A delegated subagent reports its parent's ``conversation_id``,
so it is keyed by its own session id instead. The state is this process's memory: the hooks and the tool handlers run
in the process that loaded the plugin.
"""

from __future__ import annotations

import json
import logging
import threading
from collections import OrderedDict
from collections.abc import Callable

from ..system import engine_api, engines
from . import authoring, game_quality, recorded_steps

logger = logging.getLogger(__name__)

# A compaction that only shortened old tool results leaves the chat's own summary of where it stands intact.
PRUNE_ONLY = "prune_tool_results"
# Engine tools whose result is the whole live session (worker ``state``): its ROM, frame and recording, if any.
SESSION_RESULTS = frozenset({"emulator_run", "emulator_status"})
MAX_CHATS = 64
SHA_SHOWN = 12

_lock = threading.Lock()
_chats: OrderedDict[str, dict] = OrderedDict()  # chat key -> state
_keys: dict[str, str] = {}  # session id -> chat key


def _key(session_id: str | None, conversation_id: str | None = None) -> str | None:
    """Caller holds the lock."""
    if session_id and session_id in _keys:
        return _keys[session_id]
    key = conversation_id or session_id
    if not key:
        return None
    if session_id:
        _keys[session_id] = key
    return key


def _state(key: str) -> dict:
    """Caller holds the lock."""
    state = _chats.pop(key, None) or {}
    _chats[key] = state
    while len(_chats) > MAX_CHATS:
        _forget(next(iter(_chats)))
    return state


def _forget(key: str) -> None:
    """Caller holds the lock."""
    _chats.pop(key, None)
    for session in [session for session, chat in _keys.items() if chat == key]:
        del _keys[session]


def child_started(child_session_id=None, **_kwargs):
    if child_session_id:
        with _lock:
            _keys[str(child_session_id)] = str(child_session_id)


def child_stopped(child_session_id=None, **_kwargs):
    if child_session_id:
        with _lock:
            _forget(_keys.get(str(child_session_id), str(child_session_id)))


def compacted(session_id=None, old_session_id=None, kind=None, **_kwargs):
    """Never raises."""
    try:
        if kind == PRUNE_ONLY or not session_id:
            return
        with _lock:
            key = _keys.get(old_session_id or "") or _key(session_id)
            _keys[session_id] = key
            _state(key)["due"] = True
    except Exception:
        logger.debug("hermretro chat_state.compacted failed", exc_info=True)


def engine_result(
    tool: str,
    args: dict,
    response: dict,
    *,
    session_id: str,
    conversation_id: str,
    project: Callable[[], str | None],
) -> str | None:
    """After a compaction, the note this result carries, built after this result was taken in. The note stays due until
    a result that reached the engine carries it. Never raises."""
    try:
        result = response.get("result") if response.get("ok") else None
        if (
            tool in ("emulator_step", "emulator_replay")
            and isinstance(result, dict)
            and (picture := (result.get("_meta") or {}).pop("spriteFrame", None))
        ):
            response["spriteFrame"] = picture
        with _lock:
            key = _key(session_id, conversation_id)
            if key is None:
                return None
            state = _state(key)
            structured = result.get("structuredContent") if isinstance(result, dict) else None
            if isinstance(structured, dict) and not result.get("isError") and not _copy_search(tool, structured):
                options = args if isinstance(args, dict) else {}
                _take(state, tool, options, structured)
                state["engine"] = response.get("engine")
                state["engineRelease"] = response.get("engineRelease")
                state["nativeChat"] = bool(response.get("nativeChat"))
                if authoring.of(state["engine"]).quality_tips and (
                    tip := game_quality.observe(state, tool, options, structured, response=response)
                ):
                    response["notice"] = " ".join(filter(None, (response.get("notice"), tip)))
                if response.pop("showSpriteFrame", False):
                    response["spriteDelivery"] = (key, state["quality"].sha)
            if not state.get("due") or not isinstance(result, dict):
                return None
            state["due"] = False
        return current_note(session_id, conversation_id, project)
    except Exception:
        logger.debug("hermretro chat_state.engine_result failed", exc_info=True)
        return None


def picture_delivered(key, sha):
    """Plan replays never encode an image reply. Keep the diagnostic available for direct inspection."""
    with _lock:
        review = _chats.get(key, {}).get("quality")
        if review and review.sha == sha:
            review.evidence.warned.add("picture")


def quality(session_id, conversation_id, sha):
    """Summarize only diagnostics from this chat and the requested build."""
    with _lock:
        key = _keys.get(session_id) or conversation_id or session_id
        review = _chats.get(key, {}).get("quality")
        return review.summary() if review and review.sha == sha else None


def binding_points(session_id, conversation_id, sha):
    """Only the current cartridge's recent steps, scoped like the other chat diagnostics."""
    with _lock:
        key = _keys.get(session_id) or conversation_id or session_id
        state = _chats.get(key, {})
        if sha and (state.get("build") or {}).get("sha256") == sha:
            return list(state.get("recordedSteps", ()))
        return []


def current_note(session_id: str, conversation_id: str, project: Callable[[], str | None]) -> str | None:
    """Read the latest session again after a compound tool has finished all its engine calls."""
    try:
        with _lock:
            key = _key(session_id, conversation_id)
            if key is None:
                return None
            known = dict(_state(key))
        try:
            current = project()
        except Exception:
            current = None
        return note_for(known, current)
    except Exception:
        logger.debug("hermretro chat_state.current_note failed", exc_info=True)
        return None


def _copy_search(tool, data):
    """An unsuccessful find runs on copies only. It cannot change a live frame, wait or recording."""
    return tool == "emulator_step" and data.get("advancedFrames") == 0 and "exploration" in data


def _take(state: dict, tool: str, args: dict, structured: dict) -> None:
    """Only a result that describes the live session changes what the note says about it."""
    if isinstance(structured.get("projectRoot"), str):
        if state.get("project") != structured["projectRoot"]:
            # Only the pending compaction note belongs to the chat independent of the project.
            due = state.get("due", False)
            state.clear()
            state["due"] = due
        state["project"] = structured["projectRoot"]
        _authoring(state, tool, args, structured)
    if tool == "rom_build":
        rom = structured.get("rom")
        if structured.get("success") is True and isinstance(rom, dict):
            if (state.get("build") or {}).get("sha256") != rom.get("sha256"):
                state.pop("recordedSteps", None)
            state["build"] = {"path": rom.get("path") or structured.get("outputPath"), "sha256": rom.get("sha256")}
    elif tool in SESSION_RESULTS or (tool == "emulator_checkpoint" and args.get("action") == "restore"):
        # A fresh boot without a recording, or a session that has none, clears the one known before.
        previous = state.get("emulator") or {}
        _session(state, structured.get("romPath"), structured)
        if structured.get("testOnly") or (
            tool == "emulator_status"
            and previous.get("testOnly")
            and previous.get("sha256") == structured.get("romSha256")
        ):
            state["emulator"]["testOnly"] = True
            state["emulator"].pop("rom", None)
        if (
            tool == "emulator_status"
            and previous.get("blocked")
            and previous.get("sha256")
            and previous["sha256"] == structured.get("romSha256")
            and previous.get("frame") == _frame(structured)
        ):
            state["emulator"]["blocked"] = previous["blocked"]
        recorded_steps.set_live(state, recorded_steps.snapshot(structured.get("recording")))
    elif tool == "emulator_replay":
        # A replay boots the ROM it was given; its result names that ROM's hash but not its path. Its recording is
        # live unless finishRecording stopped it in the same call (then the result gives its status).
        _session(state, args.get("romPath"), structured)
        recording = structured.get("recording")
        recorded_steps.set_live(
            state,
            recorded_steps.snapshot(
                recording, None if isinstance(recording, dict) and recording.get("status") else "recording"
            ),
        )
    elif tool in ("emulator_step", "emulator_observe"):
        if _frame(structured) is not None:
            emulator = state.setdefault("emulator", {})
            if emulator.get("frame") != _frame(structured):
                emulator.pop("blocked", None)
            emulator["frame"] = _frame(structured)
        route = structured.get("route") or {}
        span = structured.get("recordingSpan")
        if tool == "emulator_step" and structured.get("advancedFrames") != 0:
            emulator = state.setdefault("emulator", {})
            emulator.pop("blocked", None)
            if structured.get("unmet") or route.get("status") == "stopped":
                debug = structured.get("debug") or {}
                ui = (debug.get("live") or {}).get("ui") or {}
                last = (route.get("steps") or [{}])[-1]
                condition = structured.get("unmet") or last.get("unmet")
                problem = last.get("problem")
                emulator["blocked"] = {
                    **({"unmet": json.dumps(condition, separators=(",", ":"))[:256]} if condition else {}),
                    **({"problem": str(problem)[:256]} if problem else {}),
                    "scene": str((debug.get("scene") or {}).get("name") or "unknown")[:60],
                    "waitingForInput": ui.get("waitingForInput"),
                    "buttons": ui.get("buttons"),
                }
        if tool != "emulator_observe" and isinstance(span, dict):
            recorded_steps.after_step(state, args, structured, span)
        if isinstance(structured.get("session"), dict) and structured["session"].get("status") == "lost":
            _ended(state, "interrupted")
    elif tool == "emulator_recording":
        recording = recorded_steps.snapshot(structured)
        live = state.get("recording") or {}
        if args.get("action") == "stop" and recording is not None:
            state["recording"] = recording
        elif recording is not None and recording["id"] == live.get("id"):
            # status or export of the live attempt; one about an older attempt changes nothing.
            state["recording"] = {**live, **recording}
    elif tool == "emulator_close":
        # Closing finishes the attempt as stopped; its path and branch still resume it with a replay.
        _ended(state, "stopped")


def _authoring(state: dict, tool: str, args: dict, result: dict) -> None:
    """Replace hints as a unit. Never combine resource guards from different revisions."""
    if result.get("dryRun"):
        return
    if result.get("deleted") or tool in ("scene_delete", "variable_delete"):
        state.pop("authoring", None)
        return

    hints = {}
    for kind in ("scene", "actor", "trigger", "variable"):
        key = kind + "Id"
        nested = result.get(kind)
        value = result.get(key) or (nested.get("id") if isinstance(nested, dict) else None)
        if isinstance(value, str) and 0 < len(value) <= 128:
            hints[key] = value
    for key in ("projectRevision", "scriptKey", "sceneRevision", "resourceRevision"):
        value = result.get(key)
        if isinstance(value, str) and len(value) <= 128:
            hints[key] = value
    if "sceneId" not in hints:
        hints.pop("sceneRevision", None)
    if "resourceRevision" in hints:
        path = result.get("resourcePath")
        if isinstance(path, str) and 0 < len(path) <= 160:
            hints["resourcePath"] = path
        else:
            hints.pop("resourceRevision")
    if edits := _batch_ids(result.get("operationResults") or []):
        hints["edited"] = edits
    for key in ("scenes", "variables", "actors", "triggers"):
        items = result.get(key)
        if isinstance(items, list) and items:
            hints[key] = [
                [str(item.get("name", ""))[:32], item["id"]]
                for item in items[:4]
                if isinstance(item, dict) and isinstance(item.get("id"), str) and len(item["id"]) <= 64
            ]
    if args.get("summary") and isinstance(result.get("sources"), list):
        hints["sources"] = result["sources"][:5]
    if hints:
        state["authoring"] = hints


def _batch_ids(operations: list) -> list:
    """Only the last operation on each resource counts. A deletion cancels an earlier creation."""
    seen = set()
    recent = []
    for item in reversed(operations):
        if not isinstance(item, dict):
            continue
        kind, _, action = str(item.get("type", "")).partition(".")
        if kind == "event" or item.get("type") == "scene.transition":
            kind = item.get("resourceType")
        if item.get("type") == "variable.update":
            action = item.get("action")
            if action not in ("delete", "upsert"):
                continue
        identifier = item.get("resourceId")
        if kind not in ("scene", "actor", "trigger", "variable") or not isinstance(identifier, str):
            continue
        key = (kind, identifier)
        if key in seen or len(identifier) > 128:
            continue
        seen.add(key)
        if action == "delete":
            continue
        recent.append(key)
        if len(recent) == 6:
            break
    return recent


def _ended(state: dict, status: str) -> None:
    state.pop("emulator", None)
    live = state.get("recording")
    if live and live.get("status") == "recording":
        live["status"] = status


def _frame(structured: dict) -> int | None:
    frame = structured.get("frame")
    return frame if isinstance(frame, int) and not isinstance(frame, bool) else None


def _session(state: dict, rom, structured: dict) -> None:
    state["emulator"] = {
        name: value
        for name, value in (
            ("rom", rom if isinstance(rom, str) and rom else None),
            ("sha256", structured.get("romSha256")),
            ("frame", _frame(structured)),
        )
        if value is not None
    }


def note_for(state: dict, project: str | None = None) -> str:
    """``project``: the chat's project as hermretro knows it now."""
    parts = []
    choice = engines.of(state.get("engine"))
    if choice.release and choice.release.operations:
        pin = state.get("engineRelease") or choice.release.pin()
        release = engine_api.resolve(pin)
        if not release or release.id != choice.release.id:
            return engines.RECOVERY
        return "Context restored. " + authoring.portable_rules(release)
    if choice.release:
        pin = state.get("engineRelease") or choice.release.pin()
        guide = "hermretro:" + choice.guide if choice.guide else "chromatic_engine_call"
        parts.append(f"Continue in {choice.name} {pin['version']}. Use {guide} and this game's tools only.")
    project = project or state.get("project")
    if project:
        parts.append(f"Project: {project}.")
    if project and project == state.get("project"):
        if state.get("authoring"):
            parts.append(
                "Last observed edit context (refresh before writing): "
                + json.dumps(state["authoring"], separators=(",", ":"))
            )
        parts.append(authoring.of(state.get("engine")).inspect)
    build = state.get("build") or {}
    if build.get("path"):
        parts.append(f"Last build: {build['path']}{_sha(build.get('sha256'))}.")
    emulator = state.get("emulator")
    if emulator is not None:
        where = f"Emulator: frame {emulator['frame']}" if "frame" in emulator else "Emulator: running"
        if emulator.get("rom") or emulator.get("sha256"):
            where += f" of {emulator.get('rom') or 'a ROM'}{_sha(emulator.get('sha256'))}"
            if build.get("sha256") and emulator.get("sha256") and build["sha256"] != emulator["sha256"]:
                where += ", not the last build"
        if emulator.get("testOnly"):
            where += ", temporary scene only. Verify the normal ROM from its intended opening"
        parts.append(where + ".")
        if emulator.get("blocked"):
            parts.append("Last condition missed. Check before further input: " + json.dumps(emulator["blocked"]))
    recording = state.get("recording") or {}
    if recording.get("id"):
        details = [f"session {recording['id']}"] + [
            recording[name] for name in ("branch", "status") if name in recording
        ]
        parts.append(f"Recording: {recording.get('path') or 'path unknown'} ({', '.join(details)}).")
    if not state.get("nativeChat") and state.get("recordedSteps") and project == state.get("project"):
        parts.append(
            "Recent recording positions (frame, toActionIndex). Bind only observed checks: "
            + json.dumps(state["recordedSteps"][-2:], separators=(",", ":"))
        )
    parts.append("Reload only needed skills with skill_view and tool schemas with tool_describe.")
    return "Context restored. " + " ".join(parts)


def _sha(sha256) -> str:
    return f" (sha256 {sha256[:SHA_SHOWN]}…)" if isinstance(sha256, str) and sha256 else ""


def reset() -> None:
    """Forget every chat (tests)."""
    with _lock:
        _chats.clear()
        _keys.clear()
