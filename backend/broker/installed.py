"""Conversations of games installed from a link.

A game without its source has no project to open: its worker's workspace is the game's folder
(``GB_STUDIO_WORKSPACE_ROOT``, the engine's authorization for a standalone ROM), and only read-only tools, the
hardware tools and ``ROM_ONLY_TOOLS`` run there: any other tool, a new one included, is refused. An installed game
never gets a browser copy of its project: GB Studio's custom HTML header setting puts the project's own script in
that copy.

``test_build`` builds once in a worker of its own while the game is held and its folder locked, and is recorded as an
ordinary build (``lastBuild``) too, so presenting it holds it to its checks like a build in its chat.
"""

from __future__ import annotations

import os
from pathlib import Path

from .. import game, install
from ..system import engines
from .engine import take_build_meta
from .lane import DEFAULT_CALL_TIMEOUT, Denied, Lane

# What a conversation of a game without its source may run, besides read-only tools and the hardware tools.
ROM_ONLY_TOOLS = frozenset(
    {"emulator_run", "emulator_step", "emulator_replay", "emulator_checkpoint", "emulator_close", "web_preview_close"}
)
# Tools that take the ROM such a conversation works on.
ROM_PATH_TOOLS = frozenset({"rom_inspect", "emulator_run", "emulator_replay", "flash", "play"})
# The engine's browser copy of a project.
BROWSER_COPY = frozenset({"web_build", "web_preview"})
# A test build's hold outlasts its longest engine call.
BUILD_HOLD_SECONDS = DEFAULT_CALL_TIMEOUT + 300
NOT_ALLOWED = (
    "This game was installed with its source from someone else, and building it runs its author's code on this "
    "computer. Use chromatic_game_contribute with action preview and kind build in Build chat for the user to review. "
    "Do not build without approval. Nothing was changed."
)


