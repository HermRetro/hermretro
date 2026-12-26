"""Resolve the authoring workflow from trusted chat bindings, never from tool input."""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path

from .. import runs
from ..build import modes, plan_stages
from ..game import descriptors
from ..system import engines, paths
from . import bindings, workspace


@dataclass(frozen=True)
class Access:
    engine: str | None = None
    root: Path | None = None
    components: bool = True
    turn_limit: int | None = None
    mode: str | None = None
    stages: dict | None = field(default=None, compare=False)
    child: bool = False

    @property
    def native_chat(self):
        return self.mode == modes.BUILD and engines.of(self.engine).native_chat

    def visible(self, name):
        if not engines.visible(self.engine, name):
            return False
        if self.native_chat and name in ("chromatic_playtest", "chromatic_build_report"):
            return False
        if name.startswith("chromatic_plan_"):
            return self.mode == modes.GUIDED and not self.child and bool(self.stages and not self.stages["closed"])
        if name.startswith("chromatic_component_"):
            return (
                self.components
                and not self.child
                and (name != "chromatic_component_save" or self.mode != modes.UNATTENDED)
            )
        return not (
            self.child
            and name
            in (
                "write_file",
                "patch",
                "chromatic_project_script",
                "chromatic_present_game",
                "chromatic_build_report",
            )
        )

    def guide(self, name):
        if self.native_chat and name in ("hermretro:game-design", "hermretro:game-delivery"):
            return False
        return engines.guide(self.engine, name) and (
            name != "hermretro:game-planning" or self.mode in (modes.GUIDED, modes.UNATTENDED)
        )

    def refusal(self, name: str) -> str | None:
        return plan_stages.refusal(self.stages, name)

    @property
    def studio_engine(self) -> Path | None:
        """Where a Guided GB Studio game's agent reads how the engine under its game works."""
        if self.mode != modes.GUIDED or engines.of(self.engine).format != "gbstudio":
            return None
        source = paths.studio_engine()
        return source if source.is_dir() else None

    def readable(self, path: str, *, search=False) -> bool:
        if not self.root:
            return False
        if (workspace.searchable if search else workspace.allowed)(self.root, self.engine, path):
            return True
        return bool(self.studio_engine) and workspace.studio_source(path, search=search)

    def writable(self, path: str, *, entry=False) -> bool:
        if not self.root or not workspace.allowed(self.root, self.engine, path, write=True, entry=entry):
            return False
        return (
            not plan_stages.playing(self.stages) or Path(path).relative_to(self.root).parts[0] in plan_stages.DRAWINGS
        )


def compatible(root: Path, engine: str) -> bool:
    if not root.is_absolute() or root.resolve() != root or engine not in engines.PROFILES:
        return False
    names = descriptors.project_entries(root)[0]
    if len(names) != 1:
        return False
    descriptor = root / names[0]
    kind = "gbdk" if descriptor.name.lower() == descriptors.C_PROJECT_FILE else "gbstudio"
    return (
        engines.of(engine).format == kind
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
        if not engine:
            return Access()
        if not root.is_dir():
            return Access(engine, None, components, turns, modes.UNATTENDED)
        engine = runs.kinds.game_engine(engine, registry.entry_for(destination))
        if not engine or not compatible(root, engine):
            return Access()
        return Access(engine, root, components, turns, modes.UNATTENDED)
    data = registry.load()
    kind, bound = registry.binding_for(profile, ids, snapshot=data)
    if kind in ("pending", "game"):
        mode = modes.recorded(bound, profile)
        if not mode:
            return Access()
        stages = plan_stages.own(bound, profile)
        engine = engines.recorded(bound)
        if kind == "pending":
            return Access(engine, mode=mode, stages=stages)
        root = Path(bound["projectRoot"])
        if engine and compatible(root, engine):
            return Access(engine, root, mode=mode, stages=stages)
        return Access()
    engine = bindings.kept_in(data, profile, set(ids))
    return Access(engine, mode=modes.BUILD if engine else None)
