"""Only host-reviewed archives may supply the two privileged Game Boy workers."""

from __future__ import annotations

import hashlib
import io
import json
import secrets
import shutil
import tempfile
import zipfile
from dataclasses import dataclass
from pathlib import Path

from . import engine_api as api
from . import engine_check, locks, paths, safe_io


@dataclass(frozen=True)
class Distribution:
    release: api.Manifest
    title: str
    archive: str
    repository: str
    commit: str
    size: int

    @property
    def url(self) -> str:
        # Pin the exact asset and verify its full digest before unpacking.
        tag = f"v{self.release.version}" if self.release.adapter == api.HERMRETRO_STDIO else f"hr-{self.archive[:16]}"
        return f"https://github.com/HermRetro/{self.repository}/releases/download/{tag}/{self.repository}.hre"

    @property
    def folder(self) -> Path:
        if self.release.adapter == api.HERMRETRO_STDIO:
            return paths.ENGINE_ROOT
        return paths.hermretro_home() / "extensions/runtimes" / self.archive

    def choice(self):
        """New Game capabilities describe the selected adapter, independently of the studio default."""
        return {
            "name": self.title,
            "pin": self.release.pin(),
            "attachRom": self.release == api.ORIGINAL,
        }

    def row(self):
        return {
            "name": self.title,
            "pin": self.release.pin(),
            "sha256": self.archive,
            "source": f"https://github.com/HermRetro/{self.repository}/tree/{self.commit}",
            "bytes": self.size,
            "downloadable": True,
            "available": (self.folder / "scripts/start-mcp.mjs").is_file(),
        }


ORIGINAL = Distribution(
    api.ORIGINAL,
    "Original ModRetro",
    "2294237a962387aeb2bc301e0cffd3638f22608e55883b06cd58b9bdda4cabdc",
    "modretro-engine",
    "548fd8686cf35715542ec92b0c457a692e58599a",
    10_169_289,
)
HERMRETRO_ARCHIVE = "6bcd8ffba7b086083cd28288f0197a7f38a80a152c0ddd85397163171445b472"


def catalog():
    rows = [ORIGINAL]
    if api.HERMRETRO:
        rows.append(
            Distribution(
                api.HERMRETRO,
                "HermRetro Engine",
                HERMRETRO_ARCHIVE,
                "hermretro-engine",
                "6bc4161075741fb7bee36657d1b6516a01f138ac",
                17_557_976,
            )
        )
    return {row.release.id: row for row in rows}


def identify(raw: bytes) -> Distribution | None:
    if not raw.startswith(b"PK"):
        return None
    digest = hashlib.sha256(raw).hexdigest()
    for row in catalog().values():
        if row.size == len(raw) and row.archive == digest:
            return row
    raise ValueError("This official package is not in the reviewed catalog.")


def _publish(staging: Path, target: Path):
    if target.is_symlink() or (target.exists() and not target.is_dir()):
        raise ValueError("Invalid runtime directory.")
    if not target.exists():
        staging.rename(target)
        return
    expected = {path.relative_to(staging) for path in staging.rglob("*") if path.is_file()}
    actual = {path.relative_to(target) for path in target.rglob("*") if path.is_symlink() or not path.is_dir()}
    if actual == expected and all(
        not (target / name).is_symlink()
        and (target / name).is_file()
        and (target / name).stat().st_mode == (staging / name).stat().st_mode
        and (target / name).stat().st_nlink == 1
        and (target / name).read_bytes() == (staging / name).read_bytes()
        for name in expected
    ):
        return
    # Preserve the damaged copy for diagnosis. An interrupted promotion can be retried.
    previous = target.with_name(target.name + ".damaged-" + secrets.token_hex(8))
    target.rename(previous)
    try:
        staging.rename(target)
    except OSError:
        previous.rename(target)
        raise


def install(raw: bytes) -> Distribution:
    item = identify(raw)
    if not item:
        raise ValueError("Expected a reviewed official package.")
    target = item.folder
    with locks.file_lock(target.parent / "publish.lock", dir_mode=0o700):
        if shutil.disk_usage(target.parent).free < len(raw) + (8 << 20):
            raise ValueError("Insufficient space for the engine.")
        # The complete archive, including names, permissions and contents, was pinned above.
        with tempfile.TemporaryDirectory(dir=target.parent) as work, zipfile.ZipFile(io.BytesIO(raw)) as archive:
            staging = Path(work) / "runtime"
            for entry in archive.infolist():
                path = staging / entry.filename
                path.parent.mkdir(exist_ok=True, parents=True)
                path.write_bytes(archive.read(entry))
                path.chmod(0o755 if entry.external_attr >> 16 & 0o100 else 0o644)
            _publish(staging, target)
        engine_check.verify_engine.cache_clear()
    return item


def selected() -> list[str]:
    """An empty selection permits playback without an authoring worker."""

    try:
        raw, _ = safe_io.read_nofollow(paths.hermretro_home() / "extensions/selection.json", max_bytes=4096)
        values = json.loads(raw)
        if isinstance(values, list) and all(isinstance(key, str) for key in values):
            return values
    except FileNotFoundError:
        return []
    except (ValueError, OSError):
        pass
    return []


def upstream_tools(ids: list[str] | None = None) -> bool:
    """An Original-only installation can prepare and check the SDK with its own worker."""
    return (selected() if ids is None else ids) == [api.ORIGINAL.id] and not engine_check.verify_engine()["verified"]


def choose(ids: list[str]) -> None:
    if (
        not isinstance(ids, list)
        or not all(isinstance(key, str) and key in catalog() for key in ids)
        or len(ids) != len(set(ids))
    ):
        raise ValueError("Choose a listed engine.")
    safe_io.atomic_write_json(paths.hermretro_home() / "extensions/selection.json", list(dict.fromkeys(ids)))
