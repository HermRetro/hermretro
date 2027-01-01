"""``.hermretro/identity.json`` keeps the game's id, so a hand edit of ``game.json`` cannot change it."""

from __future__ import annotations

import re
import uuid
from pathlib import Path

from ..system import engine_api, paths
from . import game_card, licence, shelf_reads
from .game_files import (
    _ignore_scratch,
    _needs_ignore_migration,
    _template_files,
    _template_text,
    gitignore,
    replaceable,
    write_text,
)
from .organization import finding as finding
from .project import (
    GAME_FILES,
    ROM_STEM,
    canonical_rom,
    file_sha256,
    game_kind,
    game_project_file,
    project_title,
)

__all__ = [
    "BASE_ARCHIVE",
    "DEBUG_FOLDERS",
    "FIRST_FORMAT",
    "FORMAT_VERSION",
    "GAME_ROMS",
    "IDENTITY_FILE",
    "ID_PATTERN",
    "IMPORTED_FILE",
    "INSTALL_FILE",
    "LICENCE_FILE",
    "PENDING_FILE",
    "PUBLISH_FILE",
    "SLOT_FILE",
    "STATE_DIR",
    "UNLINKED_FILE",
    "VERSION_PATTERN",
    "ensure",
    "finding",
    "game_identity",
    "game_rom",
    "game_version",
    "kind_of",
    "licence_replaceable",
    "needs_migration",
    "new_identity",
    "project_title",
    "same",
    "source_folders",
    "state",
    "write_state",
]

# A GB Studio game's source: the folders below and its .gbsproj.
SOURCE_FOLDERS = ("project", "assets", "plugins", "art")
# A C game's source: the folders below and its gbdk.json.
C_SOURCE_FOLDERS = ("src", "assets", "art")
GAME_ROMS = (ROM_STEM + ".gbc", ROM_STEM + ".gb")
# Each ROM's symbols, which belong to it alone (a C build writes them beside the ROM).
DEBUG_FOLDERS = tuple(rom + ".debug" for rom in GAME_ROMS)

