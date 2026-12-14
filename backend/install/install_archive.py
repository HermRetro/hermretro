"""Read a bounded game archive into an empty workspace. Local imports never read a client path."""

from __future__ import annotations

import hashlib
import io
import stat
import zipfile
from pathlib import Path

from ..catalog import cartridge, game_card
from . import install_check, install_git
from .install_source import Source, SourceError

__all__ = ["parts"]

MAX_ARCHIVE = 64 * 1024 * 1024


def parts(name: str) -> list[str]:
    path = name.split("/")
    if (
        not name.isprintable()
        or "\\" in name
        or len(name) > 1024
        or len(path) > 64
        or any(part in ("", ".", "..") or len(part.encode()) > 255 for part in path)
    ):
        raise SourceError("BAD_NAME", "Choose a game with ordinary file and folder names.")
    return path


def _check(files: dict[str, int]):
    entries = [{"path": name, "size": size, "mode": "100644", "kind": "blob"} for name, size in files.items()]
    issues = install_git.tree_problems(
        entries,
        max_files=install_check.MAX_FILES,
        max_total=install_check.MAX_TOTAL_BYTES,
    )
    if issues:
        raise SourceError(issues[0]["code"], issues[0]["message"])


def _write(folder: Path, name: str, data: bytes):
    target = folder.joinpath(*parts(name))
    target.parent.mkdir(parents=True, exist_ok=True)
    with target.open("xb") as file:
        file.write(data)


def unpack(raw: bytes, folder: Path, *, github=False, subdir=None):
    try:
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            if len(archive.infolist()) > install_git.MAX_TREE_ENTRIES:
                raise SourceError("TOO_MANY", "The archive has too many entries.")
            files = {}
            for item in archive.infolist():
                if item.is_dir():
                    continue
                if item.flag_bits & 1 or stat.S_IFMT(item.external_attr >> 16) not in (
                    0,
                    stat.S_IFREG,
                ):
                    raise SourceError("BAD_FILE", "Choose an archive of ordinary, unencrypted files.")
                parts(item.orig_filename)
                if item.filename in files:
                    raise SourceError("COLLISION", "The archive has duplicate files.")
                files[item.filename] = item
            prefix = ""
            roots = {name.split("/")[0] for name in files}
            if github or ("game.json" not in files and len(roots) == 1 and all("/" in name for name in files)):
                if len(roots) != 1:
                    raise SourceError("BAD_FOLDER", "The archive does not have one project folder.")
                prefix = next(iter(roots)) + "/"
            if subdir:
                prefix += subdir + "/"
            selected = {name[len(prefix) :]: item for name, item in files.items() if name.startswith(prefix)}
            if not selected:
                raise SourceError("BAD_FOLDER", "The selected folder has no game files.")
            _check({name: item.file_size for name, item in selected.items()})
            for name, item in selected.items():
                with archive.open(item) as stream:
                    data = stream.read(item.file_size + 1)
                if len(data) != item.file_size:
                    raise SourceError("BAD_FILE", "The archive is incomplete.")
                _write(folder, name, data)
    except (
        zipfile.BadZipFile,
        EOFError,
        RuntimeError,
        FileExistsError,
        NotADirectoryError,
        ValueError,
    ) as error:
        raise SourceError("BAD_ARCHIVE", "Choose a readable game ZIP without conflicting paths.") from error


def prepare(files: dict[str, bytearray], folder: Path, *, directory: bool) -> tuple[Source, str]:
    """Only the short label survives. The identity is the card id or a digest of a standalone ROM."""
    first = next(iter(files))
    label = parts(first)[0] if directory else first
    if directory:
        normalized = {}
        for name, data in files.items():
            root, *rest = parts(name)
            if root != label or not rest:
                raise SourceError("BAD_FOLDER", "Choose one game folder.")
            normalized["/".join(rest)] = data
        _check({key: len(data) for key, data in normalized.items()})
        for name, data in normalized.items():
            _write(folder, name, data)
    elif len(files) != 1 or "/" in label:
        raise SourceError("BAD_FILE", "Choose one game at a time.")
    elif label.lower().endswith(".zip"):
        unpack(bytes(files[first]), folder)
    elif label.lower().endswith((".gb", ".gbc")):
        data = bytes(files[first])
        info = cartridge.check_bytes(data)
        if info["problems"]:
            raise SourceError("BAD_ROM", info["problems"][0]["message"])
        digest = hashlib.sha256(data).hexdigest()
        rom = "build/game.gbc" if info["colour"] else "build/game.gb"
        _write(folder, rom, data)
        card = {
            "title": Path(label).stem[:60].strip() or "Game",
            "id": digest[:32],
            "rom": rom,
            "romSha256": digest,
            "localRom": True,
            "sourceAvailable": False,
            "romAvailable": True,
        }
        _write(folder, "game.json", game_card.card_text(card).encode())
    else:
        raise SourceError("BAD_FILE", "Choose a HermRetro ZIP, folder or a .gb or .gbc file.")
    card, issues = install_check.read_card(folder)
    if issues:
        raise SourceError(
            "BAD_PACKAGE",
            "Choose the HermRetro game folder containing game.json."
            if not (folder / "game.json").is_file()
            else issues[0]["message"],
        )
    digest = hashlib.sha256()
    for path in sorted(folder.rglob("*")):
        if path.is_file():
            digest.update(
                path.relative_to(folder).as_posix().encode() + b"\0" + hashlib.sha256(path.read_bytes()).digest()
            )
    return Source("import:" + card["id"], label), digest.hexdigest()[:40]
