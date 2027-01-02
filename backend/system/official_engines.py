"""Only host-reviewed archives may supply the two privileged Game Boy workers."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
import io
import json
from pathlib import Path
import secrets
import shutil
import tempfile
import zipfile

from . import engine_api as api, engine_check, locks, paths, safe_io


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
        # Release assets are content-addressed. Never resolve a branch or "latest".
        return f"https://github.com/HermRetro/{self.repository}/releases/download/hr-{self.archive[:16]}/{self.repository}.hre"

    @property
    def folder(self) -> Path:
        if self.release.adapter == api.BUNDLED:
            return paths.ENGINE_ROOT
        return paths.hermretro_home() / "extensions/runtimes" / self.archive

    def choice(self):
        """New Game capabilities describe the selected adapter, independently of the studio default."""
        return {
            "name": self.title,
            "pin": self.release.pin(),
            "guided": True,
            "attachRom": self.release == api.ORIGINAL,
        }

    def row(self):
        return {
            "name": self.title,
            "pin": self.release.pin(),
            "sha256": self.archive,
            "source": f"https://github.com/HermRetro/{self.repository}/tree/{self.commit}",
            "bytes": self.size,
            "downloadable": self.release.adapter != api.BUNDLED or paths.EXTERNAL_ENGINE,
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
V3_ARCHIVE = "52c63c695395c99006ae86be1e179da25a1c3fdcf3182dc56046536be86c6ca2"


def catalog():
    rows = [ORIGINAL]
    if api.V3:
        rows.append(
            Distribution(
                api.V3,
                "HermRetro V3",
                V3_ARCHIVE,
                "hermretro-engine",
                "6bf10d80d8ca5bcb44f7e8b3d0b53ecbe17b2c88",
                17_761_243,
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
    if item.release.adapter == api.BUNDLED and not paths.EXTERNAL_ENGINE:
        if not engine_check.check_bundled_engine()["verified"]:
            raise ValueError("Restore the development engine before continuing.")
        return item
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


def selected() -> list[str] | None:
    """No preference file means an older studio keeps its configured profile."""

    try:
        raw, _ = safe_io.read_nofollow(paths.hermretro_home() / "extensions/selection.json", max_bytes=4096)
        values = json.loads(raw)
        if isinstance(values, list) and all(isinstance(key, str) for key in values):
            return values
    except FileNotFoundError:
        return [] if paths.EXTERNAL_ENGINE else None
    except (ValueError, OSError):
        pass
    return []


def upstream_tools(ids: list[str] | None = None) -> bool:
    """An Original-only installation can prepare and check the SDK with its own worker."""
    return (
        paths.EXTERNAL_ENGINE
        and (selected() if ids is None else ids) == [api.ORIGINAL.id]
        and not engine_check.verify_engine()["verified"]
    )


def choose(ids: list[str]) -> None:
    if (
        not isinstance(ids, list)
        or not all(isinstance(key, str) and key in catalog() for key in ids)
        or len(ids) != len(set(ids))
    ):
        raise ValueError("Choose a listed engine.")
    safe_io.atomic_write_json(paths.hermretro_home() / "extensions/selection.json", list(dict.fromkeys(ids)))
