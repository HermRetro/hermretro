"""Attach fresh file and test-plan status to project and ROM results in the active chat."""

from __future__ import annotations

import logging
from pathlib import Path

from .. import build, game, library
from ..system import engines
from . import host, scope

logger = logging.getLogger(__name__)


def optional_files(root, engine, conversation_id, session_id):
    """Keep file status out of cached schemas and tied to the active game at delivery."""
    if not root or not engines.of(engine).game_plugins:
        return {}
    try:
        access = scope.current(session_id, conversation_id)
        if access.engine == engine and access.root == Path(root):
            return library.workspace.optional_files(access)
    except Exception:
        # The build or inspection already finished. Keep its result and plan diagnostics.
        logger.debug("Could not check optional game files", exc_info=True)
    return {}


def summary(response: dict, conversation_id: str, session_id: str) -> dict | None:
    try:
        result = (response.get("result") or {}) if response.get("ok") else {}
        root = (result.get("structuredContent") or {}).get("projectRoot")
        if root and not result.get("isError") and root == host.chat_project(conversation_id, session_id):
            checks = build.pipeline.check_summary(Path(root))
            extra = {"testPlan": checks} if checks else {}
            extra.update(optional_files(root, response.get("engine"), conversation_id, session_id))
            return extra or None
    except Exception:
        logger.debug("hermretro: could not summarize the test plan", exc_info=True)
    return None


def after_build(response: dict, args: dict, conversation_id: str, session_id: str) -> dict | None:
    """The test plan's checks whose results this build left on an earlier ROM. Never raises: the build has already
    run."""
    if response.get("nativeChat"):
        return None
    try:
        result = response.get("result") if response.get("ok") else None
        structured = (result or {}).get("structuredContent")
        if not isinstance(structured, dict) or result.get("isError") or structured.get("success") is not True:
            return None
        root = structured.get("projectRoot") or host.chat_project(conversation_id, session_id)
        built = game.project.built_rom_sha256(structured)
        left = build.pipeline.after_build(Path(root), args, built) if isinstance(root, str) and root else None
        extra = {"testPlan": left} if left else {}
        extra.update(optional_files(root, response.get("engine"), conversation_id, session_id))
        return extra or None
    except Exception:
        logger.debug("hermretro: could not read the test plan after a build", exc_info=True)
        return None
