"""Host-side validation of game artifacts, independent of the development worker."""

from __future__ import annotations

import hashlib
from pathlib import Path
import re

from ..system import engine_api, safe_io
from . import cartridge, project

__all__ = ["artifacts", "cartridge_report", "portable_artifact"]


def portable_artifact(root: Path, release: engine_api.Manifest, name: str) -> dict:
    """Only a single regular output inside the sandbox's data directory can be published."""
    if not isinstance(name, str) or not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}", name):
        raise ValueError("Invalid output name")
    folder = root / "data"
    if folder.resolve(strict=True) != folder:
        raise ValueError("Invalid data folder")
    data, info = safe_io.read_nofollow(folder / name, max_bytes=32 << 20)
    if info.st_nlink != 1:
        raise ValueError("Invalid output file")
    return release.artifact(f"data/{name}", hashlib.sha256(data).hexdigest(), len(data))


def cartridge_report(root: Path, digest: str) -> dict:
    """Record a separate compatibility result. A successful compile can still produce an invalid ROM."""
    name = project.canonical_rom(root)
    path = root / name
    if (root / "build").is_symlink() or path.is_symlink() or not path.is_file():
        return {"problem": "The build has no regular ROM file."}
    with path.open("rb") as stream:
        data = stream.read(cartridge.MAX_ROM_BYTES + 1)
    if len(data) > cartridge.MAX_ROM_BYTES or hashlib.sha256(data).hexdigest() != digest:
        return {"problem": "Check the ROM size and rebuild the game."}
    result = cartridge.check_bytes(data)
    problems = result["problems"] + cartridge.check_name(result, name)
    if problems:
        return {"problem": problems[0]["message"]}
    return {**cartridge.configuration(data), "sizeBytes": len(data), "colour": result["colour"]}


def artifacts(root: Path, release: engine_api.Manifest, build: dict, pocket) -> list[dict]:
    """The cartridge report verified the primary bytes. Only include a companion from this same successful build."""
    size = build["cartridge"].get("sizeBytes")
    if not size:
        return []
    files = [release.artifact(project.canonical_rom(root), build["sha256"], size)]
    if not isinstance(pocket, dict) or pocket.get("success") is not True:
        return files
    relative = "build/game.pocket"
    target = root / relative
    if pocket.get("path") != str(target) or target.parent.is_symlink():
        return files
    try:
        data, info = safe_io.read_nofollow(target, max_bytes=cartridge.MAX_ROM_BYTES)
        digest = hashlib.sha256(data).hexdigest()
        if info.st_nlink == 1 and pocket.get("sha256") == digest and pocket.get("sizeBytes") == len(data):
            files.append(release.artifact(relative, digest, len(data)))
    except (OSError, ValueError):
        pass  # A failed secondary target never invalidates the primary.
    return files
