"""Resolve private workers from trusted conversation bindings, including cold page opens."""

from __future__ import annotations

from ..system import engine_api, engines, modretro
from . import original
from .lane import Denied, Lane


def resolve(broker, lane: Lane, access, tool: str, arguments: dict) -> engine_api.Manifest | None:
    if access and access.engine:
        saved = access.engine
    elif broker.games is not None:
        # A page can be the first caller after restart. Never take an engine ID from the request.
        kind, bound = broker.games.binding_for(lane.owner[0], [lane.owner[1], *lane.sessions_seen])
        if kind not in ("game", "pending"):
            return lane.release
        saved = engines.recorded(bound)
        if "engineRelease" in bound and not saved:
            raise Denied("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
        if access and engines.of(saved).release:
            raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    else:
        return lane.release
    release = engines.of(saved).release
    if release and release.adapter == engine_api.CHROMATIC and tool not in modretro.tools():
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    # Page calls have no agent policy. They still cannot invoke an alternate
    # authoring workflow, including a single-file build on the upstream server.
    if release and access is None and not engines.permits(saved, tool, arguments):
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    return release


def start(manager, client, workspace, release: engine_api.Manifest | None):
    """Legacy profiles use the bundled contract until migration. No fallback on a missing release."""
    if release is not None:
        if engine_api.CATALOG.resolve(release.pin()) != release:
            raise Denied("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
        if release.adapter == engine_api.CHROMATIC:
            return original.start(manager.broker.node, workspace, client)
    worker = manager.new_engine(client, workspace)
    try:
        live, _ = worker.list_tools()
        expected = release.contract if release else manager.broker.pinned_hash
        if engine_api.contract_digest(live) != expected:
            raise Denied("ENGINE_PIN_MISMATCH", "Live engine contracts differ from the pinned baseline.")
    except Exception:
        worker.close()
        raise
    return worker
