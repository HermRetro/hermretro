from __future__ import annotations

import hashlib
import os
from pathlib import Path

from ..system import engine_api, paths, safe_io
from ..game import cartridge, game_card, layout, project

# The GB Studio file the toolchain's setup patches so a build's save signature is repeatable (its receipt names it).
SAVE_SIGNATURE_SOURCE = "src/lib/compiler/compileData.ts"


@game_card.locked
def record_build(
    root: Path,
    rom_path: str,
    rom_sha256: str,
    cli_path: str | None = None,
    worker_release: engine_api.Manifest | None = None,
) -> bool:
    """Nothing is recorded for another file than the game's ROM, or when the file there is no longer what the build
    made. A game made before every game had its card gets it first. Returns whether it wrote."""
    root = Path(root)
    rom = root / project.canonical_rom(root)
    try:
        if not rom.is_file() or rom.is_symlink() or not os.path.samefile(rom_path, rom):
            return False
        if project.file_sha256(rom) != rom_sha256:
            return False
    except (OSError, TypeError, ValueError):
        return False
    if not game_card.load(root):
        layout.ensure(root)
    card = game_card.load(root)
    if not card:
        return False
    fields = {"romSha256": rom_sha256, "builtWith": built_with(cli_path)}
    if worker_release:
        fields["builtWith"]["engine"] = f"{worker_release.id}@{worker_release.version}"
    if all(layout.same(card.get(key), value) for key, value in fields.items()):
        return False
    game_card.set_fields(root, fields)
    return True


def built_with(cli_path: str | None = None) -> dict:
    """What built a game: the plugin's version with the engine's identity, and when the GB Studio CLI the build ran (``cli_path``) is the one the
    toolchain's setup installed, that setup's GB Studio version and commit and whether its save signature is the
    repeatable one (a game rebuilt from its source matches its author's ROM only with that). ``verified`` says whether
    the CLI was that one; a CLI it cannot vouch for (the engine may take a project's own toolchain) names no version."""
    found = {"engine": f"{paths.PLUGIN_VERSION}-{paths.ENGINE_IDENTITY}"}
    receipt = project.json_object(paths.setup_root() / "receipts" / "cli.json")
    destination = receipt.get("destination")
    found["verified"] = (
        receipt.get("status") == "ready"
        and isinstance(destination, str)
        and isinstance(cli_path, str)
        and _inside(cli_path, destination)
    )
    if not found["verified"]:
        return found
    provenance = receipt.get("provenance") if isinstance(receipt.get("provenance"), dict) else {}
    if isinstance(receipt.get("version"), str):
        found["gbStudio"] = receipt["version"]
    if isinstance(provenance.get("sourceCommit"), str):
        found["gbStudioCommit"] = provenance["sourceCommit"]
    patches = provenance.get("buildMetadataPatches")
    found["repeatable"] = isinstance(patches, list) and any(
        isinstance(patch, dict) and patch.get("path") == SAVE_SIGNATURE_SOURCE for patch in patches
    )
    return found


def _inside(path: str, folder: str) -> bool:
    try:
        base = os.path.realpath(folder)
        return os.path.commonpath([os.path.realpath(path), base]) == base
    except (OSError, ValueError):
        return False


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
