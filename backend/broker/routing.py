"""Resolve private workers from trusted conversation bindings, including cold page opens."""

from __future__ import annotations

from ..system import engine_api, engines, modretro, node_discovery, official_engines
from . import original
from .lane import Denied, Lane


def setup_worker(broker, client):
    """Only the two reviewed adapters may provision the shared Game Boy toolchain."""
    if official_engines.upstream_tools():
        if not node_discovery.node_usable(broker.node):
            raise Denied("NODE_MISSING", node_discovery.node_requirement())
        return original.start(broker.node, None, client)
    return broker.lanes.new_engine(client)


def resolve(broker, lane: Lane, access, tool: str, arguments: dict) -> engine_api.Manifest | None:
    if access and access.engine:
        saved = access.engine
        release = access.release or engines.of(saved).release
    elif broker.games is not None:
        # A page can be the first caller after restart. Never take an engine ID from the request.
        bound = broker.games.worker_binding(lane.owner[0], [lane.owner[1], *lane.sessions_seen])
        if bound is None:
            return lane.release
        saved = engines.recorded(bound)
        release = engines.release_for(bound) if saved else None
        # Direct broker clients may own a project outside studio authoring. Never
        # reinterpret a studio binding or an unavailable release as a default.
        if not saved and (access or "engineRelease" in bound or "engine" in bound):
            raise Denied("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
        if access and engines.of(saved).release:
            raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    else:
        return lane.release
    if release and release.adapter == engine_api.PORTABLE:
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    if (
        release
        and release.adapter == engine_api.CHROMATIC
        and tool not in modretro.tools()
        and tool != modretro.ORIGINAL_ONLY
    ):
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    # An upstream standalone file is a workspace, never a GB Studio project.
    lane.source_workspace = None
    if release and release.adapter == engine_api.CHROMATIC:
        if engines.of(saved).format != release.project:
            root = access.root if access else bound.get("projectRoot")
            if not root:
                raise Denied("PROJECT_PATH", engines.REFUSAL)
            lane.source_workspace = str(root)
        if not access and "sourcePath" in arguments:
            from .. import library
            from pathlib import Path

            if not bound.get("projectRoot") or not library.workspace.project_paths(
                Path(bound["projectRoot"]), saved, tool, arguments
            ):
                raise Denied("PROJECT_PATH", engines.REFUSAL)
    # Page calls have no agent policy. They still cannot invoke an alternate workflow.
    if release and access is None and not engines.permits(saved, tool, arguments):
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    return release


def start(manager, client, workspace, release: engine_api.Manifest | None):
    """Run the verified release for this conversation or the host setup worker."""
    if release is not None:
        if engine_api.resolve(release.pin()) != release:
            raise Denied("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
        if release.adapter == engine_api.PORTABLE:
            raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
        if release.adapter == engine_api.CHROMATIC:
            if release != engine_api.ORIGINAL:
                raise Denied("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
            return original.start(manager.broker.node, workspace, client)
    if release and release != engine_api.HERMRETRO:
        worker = manager.new_engine(client, workspace, retained=release)
    else:
        worker = manager.new_engine(client, workspace)
    try:
        live, _ = worker.list_tools()
        expected = release.contract if release else manager.broker.pinned_hash
        if engine_api.contract_digest(live) != expected:
            raise Denied("ENGINE_PIN_MISMATCH", "Live engine contracts differ from the pinned baseline.")
        if release and release == engine_api.HERMRETRO and hasattr(worker, "engine_root"):
            engine_api.retain(worker.engine_root)
    except Exception:
        worker.close()
        raise
    return worker
