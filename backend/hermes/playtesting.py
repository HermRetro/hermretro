"""Playtest calls share the chat's project, notices, saved images and compaction recovery."""

from __future__ import annotations

import json
from pathlib import Path

from .. import build, game
from ..system import engines
from . import chat_state, host, results, scope
from .tool_args import tool_error, tool_project


def saved(result: dict) -> list[str]:
    """The replay's images, saved where every engine result's images are."""
    return [image["path"] for image in results.save_images(result, host.data_dir() / "frames")]


class Engine:
    """Engine calls as this chat, keeping what the answer must carry from them: the broker's notices and, after a
    compaction, where the chat stands (the first engine result after it carries that note)."""

    def __init__(self, kwargs: dict):
        self.kwargs = kwargs
        self.context: str | None = None
        self.notices: list[str] = []

    def __call__(self, tool: str, arguments: dict) -> dict:
        response, context = host.engine_call(tool, arguments, self.kwargs, {"plan_replay": True})
        self.context = context or self.context
        if response.get("notice") and response["notice"] not in self.notices:
            self.notices.append(response["notice"])
        return response

    def compiled_types(self, root: Path) -> bool:
        """Match the engine's two opt-ins for checking compiled C fields."""
        version = game.project.c_runtime_version(root)
        if version is None:
            return False
        access = scope.current(self.kwargs.get("session_id"), self.kwargs.get("conversation_id"))
        chosen = engines.of(access.engine)
        return chosen.game_checks and chosen.runtime_version == version

    def recovery(self, root: str, action: str, payload: dict) -> dict:
        """Only the selected HermRetro parent may capture or inspect local safety copies."""
        if not payload.get("ok"):
            return {}
        session = self.kwargs.get("session_id")
        if host.is_child(session):
            return {}
        try:
            access = scope.current(session, self.kwargs.get("conversation_id"))
        except Exception:
            return {}
        if (
            access.child
            or not engines.of(access.engine).authoring_helpers
            or not access.root
            or str(access.root) != root
        ):
            return {}
        try:
            if action == "status":
                return build.authoring.status(access.root, payload)
            if action == "run" and payload.get("review", {}).get("failed"):
                return build.authoring.repair(access.root, payload)
            # Benchmark games use a destination without a normal Desktop chat binding.
            game_record = host.registry().entry_for(root) or {}
            last = game_record.get("lastBuild")
            if action == "bind":
                return build.authoring.bound(access.root, last)
            return build.authoring.preserve(access.root, payload, last)
        except Exception:
            host.logger.debug("Could not prepare recovery information", exc_info=True)
            return {"recoveryWarning": "Safety copy unavailable."}

    def payload(self, payload: dict) -> dict:
        """``payload`` as the tool answers it: the note first, as an engine result has it, and the notices."""
        leading = {results.CONTEXT_KEY: self.context} if self.context else {}
        notices = {"notice": " ".join(self.notices)} if self.notices else {}
        rom = payload.get("rom")
        sha = rom.get("sha256") if isinstance(rom, dict) else rom
        if sha and (
            review := chat_state.quality(self.kwargs.get("session_id"), self.kwargs.get("conversation_id"), sha)
        ):
            payload = {**payload, "sessionDiagnostics": review}
        extra = {}
        if payload.get("checks") and payload.get("ranAt"):
            extra = self.recovery(payload.get("project"), "run", payload)
        return {**leading, **payload, **extra, **notices}

    def status(self, summary: dict) -> str:
        points = chat_state.binding_points(
            self.kwargs.get("session_id"), self.kwargs.get("conversation_id"), summary.get("rom")
        )
        if points:
            summary = {
                **summary,
                "recordedSteps": points,
                "bindingHint": "Pairs are [frame,toActionIndex]. Bind only observed checks. F1 needs a whole run.",
            }
        return self.answer({"ok": True, **summary})

    def answer(self, payload: dict) -> str:
        return json.dumps(self.payload(payload), separators=(",", ":"))


def with_replay(response: dict, kwargs: dict, extra: dict | None) -> dict | None:
    """A refusal or interruption after compilation must preserve the successful build result."""
    result = response.get("result") or {}
    data = result.get("structuredContent") or {}
    if not response.get("ok") or result.get("isError") or data.get("success") is not True:
        return extra
    try:
        root, refused = tool_project("chromatic_playtest", {}, kwargs)
        sha = game.project.built_rom_sha256(data)
        if refused:
            report = json.loads(refused)
        elif host.is_child(str(kwargs.get("session_id") or "")):
            report = json.loads(tool_error("Only the main conversation can run the test plan.", "PARENT_ONLY"))
        elif not root or not sha or (data.get("projectRoot") and Path(root) != Path(data["projectRoot"])):
            report = json.loads(
                tool_error(
                    "Cannot verify the selected game's build.",
                    "NOT_RUN",
                    "Check the selected project and ROM before running chromatic_playtest.",
                )
            )
        else:
            engine = Engine(kwargs)
            report = engine.payload(build.replay_build(Path(root), engine, saved, sha))
    except Exception:
        host.logger.exception("hermretro: playtest after build interrupted")
        report = json.loads(
            tool_error(
                "Replay interrupted.",
                "ADAPTER_ERROR",
                "Inspect the current emulator and recording before continuing. Do not repeat uncertain inputs.",
            )
        )
    return {"playtest": report} if report.get("ok") else {**(extra or {}), "playtest": report}