STATE_DIR = game_card.RECORD_DIR
IDENTITY_FILE = "identity.json"
PUBLISH_FILE = "publish.json"  # release.record_publish
PENDING_FILE = "publish-pending.json"  # release.record_pending: a push whose outcome is not known yet
UNLINKED_FILE = "publish-unlinked.json"  # release.forget_publish: both records of a game freed from its repository
BASE_ARCHIVE = "source-base.zip"
INSTALL_FILE = "install.json"  # release.record_install
# install.json of the version a remix was edited from (an update's or a go back's Keep both): release.imported
IMPORTED_FILE = "imported.json"
MAX_PLAY_RECORD_BYTES = 64 * 1024  # the small install and kept-ROM records playback can read during publication
# What the previous version kept for Go back holds of the library (install_previous)
SLOT_FILE = "slot.json"
LICENCE_FILE = "licence.json"  # every LICENSE ensure wrote: {sha256: [...]}, the newest last
MAX_LICENCE_RECORDS = 32
FIRST_VERSION = "0.0.1"
# The game folder's format (``game.json``'s ``format``): a game of a newer format is not installed by this hermretro.
# A GB Studio game is format 1, a C game format 2.
FORMAT_VERSION = 2
FIRST_FORMAT = {"gbstudio": 1, "gbdk": 2}
# The fields of ``game.json`` hermretro itself writes as it lays out and builds a game: never the user's edit.
MANAGED_FIELDS = ("format", "kind", "romSha256", "builtWith", "engineRelease")
VERSION_PATTERN = re.compile(r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$")
ID_PATTERN = re.compile(r"^[0-9a-f]{32}$")
CHANGELOG_HEAD = "# Changelog\n"


def source_folders(root: Path) -> tuple[str, ...]:
    """The folders that hold a game's source, by its kind (``project.game_kind``)."""
    kind = game_kind(root)
    if kind in engine_api.catalog().formats.values():
        return ("data",)
    return C_SOURCE_FOLDERS if kind == "gbdk" else SOURCE_FOLDERS


def kind_of(root: Path, name: str) -> str:
    """Anything unknown is local: it is never published."""
    if name in GAME_FILES:
        return "game"
    if name in source_folders(root) or Path(root, name) == game_project_file(Path(root)):
        return "source"
    return "local"


def game_rom(root: Path) -> str:
    if game_project_file(Path(root)) is None:
        named = game_card.load(Path(root)).get("rom")
        if named in GAME_ROMS:
            return named
    return canonical_rom(Path(root))


def state(root: Path, name: str) -> dict:
    """A local state record. Unreadable provenance must not be mistaken for local authorship."""
    if name in (INSTALL_FILE, IMPORTED_FILE):
        return play_record(root, name) or {}
    try:
        data = shelf_reads.read_json(Path(root, STATE_DIR, name))
    except (OSError, ValueError, RecursionError):
        return {}
    return data if isinstance(data, dict) else {}


def play_record(root: Path, name: str) -> dict | None:
    """A missing provenance record is normal. An unreadable one cannot authorize playback or builds."""
    try:
        record = shelf_reads.record_json(Path(root, STATE_DIR, name), MAX_PLAY_RECORD_BYTES)
        if record is None:
            return None
    except (ValueError, RecursionError) as error:
        raise OSError(f"Unreadable game record: {name}") from error
    if not isinstance(record, dict):
        raise OSError(f"Invalid game record: {name}")
    return record


def write_state(root: Path, name: str, data: dict) -> None:
    folder = Path(root) / STATE_DIR
    folder.mkdir(exist_ok=True)
    paths.write_json_atomic(folder / name, data)


def game_version(root: Path) -> str | None:
    version = game_card.load(root).get("gameVersion")
    return version if isinstance(version, str) and VERSION_PATTERN.match(version) else None


def game_identity(root: Path, *, bounded: bool = False) -> str | None:
    """The game's id (32 hex digits): the same on every machine and through every publish, unlike the library's
    path-based id. None before ``ensure`` gave the game one. A bounded read refuses an unreadable record."""
    record = (play_record(root, IDENTITY_FILE) or {}) if bounded else state(root, IDENTITY_FILE)
    value = record.get("id")
    return value if isinstance(value, str) and ID_PATTERN.match(value) else None


@game_card.locked
def new_identity(root: Path, *, fresh_changelog: bool = True) -> str:
    """``fresh_changelog`` False keeps the changelog of an installed game the user edited. No publish record is kept,
    so it never publishes over the original; ``remixOf`` names the game and version it came from."""
    root = Path(root)
    card = game_card.load(root)
    original = {"id": card.get("id"), "version": card.get("gameVersion")} if card.get("id") else None
    identifier = uuid.uuid4().hex
    write_state(root, IDENTITY_FILE, {"id": identifier})
    for record in (PUBLISH_FILE, PENDING_FILE, UNLINKED_FILE, INSTALL_FILE):
        (root / STATE_DIR / record).unlink(missing_ok=True)
    if card:
        game_card.set_fields(root, {"id": identifier, "gameVersion": FIRST_VERSION, "remixOf": original})
    if fresh_changelog:
        write_text(root / "CHANGELOG.md", CHANGELOG_HEAD)
    ensure(root)
    return identifier


def needs_migration(root: Path) -> bool:
    card = game_card.load(root)
    identity = game_identity(root)
    kind = game_kind(root)
    if game_project_file(root) is None:
        carried = card.get("id")
        return identity is None and isinstance(carried, str) and bool(ID_PATTERN.match(carried))
    if not card and (root / game_card.CARD_FILE).exists():
        return False  # an unreadable card is reported by check
    version = card.get("gameVersion")
    return (
        identity is None
        or card.get("id") != identity
        or not (isinstance(version, str) and VERSION_PATTERN.match(version))
        or card.get("format") != wanted_format(card, kind)
        or card.get("kind") != kind
        or card.get("rom") != canonical_rom(root)
        or not (root / "CHANGELOG.md").exists()
        or _needs_ignore_migration(root)
        or _licence_to_write(root, card) is not None
    )


@game_card.locked
def ensure(root: Path, *, installing: bool = False, publishing: bool = False) -> list[str]:
    """The README is the agent's to write: ensure never writes it. Rewrites only files it made itself (a
    ``.gitignore`` of the user's own only gains ``/scratch/``) and never moves or deletes anything. Returns the names
    it wrote."""
    root = Path(root)
    card = game_card.load(root)
    project = game_project_file(root) is not None
    if not project and not card:
        return []
    written = []
    if project and not (root / game_card.CARD_FILE).exists():
        card = game_card.scaffold(root, project_title(root))  # a game made before every game had its card
        written.append(game_card.CARD_FILE)
    identifier = game_identity(root)
    if identifier is None:
        carried = card.get("id")
        if not project and not (isinstance(carried, str) and ID_PATTERN.match(carried)):
            return []
        identifier = carried if isinstance(carried, str) and ID_PATTERN.match(carried) else uuid.uuid4().hex
        write_state(root, IDENTITY_FILE, {"id": identifier})
        written.append(f"{STATE_DIR}/{IDENTITY_FILE}")
    if not project:
        # A local ROM-only release can also change the copyright holder or licence.
        if publishing and _write_licence(root, card, installing):
            written.append(licence.LICENSE_FILE)
        return written
    if card:
        version = card.get("gameVersion")
        kind = game_kind(root)
        wanted = {
            "id": identifier,
            "gameVersion": version if isinstance(version, str) and VERSION_PATTERN.match(version) else FIRST_VERSION,
            "rom": canonical_rom(root),
            "kind": kind,
            "format": wanted_format(card, kind),
        }
        if any(not same(card.get(key), value) for key, value in wanted.items()):
            card = game_card.set_fields(root, wanted)
            written.append(game_card.CARD_FILE)
        if _write_licence(root, card, installing):
            written.append(licence.LICENSE_FILE)
    if not (root / "CHANGELOG.md").exists() and write_text(root / "CHANGELOG.md", CHANGELOG_HEAD):
        written.append("CHANGELOG.md")
    ignore = root / ".gitignore"
    wrote = write_text(ignore, gitignore(root)) if replaceable(ignore) else _ignore_scratch(ignore)
    if wrote:
        written.append(".gitignore")
    return written


def card_format(card: dict) -> int | None:
    value = card.get("format")
    return value if isinstance(value, int) and not isinstance(value, bool) and value >= 1 else None


def wanted_format(card: dict, kind: str | None) -> int:
    """The format a game of ``kind`` is laid out in: the card's own when it is at least the kind's first."""
    first = FIRST_FORMAT.get(kind, 1)
    known = card_format(card)
    return known if known is not None and known >= first else first


def same(stored, wanted) -> bool:
    """Whether a stored card value is the wanted one, type and all (``True`` is not the format ``1``)."""
    return type(stored) is type(wanted) and stored == wanted


def licence_owned(root: Path, path: Path) -> bool:
    """Whether the ``LICENSE`` at ``path`` is one ensure wrote (its digest is on record in ``.hermretro/``; a history
    restore can bring back an older one)."""
    try:
        if path.is_symlink() or not path.is_file():
            return False
        return file_sha256(path) in _licence_records(root)
    except OSError:
        return False


def licence_replaceable(root: Path, path: Path, *, installing: bool = False) -> bool:
    """Whether ensure may write the card's licence over the ``LICENSE`` at ``path``: one it wrote (``licence_owned``),
    or, in a game made here, the engine template's that every new game starts with (GB Studio's own licence, not the
    game's). An installed game's ``LICENSE`` is its author's, so the template rule is never applied to one
    (``installing`` while its install record is not written yet); a ``LICENSE`` of the user's own is never replaced."""
    if licence_owned(root, path):
        return True
    if installing or state(root, INSTALL_FILE):
        return False
    try:
        return not path.is_symlink() and path.is_file() and _template_text(path) in _template_files("LICENSE")
    except OSError:
        return False


def _licence_records(root: Path) -> list[str]:
    value = state(root, LICENCE_FILE).get("sha256")
    values = value if isinstance(value, list) else [value]
    return [item for item in values if isinstance(item, str)]


def _licence_to_write(root: Path, card: dict, *, installing: bool = False) -> str | None:
    wanted = licence.text(root, card)
    path = root / licence.LICENSE_FILE
    if wanted is None or path.is_symlink():
        return None
    try:
        info = path.stat()
    except FileNotFoundError:
        return wanted
    except OSError:
        return None
    if (installing or state(root, INSTALL_FILE)) and not _licence_records(root):
        return None  # The author supplied this file.
    try:
        if _template_text(path, info) == wanted:
            return None
    except OSError:
        return None
    return wanted if licence_replaceable(root, path, installing=installing) else None


def _write_licence(root: Path, card: dict, installing: bool) -> bool:
    wanted = _licence_to_write(root, card, installing=installing)
    path = root / licence.LICENSE_FILE
    if wanted is None or not write_text(path, wanted):
        return False
    written = file_sha256(path)
    kept = [item for item in _licence_records(root) if item != written][-(MAX_LICENCE_RECORDS - 1) :]
    write_state(root, LICENCE_FILE, {"sha256": [*kept, written]})
    return True
