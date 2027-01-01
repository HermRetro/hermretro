"""Resolve the authoring workflow from trusted chat bindings, never from tool input."""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path

from .. import runs
from ..build import modes, plan_stages
from ..game import descriptors
from ..system import engine_api, engines, file_identity, paths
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
    root_stamp: list[int] | None = field(default=None, compare=False, repr=False)
    workspace: Path | None = field(default=None, compare=False)
    pending_id: str | None = None
    unavailable: bool = False
    release: engine_api.Manifest | None = None

    @property
    def source_identity(self) -> list | None:
        """Pin a conversion to this exact project folder through the next broker call."""
        return [str(self.root), *self.root_stamp[:2]] if self.root and self.root_stamp else None

    @property
    def native_chat(self):
        return self.mode == modes.BUILD and engines.of(self.engine).native_chat

    @property
    def guided_inputs(self):
        choice = engines.of(self.engine)
        return self.mode == modes.GUIDED and choice.native_chat and choice.studio_metadata

    def permits(self, tool, args):
        """A single Guided call can carry ordered holds. Keep the published engine contract intact."""
        if tool == "engine_call":
            if self.release and self.release.adapter == engine_api.CHROMATIC:
                return bool(self.root and not self.child and engines.permits(self.engine, tool, args))
            op = self.release.operation(args) if self.release else None
            return bool(op and not self.child and ((op.role == "create") == (self.root is None)))
        if tool == "emulator_step" and "inputs" in args and self.guided_inputs:
            holds = args["inputs"]
            if not isinstance(holds, str) or not 1 <= len(holds) <= 4096 or not holds.strip():
                return False
            if args.keys() - {"inputs", "includeImages", "imageLayout"}:
                return False
            # The same worker parser as the C tools checks every button and duration before advancing.
            args = {key: value for key, value in args.items() if key != "inputs"}
        return engines.permits(self.engine, tool, args)

    @property
    def attachment_prefix(self) -> str | None:
        """The reservation survives session rotation and disappears when this chat gets a project."""
        if not self.pending_id or self.child or not self.workspace or self.root:
            return None
        return f"attached/{self.workspace.parent.name.removeprefix('ModRetro-')}-"

    def attached_rom(self, value) -> bool:
        """Check the chat's part of an opaque handle. Only the broker knows which handles were issued."""
        prefix = self.attachment_prefix
        return bool(
            prefix
            and isinstance(value, str)
            and value.startswith(prefix)
            and re.fullmatch(r"[0-9a-f]{32}\.gbc?", value[len(prefix) :])
        )

    @property
    def starting_guided(self):
        return self.root is None and self.mode == modes.GUIDED and bool(self.stages and self.stages.get("live"))

    def visible(self, name):
        if name == "chromatic_engine_call" and (
            self.child or not self.release or (not self.release.operations and not self.root)
        ):
            return False
        if self.unavailable or not engines.visible(self.engine, name):
            return False
        if name == "chromatic_event_examples":
            return bool(self.guided_inputs and self.root and self.stages and self.stages.get("live"))
        if self.starting_guided:
            if name == "chromatic_component_search":
                return self.components and not self.child
            return name in {
                "chromatic_project_create",
                "chromatic_project_create_blank",
                "chromatic_toolchain_doctor",
                "chromatic_toolchain_prepare",
                "tool_call",
                "tool_search",
                "tool_describe",
                "skill_view",
                "skills_list",
                "clarify",
            }
        if (
            self.stages
            and self.stages.get("live")
            and name in ("chromatic_project_create", "chromatic_project_create_blank")
        ):
            return False
        if self.native_chat and name in ("chromatic_playtest", "chromatic_build_report"):
            return False
        if name.startswith("chromatic_plan_"):
            if self.mode != modes.GUIDED or self.child or not self.stages or self.stages["closed"]:
                return False
            if self.stages.get("live"):
                return not self.stages.get("finish") or name == "chromatic_plan_progress"
            if name == "chromatic_plan_review" and plan_stages.interview_pending(self.stages):
                return False
            # Progress cannot be saved before the brief. Keep the catalog stable across later reviews.
            if name == "chromatic_plan_progress" and self.stages.get("guided"):
                return "brief" in self.stages["approved"]
            return True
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
        if self.unavailable:
            return False
        if self.native_chat and name in ("hermretro:game-design", "hermretro:game-delivery"):
            return False
        return engines.guide(self.engine, name) and (
            name != "hermretro:game-planning" or self.mode in (modes.GUIDED, modes.UNATTENDED)
        )

    def refusal(self, name: str, args=None) -> str | None:
        return engines.RECOVERY if self.unavailable else plan_stages.refusal(self.stages, name, args)

    @property
    def studio_engine(self) -> Path | None:
        """Where a Guided GB Studio game's agent reads how the engine under its game works."""
        if self.mode != modes.GUIDED or engines.of(self.engine).format != "gbstudio":
            return None
        source = paths.studio_engine()
        return source if source.is_dir() else None

    def gbdk_header(self, name: str) -> Path | None:
        if self.root and not self.workspace and engines.of(self.engine).game_plugins:
            return workspace.gbdk_header(name)
        return None

    def readable(self, path: str, *, search=False) -> bool:
        if self.workspace:
            return not search and workspace.draft_file(self.workspace, path)
        if not self.root:
            return False
        if search:
            # A single source file needs the same ownership checks as a read. A
            # directory still needs every descendant checked before native search.
            if engines.of(self.engine).game_plugins and workspace.allowed(self.root, self.engine, path):
                return True
            if workspace.searchable(self.root, self.engine, path, root_stamp=self.root_stamp):
                return True
        elif workspace.allowed(self.root, self.engine, path):
            return True
        # Only an exact file can be searched. Never walk the SDK include directory.
        if isinstance(path, str) and (header := self.gbdk_header(Path(path).name)):
            return path == str(header)
        return bool(self.studio_engine) and workspace.studio_source(path, search=search)

    def writable(self, path: str, *, entry=False) -> bool:
        if self.workspace:
            return not self.child and workspace.draft_file(self.workspace, path, write=True)
        if not self.root or not workspace.allowed(self.root, self.engine, path, write=True, entry=entry):
            return False
        return (
            not plan_stages.draft_only(self.stages)
            or Path(path).relative_to(self.root).parts[0] in plan_stages.DRAWINGS
        )


