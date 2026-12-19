"""The text files hermretro writes into a game folder or recognises there: the ``.gitignore`` that keeps the local
folders local, the markers of the files it made, the ``README.md`` and ``LICENSE`` the engine's templates start every
game with, and the write that leaves a file alone when it already holds the text."""

from __future__ import annotations

from functools import lru_cache
import hashlib
import os
import uuid
from pathlib import Path
from stat import S_ISREG

from ..system import paths
from . import shelf_reads
from .game_card import RECORD_DIR as STATE_DIR
from .project import canonical_rom

__all__ = ["replaceable", "write_text"]

# Folders hermretro, the engine and the agent write that stay on this machine (docs/ holds the agent's plans,
# scratch/ its helper scripts and working files).
LOCAL_FOLDERS = ("build", "captures", "save-states", "artifacts", "node_modules", "docs", "scratch", ".hermretro")
# The first line of every file ensure writes and may rewrite; a file without it is left as it is.
GENERATED = "made by hermretro from game.json; edits here are replaced"
# The exact first lines of the files ensure wrote: the README's (an older hermretro made the README from the card; a
# README that still starts so is one nobody wrote, so an install's fingerprint leaves it out) and the .gitignore's.
MARKERS = (f"<!-- {GENERATED} -->", f"# {GENERATED}")
# Keep recognizing the unedited README from games created with the former Workshop template.
WORKSHOP_README_SHA256 = "3221dbe82e8aefd5b7e9b4ac4119ea217b2361a10e68c39e1568ab2419126131"


def _needs_ignore_migration(root: Path) -> bool:
    path = root / ".gitignore"
    if path.is_symlink():
        return False
    try:
        text = shelf_reads.read_text(path)
    except FileNotFoundError:
        return True
    except (OSError, ValueError):
        return False
    if text.split("\n", 1)[0] in MARKERS:
        return text != gitignore(root)
    return not _ignores_scratch(text)


def _ignore_scratch(path: Path) -> bool:
    """Add ``/scratch/`` to a ``.gitignore`` of the user's own that has no line for ``scratch`` (a link or an unreadable
    file is left alone). Returns whether it wrote."""
    if path.is_symlink():
        return False
    try:
        text = path.read_text(encoding="utf-8")
    except (OSError, ValueError):
        return False
    if _ignores_scratch(text):
        return False
    return write_text(path, text + ("\n" if text and not text.endswith("\n") else "") + "/scratch/\n")


def _ignores_scratch(text: str) -> bool:
    return any(line.strip().lstrip("!").strip("/") == "scratch" for line in text.splitlines())


def replaceable(path: Path) -> bool:
    """Whether ``path`` holds nothing anyone wrote for this game: it is missing, hermretro made it (its first line is
    a marker), or it is the README a template project starts with. Ensure rewrites such a ``.gitignore``; an
    install's fingerprint leaves out such a README and ``.gitignore``; a publish needs a README that is not one."""
    try:
        text = path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return True
    except (OSError, ValueError):
        return False
    return text.split("\n", 1)[0] in MARKERS or (
        path.name == "README.md"
        and (
            text in _template_files("README.md") or hashlib.sha256(text.encode()).hexdigest() == WORKSHOP_README_SHA256
        )
    )


@lru_cache(maxsize=8)
def _cached_template_files(engine_root: str, name: str) -> frozenset[str]:
    texts = set()
    for template_file in (Path(engine_root) / "examples").glob(f"*/{name}"):
        try:
            texts.add(template_file.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n"))
        except OSError:
            continue
    return frozenset(texts)


def _template_files(name: str) -> frozenset[str]:
    """The ``name`` files (``README.md``, ``LICENSE``) of the engine's project templates, which every new game starts
    with."""
    return _cached_template_files(str(paths.ENGINE_ROOT), name)


def _template_text(path: Path, info: os.stat_result | None = None) -> str | None:
    info = path.stat() if info is None else info
    if not S_ISREG(info.st_mode) or info.st_size > 64 * 1024:
        return None
    try:
        return shelf_reads.read_text(path, info)
    except ValueError:
        return None


def write_text(path: Path, text: str) -> bool:
    try:
        if path.read_text(encoding="utf-8") == text:
            return False
    except (OSError, ValueError):
        pass
    temporary = path.with_name(f".{path.name}.{os.getpid()}.{uuid.uuid4().hex[:8]}.tmp")
    replaced = False
    try:
        temporary.write_text(text, encoding="utf-8")
        os.replace(temporary, path)
        replaced = True
    finally:
        if not replaced:
            temporary.unlink(missing_ok=True)
    return True


def gitignore(root: Path) -> str:
    rom = canonical_rom(Path(root))
    lines = [f"# {GENERATED}", f"/{STATE_DIR}/", "/build/*", f"!/{rom}"]
    lines += [f"/{folder}/" for folder in LOCAL_FOLDERS if folder not in ("build", STATE_DIR)]
    return "\n".join(lines) + "\n"
