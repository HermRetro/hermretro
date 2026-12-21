"""Resolve the authoring workflow from trusted chat bindings, never from tool input."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

from .. import runs
from ..game import descriptors
from ..system import engines
from . import bindings


@dataclass(frozen=True)
class Access:
    engine: str | None = None
    root: Path | None = None
    components: bool = True
    turn_limit: int | None = None


def compatible(root: Path, engine: str) -> bool:
    if not root.is_absolute() or root.resolve() != root or engine not in engines.FORMATS:
        return False
    names = descriptors.project_entries(root)[0]
    if len(names) != 1:
        return False
    descriptor = root / names[0]
    kind = "gbdk" if descriptor.name.lower() == descriptors.C_PROJECT_FILE else "gbstudio"
    return (
        engines.FORMATS[engine] == kind
        and not descriptor.is_symlink()
        and descriptor.is_file()
        and descriptor.stat().st_nlink == 1
    )


def resolve(registry, profile: str, ids) -> Access:
    ids = [value for value in ids if value]
    if not ids:
        return Access()
    destination = runs.destination(ids)
    if destination:
        engine, components, turns = runs.workflow(ids)
        root = Path(destination)
        if not engine or (root.is_dir() and not compatible(root, engine)):
            return Access()
        return Access(engine, root if root.is_dir() else None, components, turns)
    data = registry.load()
    kind, bound = registry.binding_for(profile, ids, snapshot=data)
    if kind == "game":
        root = Path(bound["projectRoot"])
        engine = engines.recorded(bound)
        if engine and compatible(root, engine):
            return Access(engine, root)
        return Access()
    if kind == "pending":
        return Access(engines.recorded(bound))
    return Access(bindings.kept_in(data, profile, set(ids)))
