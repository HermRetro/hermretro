"""HermRetro Engine API v1. Only the host registers releases or selects an adapter.

A project records a release key. No record, tool argument or worker advertisement
can supply a launcher, grant a capability or change the pinned contract.
"""

from __future__ import annotations

from dataclasses import dataclass, replace
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
from types import MappingProxyType

from . import engine_check, engine_tree, paths, safe_io

API = 1
CHROMATIC = "chromatic-stdio"
HERMRETRO_STDIO = "hermretro-stdio"
PORTABLE = "portable-stdio"
_DIGEST = re.compile(r"[a-f0-9]{64}")
_NAME = re.compile(r"[a-z][a-z0-9.-]{0,63}")
_VERSION = re.compile(r"[0-9][a-zA-Z0-9.+-]{0,95}")


def contract_digest(tools: list) -> str:
    return hashlib.sha256(json.dumps(tools, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


@dataclass(frozen=True)
class PlayerPin:
    id: str
    version: str
    sha256: str

    def __post_init__(self):
        if not (_NAME.fullmatch(self.id) and _VERSION.fullmatch(self.version) and _DIGEST.fullmatch(self.sha256)):
            raise ValueError("Invalid player release")

    def pin(self) -> dict:
        return {"id": self.id, "version": self.version, "sha256": self.sha256}


@dataclass(frozen=True)
class Target:
    platform: str
    artifact: str
    suffix: str
    player: PlayerPin | None = None

    def __post_init__(self):
        if not (
            _NAME.fullmatch(self.platform)
            and _NAME.fullmatch(self.artifact)
            and re.fullmatch(r"\.[a-z0-9]+", self.suffix)
        ):
            raise ValueError("Invalid build target")


@dataclass(frozen=True)
class Operation:
    """An engine's native MCP name and the role the host authorizes it for."""

    role: str
    name: str
    description: str
    fields: tuple[tuple[str, str], ...] = ()

    def __post_init__(self):
        if self.role not in {"create", "open", "inspect", "build", "play", "step", "edit"} or not re.fullmatch(
            r"[a-z][a-z0-9_]{0,63}", self.name
        ):
            raise ValueError("Invalid engine operation")
        if len(dict(self.fields)) != len(self.fields) or any(
            not _NAME.fullmatch(key) or kind not in ("string", "integer", "boolean") for key, kind in self.fields
        ):
            raise ValueError("Invalid operation inputs")

    def schema(self):
        return {
            "name": self.name,
            "description": self.description,
            "inputSchema": {
                "type": "object",
                "properties": {k: {"type": t} for k, t in self.fields},
                "required": [k for k, _ in self.fields],
                "additionalProperties": False,
            },
        }

    def accepts(self, args):
        types = {"string": str, "integer": int, "boolean": bool}
        return (
            isinstance(args, dict)
            and args.keys() == dict(self.fields).keys()
            and all(type(args[k]) is types[t] for k, t in self.fields)
        )


@dataclass(frozen=True)
class Manifest:
    id: str
    version: str
    sha256: str
    contract: str
    adapter: str
    project: str
    targets: tuple[Target, ...]
    capabilities: frozenset[str]
    api: int = API
    descriptor: str = ""
    operations: tuple[Operation, ...] = ()
    display_name: str = ""
    sdk_worker: bool = False

    def __post_init__(self):
        if type(self.api) is not int or self.api != API or self.adapter not in (CHROMATIC, HERMRETRO_STDIO, PORTABLE):
            raise ValueError("Unsupported engine API or adapter")
        if not (_NAME.fullmatch(self.id) and _VERSION.fullmatch(self.version) and _NAME.fullmatch(self.project)):
            raise ValueError("Invalid engine identity")
        if not (_DIGEST.fullmatch(self.sha256) and _DIGEST.fullmatch(self.contract)):
            raise ValueError("Invalid engine or contract digest")
        if not self.targets or len({t.suffix for t in self.targets}) != len(self.targets):
            raise ValueError("Missing or ambiguous build target")
        if not all(_NAME.fullmatch(cap) for cap in self.capabilities):
            raise ValueError("Invalid engine capability")
        if self.adapter == PORTABLE:
            if (
                not _NAME.fullmatch(self.descriptor)
                or not self.descriptor.endswith(".json")
                or self.descriptor in {"game.json", "gbdk.json"}
                or self.project in {"gbstudio", "gbdk", "playback"}
            ):
                raise ValueError("Invalid portable descriptor")
            roles = {op.role for op in self.operations}
            if (
                not {"create", "open", "inspect", "build"} <= roles
                or len({op.name for op in self.operations}) != len(self.operations)
                or sum(op.role == "open" for op in self.operations) != 1
                or any(op.fields for op in self.operations if op.role == "open")
                or contract_digest([op.schema() for op in self.operations]) != self.contract
            ):
                raise ValueError("Invalid portable contract")
        elif self.descriptor or self.operations:
            raise ValueError("Only the portable adapter accepts declared operations")

    def operation(self, arguments: dict):
        if not isinstance(arguments, dict) or arguments.keys() - {"operation", "inputs"}:
            return None
        return next(
            (
                op
                for op in self.operations
                if op.name == arguments.get("operation")
                and op.role != "open"
                and op.accepts(arguments.get("inputs", {}))
            ),
            None,
        )

    def pin(self) -> dict:
        return {
            "api": self.api,
            "id": self.id,
            "version": self.version,
            "sha256": self.sha256,
            "contract": self.contract,
        }

    def artifact(self, relative: str, sha256: str, size: int) -> dict:
        """Describe an already verified output, using a portable project-relative path."""
        path = PurePosixPath(relative)
        target = next((t for t in self.targets if t.suffix == path.suffix), None)
        if (
            not target
            or path.is_absolute()
            or ".." in path.parts
            or "\\" in relative
            or "\0" in relative
            or path.as_posix() != relative
            or not _DIGEST.fullmatch(sha256)
            or type(size) is not int
            or size <= 0
        ):
            raise ValueError("Invalid build artifact")
        return {
            "platform": target.platform,
            "type": target.artifact,
            **({"player": target.player.pin()} if target.player else {}),
            "path": relative,
            "sha256": sha256,
            "sizeBytes": size,
        }


class Registry:
    """A read-only catalog keyed by engine ID *and* release, never by platform or file extension."""

    def __init__(self, *manifests: Manifest):
        releases = {(m.id, m.version): m for m in manifests}
        if len(releases) != len(manifests):
            raise ValueError("Duplicate engine release")
        self.releases = MappingProxyType(releases)
        defaults = {}
        formats = {}
        adapters = {}
        for m in manifests:
            shape = (m.adapter, m.project, m.descriptor)
            if adapters.setdefault(m.id, shape) != shape:
                raise ValueError("An engine ID must keep its adapter and project format")
            if m.adapter == PORTABLE:
                if formats.setdefault(m.descriptor, m.project) != m.project:
                    raise ValueError("Conflicting descriptor")
                defaults.setdefault(m.id, m)
        self.portable = MappingProxyType(defaults)
        self.formats = MappingProxyType(formats)

    def resolve(self, pin) -> Manifest | None:
        if not isinstance(pin, dict) or type(pin.get("api")) is not int:
            return None
        if not isinstance(pin.get("id"), str) or not isinstance(pin.get("version"), str):
            return None
        manifest = self.releases.get((pin["id"], pin["version"]))
        return manifest if manifest and manifest.pin() == pin else None


GAME_BOY = (Target("gb", "rom", ".gb"), Target("gbc", "rom", ".gbc"))
ORIGINAL = Manifest(
    "modretro.chromatic",
    "1.0.35",
    "5f05fb8eba92353238cf47c764961d11933b9146df02250b2053239dd51025b9",
    "9a9f64de463f8227679274daaaad86cac310724226c7b8b86860d4b52bb86a94",
    CHROMATIC,
    "gbstudio",
    GAME_BOY,
    frozenset({"scenes", "preview", "emulator", "standalone-c"}),
)


def _hermretro() -> Manifest | None:
    # A damaged checkout must not prevent the plugin from loading to report it.
    try:
        manifest = json.loads(paths.ENGINE_MANIFEST.read_text())
        digest = manifest["aggregate_sha256"]
        tools = json.loads(paths.PINNED_TOOLS.read_text())["tools"]
        if digest[:12] != paths.ENGINE_IDENTITY:
            return None
        return Manifest(
            "hermretro.engine",
            manifest["version"],
            digest,
            contract_digest(tools),
            HERMRETRO_STDIO,
            "gbdk",
            (*GAME_BOY, Target("analogue-pocket", "rom", ".pocket")),
            frozenset({"game-plugins", "emulator", "studio-metadata", "device", "prepare"}),
        )
    except (OSError, TypeError, KeyError, ValueError):
        return None


HERMRETRO = _hermretro()
CATALOG = Registry(ORIGINAL, HERMRETRO) if HERMRETRO else Registry(ORIGINAL)


def catalog() -> Registry:
    """Look up the current workspace. Brokers and gateways observe the same atomic installation."""
    from . import extensions

    return extensions.installed().engines


def receipt(root: Path) -> Path:
    return root.with_suffix(".release.json")


def runtime(release: Manifest) -> Path:
    return paths.deps_root() / f"engine-runtime-{release.sha256[:12]}"


def retain(root: Path) -> None:
    """Record the host's verified inventory beside a leased copy, never from a project."""
    if HERMRETRO is None or root != runtime(HERMRETRO):
        raise ValueError("Wrong runtime for release")
    target = receipt(root)
    if not target.exists():
        entries = engine_check.loaded_entries()
        if engine_tree.manifest_digest(entries) != HERMRETRO.sha256:
            raise ValueError("Runtime changed before retention")
        safe_io.atomic_write_json(target, {"pin": HERMRETRO.pin(), "entries": entries}, indent=None)


def _inventory(release: Manifest) -> list[dict]:
    root = runtime(release)
    if not root.is_dir() or root.is_symlink():
        raise ValueError("Missing runtime")
    raw, _ = safe_io.read_nofollow(receipt(root), max_bytes=8 << 20)
    data = json.loads(raw)
    if data["pin"] != release.pin() or engine_tree.manifest_digest(data["entries"]) != release.sha256:
        raise ValueError("Wrong release inventory")
    return data["entries"]


def resolve(pin) -> Manifest | None:
    """Recognize older HERMRETRO releases only from host receipts. Never derive a path from an ID or version."""
    registered = catalog().resolve(pin)
    if registered or not HERMRETRO or not isinstance(pin, dict) or pin.get("id") != HERMRETRO.id:
        return registered
    digest = pin.get("sha256")
    if not isinstance(digest, str) or not _DIGEST.fullmatch(digest) or not isinstance(pin.get("contract"), str):
        return None
    try:
        version = pin.get("version")
        if not isinstance(version, str) or not re.fullmatch(r"(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*)){2}", version):
            return None
        old = replace(HERMRETRO, version=version, sha256=digest, contract=pin["contract"])
        if type(pin.get("api")) is not int or pin != old.pin() or old.version == HERMRETRO.version:
            return None
        _inventory(old)
        return old
    except (OSError, KeyError, ValueError, TypeError):
        return None


def verify_retained(release: Manifest) -> None:
    entries = _inventory(release)
    problems = engine_tree.compare_tree(
        runtime(release),
        {e["path"]: e["sha256"] for e in entries if engine_check.runtime_file(e["path"])},
        optional=frozenset(paths.CAPTURE_FFMPEG),
        engine_folder=False,
        executable=engine_tree.executable(entries),
    )
    if problems:
        raise ValueError(engine_tree.describe_problems(problems))