def compatible(root: Path, engine: str) -> bool:
    if not root.is_absolute() or root.resolve() != root or engines.of(engine) is engines.UNCHOSEN:
        return False
    names = descriptors.project_entries(root)[0]
    if len(names) != 1:
        return False
    descriptor = root / names[0]
    kind = descriptors.project_format(descriptor.name)
    return (
        engines.of(engine).format == kind
        and not descriptor.is_symlink()
        and descriptor.is_file()
        and descriptor.stat().st_nlink == 1
    )


def _bound(engine: str | None, root: Path | None, **workflow) -> Access:
    if not engine:
        return Access()
    if root is None:
        return Access(engine, **workflow)
    # Keep the root's identity from before the descriptor listing until search finishes.
    try:
        stamp = file_identity.stamp(root.lstat())
    except OSError:
        return Access()
    if not compatible(root, engine):
        return Access()
    return Access(engine, root, root_stamp=stamp, **workflow)


def resolve(registry, profile: str, ids) -> Access:
    ids = [value for value in ids if value]
    if not ids:
        return Access()
    destination = runs.destination(ids)
    if destination:
        engine, components, turns = runs.workflow(ids)
        root = Path(destination)
        if engine and root.is_dir():
            engine = runs.kinds.game_engine(engine, registry.entry_for(destination))
        else:
            root = None
        return _bound(engine, root, components=components, turn_limit=turns, mode=modes.UNATTENDED)
    kind, bound, record = registry.store.load_binding(profile, bindings.wanted_ids(ids), kept_ids=ids)
    if kind in ("pending", "game"):
        mode = modes.recorded(bound, profile)
        if not mode:
            return Access()
        stages = plan_stages.own(bound, profile)
        engine = engines.recorded(bound)
        if not engine and "engineRelease" in bound:
            return Access(unavailable=True)
        if kind == "pending":
            return Access(
                engine,
                mode=mode,
                stages=stages,
                workspace=bindings.standalone_workspace(bound),
                release=engines.release_for(bound),
                pending_id=bound["storedId"],
            )
        return _bound(engine, Path(bound["projectRoot"]), mode=mode, stages=stages, release=engines.release_for(bound))
    engine = engines.recorded(record) if record else None
    if record and not engine and "engineRelease" in record:
        return Access(unavailable=True)
    return Access(
        engine,
        mode=modes.BUILD if engine else None,
        workspace=bindings.standalone_workspace(record),
        release=engines.release_for(record or {}),
    )
