"""Broker engine-call observation: record project selection/creation, ROM builds, and web exports."""

from __future__ import annotations

import json
import os
import time
from pathlib import Path

from .. import runs
from ..system import engine_api, engines
from ..system.safe_io import same_folder
from . import bindings, build_record, guided, verification
from ..game import direct_play, freshness, game_card, layout, licence, platforms, project
from .shelf import ERROR_CHARS

SELECTORS = engines.PROJECT_SELECTORS


def scaffold(root: Path) -> None:
    """Every new game gets its card and standard layout before it is presented."""
    try:
        game_card.scaffold(root, project.project_title(root), license=licence.DEFAULT)
        layout.ensure(root)
    except OSError:
        pass


def observe_call(
    registry,
    tool: str,
    arguments: dict,
    structured: dict,
    failed: bool,
    *,
    lane_root: str | None,
    conversation_id: str | None,
    sessions_seen=(),
    profile: str | None = None,
    sources_before: str | None = None,
    direct_receipt: dict | None = None,
    build_sources: str | None = None,
    worker_release: engine_api.Manifest | None = None,
) -> dict | None:
    """Record what one finished engine call means for the library. Called by the broker; ``sources_before`` is
    a build's ``source_digest`` of the project taken before it started, ``build_sources`` the digest a C build
    reported of exactly the files it compiled."""
    arguments = arguments if isinstance(arguments, dict) else {}
    structured = structured if isinstance(structured, dict) else {}
    chat = None
    if conversation_id:
        chat = {
            "conversationId": conversation_id,
            "sessionId": (list(sessions_seen) or [conversation_id])[-1],
            "profile": profile,
        }
    if tool == "project_inspect":
        settings = structured.get("settings")
        if (
            not failed
            and lane_root
            and arguments.get("summary") is True
            and structured.get("format") == "c"
            and isinstance(settings, dict)
            and settings.get("runtimeVersion") == 3
            and same_folder(lane_root, structured.get("projectRoot"))
        ):
            entry = registry.entry_for(lane_root) or {}
            if last := verification.current(Path(lane_root), entry.get("lastBuild")):
                structured["lastVerification"] = last
        return None
    if tool in SELECTORS:
        root = structured.get("projectRoot")
        if failed or not isinstance(root, str):
            return None
        # A project created without selecting it still belongs to the library, but the chat only
        # owns the one it actually works on.
        owns = tool == "project_select" or arguments.get("select") is True
        # A chat that belongs to no game becomes the conversation of the game it makes or brings into the
        # library, in the same step that registers it (the broker's guard_selection lets such a chat open only
        # projects the library did not have; one that lost the race to another chat is refused by the broker).
        created = bindings.creation_kind(tool, arguments)
        requested = arguments.get("destinationPath")
        if (
            created
            and isinstance(requested, str)
            and os.path.isabs(requested.strip())
            and not same_folder(requested.strip(), root)
        ):
            return None
        claim = (profile, conversation_id, tuple(sessions_seen), created) if conversation_id else None
        # Runs have their own registries and no chat binding. Record the choice there, never in the game files.
        engine = None
        if created and (run := runs.session_of([conversation_id, *sessions_seen])):
            if not run.holds(root):
                return None
            engine = runs.made_in([conversation_id, *sessions_seen], creating=created)
            if engines.of(engine).format != created:
                return None
        entry = registry.upsert(root, chat=chat if owns else None, claim=claim, engine=engine)
        if entry is not None and tool != "project_select":
            scaffold(Path(root))
            if worker_release and not engine and "engineRelease" in entry:
                game_card.set_fields(Path(root), {"engineRelease": entry["engineRelease"]})
            if owns:
                guided.start(registry, entry)
        return entry
    if not failed and lane_root and conversation_id:
        ids = [conversation_id, *sessions_seen]
        if tool == "emulator_step":
            return guided.observe_input(registry, profile, ids, lane_root, structured, chat)
        if tool not in ("rom_build", "web_preview"):
            guided.record(registry, profile, ids, lane_root, tool)
            return None
    if tool == "rom_build":
        root = lane_root or structured.get("projectRoot")
        if not isinstance(root, str):
            return None
        if not project.game_build(Path(root), arguments):
            return None
        rom = structured.get("outputPath") or structured.get("romPath")
        sha = project.built_rom_sha256(structured)
        build = {
            "t": time.time(),
            "ok": not failed,
            "rom": rom if isinstance(rom, str) else None,
            "sha256": sha,
            "error": None,
        }
        if worker_release:
            build["engineRelease"] = worker_release.pin()
        if failed:
            message = structured.get("error") or structured.get("message") or "The build failed."
            build["error"] = (message if isinstance(message, str) else json.dumps(message))[:ERROR_CHARS]
        elif build_sources is not None:
            build["sources"] = build_sources  # what the compiler read, whatever changed since
        elif sources_before is not None and freshness.source_digest(Path(root)) == sources_before:
            # What the ROM was built from (pipeline.rom_state). Left out when a file changed while it ran: the
            # gate never pairs this ROM with sources the compiler may not have read.
            build["sources"] = sources_before
        if not failed and sha and build_sources and (checks := verification.summary(structured, sha)):
            build["verification"] = checks
        direct = direct_play.accept(Path(root), build, direct_receipt)
        if direct is not None:
            build["directPlayer"] = direct
        if not failed and isinstance(rom, str) and sha:
            try:  # game.json's romSha256 and builtWith, for the file this build made
                build["cartridge"] = platforms.cartridge_report(Path(root), sha)
                if worker_release:
                    build["artifacts"] = platforms.artifacts(
                        Path(root), worker_release, build, structured.get("pocket")
                    )
                build_record.record_build(Path(root), rom, sha, project.build_cli(structured), worker_release)
            except OSError:
                pass
        return registry.upsert(root, chat=chat, build=build)
    if tool == "web_preview" and not failed and lane_root and arguments.get("action") in (None, "open"):
        # The engine reuses an export whose sources did not change without rewriting its files, so
        # a successful open is what proves the web copy matches the latest build, not file times. Only the
        # game's own build/web counts: an export to another folder says nothing about it.
        output = arguments.get("outputPath")
        if output and os.path.realpath(Path(lane_root, output)) != os.path.realpath(project.web_dir(Path(lane_root))):
            return None
        identity = structured.get("exportIdentity")
        rom = identity.get("rom") if isinstance(identity, dict) else None
        sha256 = rom.get("sha256") if isinstance(rom, dict) and structured.get("compilerOwnRom") is True else None
        return registry.upsert(
            lane_root,
            chat=chat,
            web_export=time.time(),
            sources=freshness.source_digest(Path(lane_root)),
            web_rom_sha256=sha256 if isinstance(sha256, str) else None,
        )
    return None
