"""HermRetro Engine API v1. Only the host registers releases or selects an adapter.

A project records a release key. No record, tool argument or worker advertisement
can supply a launcher, grant a capability or change the pinned contract.
"""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
import json
from pathlib import PurePosixPath
import re
from types import MappingProxyType

from . import paths

API = 1
CHROMATIC = "chromatic-stdio"
BUNDLED = "hermretro-stdio"
_DIGEST = re.compile(r"[a-f0-9]{64}")
_NAME = re.compile(r"[a-z][a-z0-9.-]{0,63}")
_VERSION = re.compile(r"[0-9][a-zA-Z0-9.+-]{0,95}")


def contract_digest(tools: list) -> str:
    return hashlib.sha256(json.dumps(tools, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


@dataclass(frozen=True)
class Target:
    platform: str
    artifact: str
    suffix: str

    def __post_init__(self):
        if not (
            _NAME.fullmatch(self.platform)
            and _NAME.fullmatch(self.artifact)
            and re.fullmatch(r"\.[a-z0-9]+", self.suffix)
        ):
            raise ValueError("Invalid build target")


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

    def __post_init__(self):
        if type(self.api) is not int or self.api != API or self.adapter not in (CHROMATIC, BUNDLED):
            raise ValueError("Unsupported engine API or adapter")
        if not (_NAME.fullmatch(self.id) and _VERSION.fullmatch(self.version) and _NAME.fullmatch(self.project)):
            raise ValueError("Invalid engine identity")
        if not (_DIGEST.fullmatch(self.sha256) and _DIGEST.fullmatch(self.contract)):
            raise ValueError("Invalid engine or contract digest")
        if not self.targets or len({t.suffix for t in self.targets}) != len(self.targets):
            raise ValueError("Missing or ambiguous build target")
        if not all(_NAME.fullmatch(cap) for cap in self.capabilities):
            raise ValueError("Invalid engine capability")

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
    frozenset({"scenes", "preview", "emulator"}),
)


def _bundled() -> Manifest | None:
    # A damaged checkout must not prevent the plugin from loading to report it.
    try:
        digest = json.loads(paths.ENGINE_MANIFEST.read_text())["aggregate_sha256"]
        tools = json.loads(paths.PINNED_TOOLS.read_text())["tools"]
        if digest[:12] != paths.ENGINE_IDENTITY:
            return None
        return Manifest(
            "hermretro.v3",
            "3+" + paths.ENGINE_IDENTITY,
            digest,
            contract_digest(tools),
            BUNDLED,
            "gbdk",
            (*GAME_BOY, Target("analogue-pocket", "rom", ".pocket")),
            frozenset({"game-plugins", "emulator", "studio-metadata", "device", "prepare"}),
        )
    except (OSError, TypeError, KeyError, ValueError):
        return None


V3 = _bundled()
CATALOG = Registry(ORIGINAL, V3) if V3 else Registry(ORIGINAL)