class InstalledGameGuard:
    """Guards conversations targeting installed games and runs isolated ``test_build`` checks."""

    def __init__(self, broker):
        self.broker = broker

    def rom_only_root(self, lane: Lane) -> str | None:
        """None unless this conversation's own game is one without its source."""
        kind, bound = self.broker.games.binding_for(lane.owner[0], [lane.owner[1], *lane.sessions_seen])
        root = bound.get("projectRoot") if kind == "game" else None
        if not isinstance(root, str) or not os.path.isdir(root) or game.play.rom_only_record(Path(root)) is None:
            return None
        return os.path.realpath(root)

    def rom_only_allows(self, tool: str) -> bool:
        return tool in self.broker.read_only or tool in ROM_ONLY_TOOLS or self.broker.classify(tool) == "hardware"

    def guard_installed(self, lane: Lane, tool: str, kind: str, arguments: dict) -> None:
        """Before the engine is reached, and again once its game is selected for it."""
        rom_only = lane.rom_workspace
        selected = Path(lane.selected_root) if lane.selected_root else None
        installed = rom_only or (selected is not None and game.play.is_installed(selected))
        if installed and tool in BROWSER_COPY:
            raise Denied(
                "INSTALLED_PLAYS_ROM",
                "An installed game plays its ROM in hermretro's own player, never a browser copy of its project (its "
                "project's settings can carry its author's script). Tell the user to press Play on the hermretro Games "
                "page. Nothing was changed.",
            )
        if tool in ("rom_build", "c_check") and selected is not None and not install.install_build.allowed(selected):
            raise Denied("BUILD_NOT_ALLOWED", NOT_ALLOWED)
        if not rom_only:
            return
        if not self.rom_only_allows(tool):
            raise Denied(
                "INSTALLED_WITHOUT_SOURCE",
                "This game has no source here: it can be played, inspected and installed on a Chromatic, not edited "
                "or built. Nothing was changed.",
            )
        if tool in ROM_PATH_TOOLS:
            self._guard_checked_rom(rom_only, tool, arguments)

    def _guard_checked_rom(self, root: str, tool: str, arguments: dict) -> None:
        checked = game.play.rom_only_record(Path(root)) or {}
        own = str(Path(root) / checked.get("path", ""))
        value = arguments.get("romPath")
        if isinstance(value, str) and value.strip() and str(game.ownership.engine_path(value.strip(), root)) != own:
            raise Denied(
                "ROM_OUTSIDE_GAME",
                f"romPath {value} is not this game's ROM. Use {own}. Nothing was changed.",
            )
        found = game.play.verified(Path(root))
        if found is None:
            raise Denied(
                "ROM_CHANGED",
                f"This game's ROM ({own}) is no longer the one it was installed with (SHA-256 {checked.get('sha256')}), "
                "so it is not played or installed. Tell the user to update the game. Nothing was changed.",
            )
        expected = arguments.get("expectedSha256")
        if tool == "flash" and expected != found["sha256"]:
            raise Denied(
                "ROM_CHANGED",
                f"expectedSha256 must be this game's checked ROM's, {found['sha256']}. Nothing was changed.",
            )

    def test_build(self, request: dict) -> dict:
        broker = self.broker
        root = request.get("root")
        if not isinstance(root, str) or not os.path.isabs(root):
            raise Denied("INVALID_ARGUMENTS", "test_build takes the game's absolute folder.")
        root = os.path.realpath(root)
        if broker.games.game_for_root(root) is None:
            raise Denied("NOT_INSTALLED_WITH_SOURCE", "Choose a game in the library.")
        installed = game.release.installed(Path(root))
        if (installed is None and request.get("approval") is None) or (
            installed and installed["mode"] != "game+source"
        ):
            raise Denied(
                "NOT_INSTALLED_WITH_SOURCE",
                "Choose a downloaded game or review the remix first.",
            )
        broker.holds.take_hold(root, seconds=BUILD_HOLD_SECONDS, close_idle=request.get("approval") is not None)
        try:
            with game.game_card.folder_lock(Path(root)):
                folder = Path(root)
                project = game.game_project_file(folder)
                record = game.release.installed(folder) or game.release.imported(folder)
                entry = broker.games.game_for_root(root)
                if entry is None or not record or project is None or record["mode"] != "game+source":
                    raise Denied(
                        "NOT_INSTALLED_WITH_SOURCE",
                        "test_build builds a library game installed with its source.",
                    )
                saved = engines.recorded(entry)
                if "engineRelease" in entry and not saved:
                    raise Denied("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
                release = engines.release_for(entry)
                if request.get("approval") is not None:
                    try:
                        current = install.install_build.review(folder)
                    except ValueError as error:
                        raise Denied("CHANGED", str(error)) from error
                    approval = request["approval"]
                    if isinstance(approval, dict) and "candidate" in approval:
                        if approval.get("project") != current:
                            raise Denied("CHANGED", "Review the installed version again.")
                        candidate = Path(approval["candidate"]).resolve()
                        area = folder.parent / install.install_locks.STATE
                        if (
                            candidate.parent.parent != area
                            or not candidate.parent.name.startswith("publish-")
                            or candidate.name != "candidate"
                            or area.is_symlink()
                        ):
                            raise Denied("INVALID_ARGUMENTS", "Choose a reviewed contribution.")
                        source = game.game_project_file(candidate)
                        digest = game.freshness.source_digest(candidate)
                        if not source or not digest or digest != approval.get("digest"):
                            raise Denied("CHANGED", "Review the contribution again.")
                        return self._build_once(
                            str(candidate), source, commit=record["commit"], release=release, isolated=True
                        )
                    if current != approval:
                        raise Denied(
                            "CHANGED",
                            "The project changed. Review it again before building.",
                        )
                    install.install_build.allow(folder)
                if not install.install_build.allowed(Path(root)):
                    raise Denied("BUILD_NOT_ALLOWED", NOT_ALLOWED)
                commit = record.get("commit")
                return self._build_once(root, project, commit, release=release)
        finally:
            broker.holds.release_hold(root)

    def _build_once(self, root: str, project: Path, commit: str, *, release=None, isolated=False) -> dict:
        broker = self.broker
        sources = game.freshness.source_digest(Path(root))
        rom = Path(root, game.project.canonical_rom(Path(root)))
        engine = broker.lanes.authoring_engine("chromatic-install-test", root, release)
        try:
            selected = engine.call_tool("project_select", {"projectPath": str(project)}, timeout=120)
            result = (
                selected
                if selected.get("isError")
                else engine.call_tool("rom_build", {"outputPath": str(rom)}, timeout=DEFAULT_CALL_TIMEOUT)
            )
        finally:
            engine.close()
        _receipt, build_sources = take_build_meta(result)
        structured = result.get("structuredContent") if isinstance(result.get("structuredContent"), dict) else {}
        failed = bool(result.get("isError")) or structured.get("success") is False
        sha256 = None if failed else game.file_sha256(rom) if rom.is_file() else None
        if sources != game.freshness.source_digest(Path(root)):  # nothing may change its sources while it is held
            sha256, failed = None, True
        if isolated:
            return {
                "ok": True,
                "built": sha256 is not None,
                "sha256": sha256,
                "commit": commit,
                "error": None if sha256 else _error_text(result),
            }
        broker.games.observe(
            "rom_build",
            {"outputPath": str(rom)},
            {"outputPath": str(rom), **({"sha256": sha256} if sha256 else {}), **structured},
            failed,
            lane_root=root,
            conversation_id=None,
            sources_before=sources,
            build_sources=build_sources,
            worker_release=release,
        )
        receipt = install.install_build.record_test_build(Path(root), sha256, commit)
        broker.trace(event="install_test_build", root_name=os.path.basename(root), built=sha256 is not None)
        return {"ok": True, "built": sha256 is not None, **receipt, "error": None if sha256 else _error_text(result)}


def _error_text(result: dict) -> str:
    structured = result.get("structuredContent") if isinstance(result.get("structuredContent"), dict) else {}
    texts = [block.get("text") for block in result.get("content") or [] if isinstance(block, dict)]
    return str(structured.get("error") or next((t for t in texts if isinstance(t, str)), None) or "The build failed.")[
        :240
    ]
