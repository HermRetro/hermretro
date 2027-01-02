from __future__ import annotations

import os
import time
from pathlib import Path

from .. import runs
from ..system import engine_api, engines
from ..game import game_card, game_project_file, layout, ownership, project, release, saves, shelf_reads, thumbnails
from ..install import install_updates
from . import (
    access,
    bindings,
    observe as library_observe,
    shelf,
    standalone,
)
from .bindings import BindingError as BindingError
from .bindings import session_aliases as session_aliases
from .observe import SELECTORS as SELECTORS
from .shelf import public_session as public_session
from .shelf import ERROR_CHARS as ERROR_CHARS
from .registry_store import (
    VERSION as VERSION,
    RegistryError as RegistryError,
    RegistryStore,
    atomic_write as _atomic_write,
    encode_registry as _encoded,
    keep_private as _keep_private,
)

MAX_PRESENTATIONS = 100
MAX_PENDING = 50
MAX_CHAT_KINDS = 50
MAX_NOTE_CHARS = 300
FIRST_CARDS_PER_SECTION = 4


class Registry:
    """Safe across processes: every change is a locked read-modify-write and the file is replaced atomically."""

    def __init__(self, directory: Path):
        self.directory = Path(directory)
        self.store = RegistryStore(self.directory)
        self.path = self.store.path
        self.thumbs = self.directory / "thumbs"

    def locked(self):
        return self.store.locked()

    def load(self) -> dict:
        return self.store.load()

    def root_identities(self) -> set[tuple[int, int]]:
        """Current directory identities of all registered game folders."""
        return self.store.root_identities()

    def save(self, data: dict) -> None:
        self.store.save(data)

    def _size(self) -> int:
        return self.store.size()

    def _holding(self, real: Path) -> Registry | None:
        """The registry that holds the game at ``real``: this one; for a benchmark run's game the run's own records
        (never the user's library); none for anything else inside the benchmark's folder."""
        records = runs.registry_dir(real, self.directory)
        if records is None:
            return None
        return self if records == self.directory else Registry(records)

    def entry_for(self, root: str) -> dict | None:
        real = Path(os.path.realpath(root))
        holding = self._holding(real)
        return holding.get(project.game_id(real)) if holding is not None else None

    def get(self, identifier: str, *, snapshot: dict | None = None) -> dict | None:
        if not project.valid_id(identifier):
            return None
        entry = self.store.load_game(identifier) if snapshot is None else snapshot["games"].get(identifier)
        if isinstance(entry, dict) and isinstance(entry.get("projectRoot"), str):
            return project.identified_game(identifier, entry)
        return None

    def registered_root(self, identifier: str) -> Path | None:
        """A missing game has no root, but a malformed record makes the game unavailable."""
        missing = object()
        entry = self.store.load_game(identifier, missing)
        return None if entry is missing else shelf.registered_root(entry)

    @staticmethod
    def _update_project(entry: dict, real: Path, now: float) -> None:
        entry["projectRoot"] = str(real)
        entry["updatedAt"] = now
        entry["title"] = project.project_title(real, entry.get("title"))
        entry["kind"] = project.project_kind(real)
        identity = layout.game_identity(real)
        if identity is not None:
            entry["identity"] = identity

    @staticmethod
    def _entry_at(entry, real: Path, now: float) -> dict:
        """The library entry of the game in ``real`` now: ``entry`` (the one keyed by that folder), or a new one when
        there is none or it was another game's, one whose folder was deleted while its records stayed (a Delete that
        stopped after its move): the game there now never takes that game's chats, builds or history."""
        recorded = entry.get("identity") if isinstance(entry, dict) else None
        here = layout.game_identity(real)
        if isinstance(entry, dict) and not (isinstance(recorded, str) and isinstance(here, str) and recorded != here):
            return entry
        return {"id": project.game_id(real), "projectRoot": str(real), "addedAt": now}

    def upsert(
        self,
        root: str,
        *,
        chat: dict | None = None,
        build: dict | None = None,
        web_export: float | None = None,
        web_rom_sha256: str | None = None,
        sources: str | None = None,
        only_if_missing: bool = False,
        claim: tuple | None = None,
        engine: str | None = None,
    ) -> dict | None:
        """Add or refresh a game. ``claim`` is ``(profile, conversation id, sessions seen, created format)``.
        Bind the game in the same locked step so no reader sees it without the chat that brought it in."""
        real = Path(os.path.realpath(root))
        if not real.is_dir():
            return None
        holding = self._holding(real)  # a benchmark run's game is never the library's
        if holding is not self:
            if holding is None:
                return None
            entry = holding.upsert(
                root,
                chat=chat,
                build=build,
                web_export=web_export,
                web_rom_sha256=web_rom_sha256,
                sources=sources,
                engine=engine,
                only_if_missing=only_if_missing,
            )
            _keep_private(holding.directory)  # a run's records are the benchmark's: this user's alone
            return entry
        identifier = project.game_id(real)
        now = time.time()
        with self.locked():
            data = self.load()
            entry = data["games"].get(identifier)
            if only_if_missing and identifier in data["games"]:
                return project.identified_game(identifier, entry) if isinstance(entry, dict) else None
            entry = self._entry_at(entry, real, now)
            self._update_project(entry, real, now)
            if (
                "engine" not in entry
                and "engineRelease" not in entry
                and not claim
                and engine is None
                and game_project_file(real)
            ):
                card = game_card.load(real)
                if "engineRelease" in card:
                    entry.update(engines.imported(card["engineRelease"], entry["kind"]))
            data["games"][identifier] = entry
            if claim is not None and bindings.claim_in(data, identifier, *claim) and engine is None:
                engine = entry.get("engine")
            if engine is not None:
                if entry.get("engine", engine) != engine or not access.compatible(real, engine):
                    raise BindingError("ENGINE_MISMATCH", "The saved engine does not match the project.")
                if "engineRelease" in entry and engines.recorded(entry) != engine:
                    raise BindingError("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
                entry.update(engines.snapshot(engine, entry))
            bindings.record_chat(entry, chat)
            if build is not None:
                entry["lastBuild"] = build
            if web_export is not None:
                entry["lastWebExport"] = {
                    "t": web_export,
                    **({"sources": sources} if sources else {}),
                    **({"compilerRomSha256": web_rom_sha256} if web_rom_sha256 else {}),
                }
            data["games"][identifier] = entry
            self.save(data)
            return project.identified_game(identifier, entry)

    def start_standalone(self, profile, conversation, sessions, folder, args) -> None:
        standalone.claim(self, profile, conversation, sessions, folder, args)

    def move(self, old_root: str, new_root: str) -> tuple[str, str] | None:
        old_id, real = project.game_id(old_root), Path(os.path.realpath(new_root))
        with self.locked():
            data = self.load()
            entry = data["games"].pop(old_id, None)
            if not isinstance(entry, dict):
                return None
            new_id = project.game_id(real)
            entry["id"] = new_id
            self._update_project(entry, real, time.time())
            data["games"][new_id] = entry
            carried = saves.move(self.directory, old_id, new_id)
            try:
                self.save(data)
            except BaseException:
                if carried:
                    saves.move(self.directory, new_id, old_id)
                raise
        return old_id, new_id

    def forget_chats(self, kept: set[str] | None = None) -> None:
        bindings.forget_chats(self, kept)

    def _without_games(self) -> bytes | None:
        """The file once its games go: the kinds kept for studio chats, which outlive the games
        (``bindings.CHAT_KINDS``), or none."""
        try:
            kept = self.load().get(bindings.CHAT_KINDS)
        except RegistryError:
            kept = None
        return _encoded({"version": VERSION, "games": {}, bindings.CHAT_KINDS: kept}) if kept else None

    def games_bytes(self) -> int:
        """What ``forget_games`` would free."""
        return self._size() - len(self._without_games() or b"")

    def forget_games(self) -> int:
        """Every game and its records go (the factory reset deleted Games), and the file with them unless it keeps a
        kind for a studio chat. Returns the bytes that freed."""
        with self.locked():
            before, left = self._size(), self._without_games()
            if left:
                _atomic_write(self.path, left)
            else:
                self.path.unlink(missing_ok=True)
            return before - len(left or b"")

    def remove(self, identifier: str) -> dict | None:
        """Its presentations, thumbnail and battery save go too. Returns the entry it had, or None when there was none. Safe to
        repeat."""
        with self.locked():
            data = self.load()
            entry = data["games"].pop(identifier, None)
            shown = [
                item
                for item in data["presentations"]
                if not (isinstance(item, dict) and item.get("gameId") == identifier)
            ]
            if entry is not None or len(shown) != len(data["presentations"]):
                data["presentations"] = shown
                self.save(data)
        if project.valid_id(identifier):
            (self.thumbs / f"{identifier}.png").unlink(missing_ok=True)
            saves.remove(self.directory, identifier)
        return entry if isinstance(entry, dict) else None

    def forget_game_chats(self, identifier: str) -> None:
        with self.locked():
            data = self.load()
            entry = data["games"].get(identifier)
            if isinstance(entry, dict):
                bindings.forget_game_chats(entry)
                self.save(data)

    def forget_builds(self, root: str) -> None:
        identifier = project.game_id(os.path.realpath(root))
        with self.locked():
            data = self.load()
            entry = data["games"].get(identifier)
            if isinstance(entry, dict) and {"lastBuild", "lastWebExport"} & entry.keys():
                entry.pop("lastBuild", None)
                entry.pop("lastWebExport", None)
                self.save(data)

    def present(
        self,
        root: str,
        *,
        chat: dict | None = None,
        note: str | None = None,
        unfinished: dict | None = None,
        preview: bool = False,
    ) -> dict | None:
        real = Path(os.path.realpath(root))
        if not real.is_dir() or self._holding(real) is not self:
            return None
        identifier = project.game_id(real)
        note = note.strip()[:MAX_NOTE_CHARS] if isinstance(note, str) and note.strip() else None
        now = time.time()
        with self.locked():
            data = self.load()
            entry = self._entry_at(data["games"].get(identifier), real, now)
            self._update_project(entry, real, now)
            bindings.record_chat(entry, chat)
            # Preserve an older game's delivery before a preview replaces its only record.
            is_delivery = not preview and not unfinished
            delivery = now if is_delivery else project.last_delivery(entry)
            if delivery is not None:
                entry["lastDeliveredAt"] = delivery
            if bindings.initial_plan(entry) is False:
                entry["firstBuildDelivered"] = is_delivery or bindings.first_build_delivered(entry)
            presented = {
                "t": now,
                "note": note,
                **({"preview": True} if preview else {}),
                **({"unfinished": unfinished} if unfinished else {}),
            }
            entry["presented"] = presented
            data["games"][identifier] = entry
            record = {
                "gameId": identifier,
                **presented,
                "title": entry.get("title") or real.name,
                "sessionId": (chat or {}).get("sessionId"),
                "conversationId": (chat or {}).get("conversationId"),
                "profile": (chat or {}).get("profile"),
            }
            data["presentations"] = (data["presentations"] + [record])[-MAX_PRESENTATIONS:]
            self.save(data)
            return {**project.identified_game(identifier, entry), "presentation": record}

    def presentations(self, since: float | None = None, *, snapshot: dict | None = None) -> list[dict]:
        """Presentations newer than ``since`` (seconds), oldest first."""
        listed = [
            item
            for item in (self.load() if snapshot is None else snapshot)["presentations"]
            if isinstance(item, dict)
            and project.valid_id(item.get("gameId"))
            and project.timestamp(item.get("t"), None) is not None
        ]
        if since is not None:
            listed = [item for item in listed if item["t"] > since]
        return sorted(listed, key=lambda item: item["t"])

    def save_thumb(self, identifier: str, png: bytes) -> Path:
        if not project.valid_id(identifier):
            raise ValueError("Unknown game id.")
        path = self.thumbs / f"{identifier}.png"
        _atomic_write(path, png, replace=False)
        return path

    def thumb(self, identifier: str) -> str | None:
        if not project.valid_id(identifier):
            return None
        return thumbnails.read_thumbnail(self.thumb_path(identifier))

    def thumb_path(self, identifier: str) -> Path:
        return self.thumbs / f"{identifier}.png"

    def owning_game(self, path: str, *, snapshot: dict | None = None) -> dict | None:
        """The library game whose folder is, or most deeply holds, ``path`` (read as the engine reads it); None when
        it is in no game. Folders match by file-system identity (``ownership``)."""
        data = self.load() if snapshot is None else snapshot
        found = ownership.owner_in(ownership.root_index(data["games"]), ownership.engine_path(path))
        return project.identified_game(found[0], found[1]) if found else None

    def game_for_root(self, root: str) -> dict | None:
        real = os.path.realpath(root)
        identifier = project.game_id(real)
        entry = self.load()["games"].get(identifier)
        return project.identified_game(identifier, entry) if isinstance(entry, dict) else None

    def binding_for(self, profile: str | None, ids, *, snapshot: dict | None = None) -> tuple[str | None, dict | None]:
        return bindings.binding_for(self, profile, ids, snapshot)

    def worker_binding(self, profile: str, ids) -> dict | None:
        """Resolve a game, pending project or plain chat from one consistent registry read."""
        kind, bound, kept = self.store.load_binding(profile, bindings.wanted_ids(ids), kept_ids=ids)
        return bound if kind in ("game", "pending") else kept

    def build_start(
        self, stored: str, profile: str | None, name=None, plan=False, kind=bindings.kind, *, engine_release=None
    ) -> dict:
        return bindings.build_start(
            self, stored, profile, name, plan, kind, max_pending=MAX_PENDING, engine_release=engine_release
        )

    def chat_kind(self, profile: str | None, stored: str, kind) -> str | None:
        return bindings.chat_kind(self, profile, stored, kind, max_kept=MAX_CHAT_KINDS)

    def kept_kind(self, profile: str | None, ids, *, creating: str | None = None) -> str | None:
        return bindings.kept_kind(self, profile, ids, creating=creating)

    def build_cancel(self, stored: str, profile: str | None) -> bool:
        return bindings.build_cancel(self, stored, profile)

    def bind(self, identifier: str, stored: str, profile: str | None, *, replace: str | None = None) -> dict:
        """Give a game its conversation. ``replace`` names the stored id of the conversation the page saw
        was removed: the swap happens only while the game is still bound to exactly that one, so two
        stale pages racing to replace it cannot detach each other's conversation."""
        return bindings.bind(self, identifier, stored, profile, replace=replace)

    def unbind(self, identifier: str, stored: str, profile: str | None) -> bool:
        """Stop editing: the game lets go of its conversation (the session itself is kept). Only the
        named conversation, and only from its own profile, so a stale page cannot drop a newer one."""
        return bindings.unbind(self, identifier, stored, profile)

    def claim_pending(self, identifier: str, profile: str | None, ids) -> dict | None:
        return bindings.claim_pending(self, identifier, profile, ids)

    def note_alias(self, profile: str | None, conversation_id: str, session_id: str) -> None:
        """Remember a bound conversation's live session id (compression rotates it), so a hook that only
        knows the session id still finds the game."""
        bindings.note_alias(self, profile, conversation_id, session_id)

    def pending(self, profile: str | None = None, *, snapshot: dict | None = None) -> list[dict]:
        return bindings.pending(self, profile, snapshot=snapshot)

    def observe(
        self,
        tool: str,
        arguments: dict,
        structured: dict,
        failed: bool,
        *,
        lane_root: str | None,
        conversation_id: str | None,
        sessions_seen=(),
        profile: str | None = None,
        sources_before: str | None = None,
        direct_receipt: dict | None = None,
        build_sources: str | None = None,
        worker_release: engine_api.Manifest | None = None,
    ) -> dict | None:
        return library_observe.observe_call(
            self,
            tool,
            arguments,
            structured,
            failed,
            lane_root=lane_root,
            conversation_id=conversation_id,
            sessions_seen=sessions_seen,
            profile=profile,
            sources_before=sources_before,
            direct_receipt=direct_receipt,
            build_sources=build_sources,
            worker_release=worker_release,
        )

    def describe(self, entry: dict, *, identifier: str | None = None) -> dict | None:
        root = shelf.registered_root(entry)
        if root is None:
            return None
        return shelf.describe(entry, identifier if identifier is not None else project.game_id(root), root, self.thumb)

    def library(self, *, snapshot: dict | None = None) -> list[dict]:
        listed, _ = self.library_listing(snapshot=snapshot)
        return listed

    def library_listing(
        self, *, snapshot: dict | None = None, summary: bool = False, catalog: bool = False, initial: bool = False
    ) -> tuple[list[dict], list[str]]:
        data = self.load() if snapshot is None else snapshot
        games = []
        unavailable = []
        updates = install_updates.ListingUpdates()
        entries = data["games"].items()
        slots = {"mine": FIRST_CARDS_PER_SECTION, "downloaded": FIRST_CARDS_PER_SECTION}
        if catalog:
            entries = sorted(
                entries,
                key=lambda item: project.timestamp(item[1].get("updatedAt") if isinstance(item[1], dict) else None),
                reverse=True,
            )
            if initial:
                entries = entries[:24]
        with shelf_reads.reading(summary):
            for identifier, entry in entries:
                if not project.valid_id(identifier):
                    continue
                try:
                    root = shelf.registered_root(entry)
                    if root is None:
                        continue
                    section = shelf.game_section(root) if catalog else None
                    thumb_path = self.thumb_path(identifier) if summary else None
                    described = shelf.describe(
                        entry,
                        identifier,
                        root,
                        self.thumb,
                        summary=summary,
                        updates=updates,
                        thumb_path=thumb_path,
                        defer_direct=section is not None and slots[section] == 0,
                    )
                except OSError:
                    unavailable.append(identifier)
                    continue
                if catalog:
                    actual = described["section"]
                    slots[actual] = max(0, slots[actual] - 1)
                games.append(described)
            if not catalog:
                games.sort(key=lambda g: project.timestamp(g.get("updatedAt")), reverse=True)
            shelf.mark_duplicates(games)
        return games, unavailable


def reset_places(directory: Path) -> list[Path]:
    """The library's game data. Registry.forget_games handles its separate, shared registry."""
    if directory.is_symlink():
        return []
    return [
        directory / name
        for name in ("thumbs", "saves", release.SHARE_REVIEWS, release.CONTRIBUTIONS, *install_updates.FILES)
    ]
