from __future__ import annotations

import time
from collections.abc import Sequence

from ... import player as player_server
from ...hermes import api as hermes_api, host
from ...hermes.declare import rpc
from ...system import paths
from .. import games as library, shelf
from ...build import modes
from ...game import game_card, game_id, ownership, shelf_reads, thumbnails, valid_id
from . import game_workers, jobs

logger = host.logger


def _games_dir_made():
    """The games folder, created so "Open games folder" opens it on a fresh install (a reveal of a missing
    folder does nothing). A folder that cannot be made is still named."""
    try:
        return paths.games_dir(create=True)
    except OSError:
        return paths.games_dir()


def _recover_installs(registry: library.Registry) -> list[str]:
    # A non-studio reader needs neither the installer nor its profile-owned history.
    from ...install import recover

    workers = game_workers.BrokerWorkers()
    return recover(paths.games_dir(), registry, lambda path: game_workers.hold(path, workers))


def _profile_name(identity) -> str | None:
    """Profile name from a profile identity (its plugin data directory)."""
    try:
        home = host.profile_home(identity)
    except (TypeError, IndexError):
        return None
    return home.name if home.parent.name == "profiles" else "default"


def _session_lookup(title_ids: set[str], check_ids: set[str]) -> tuple[dict[str, str], set[str] | None]:
    """Titles and session existence from the serving SDK or a profile-scoped snapshot."""
    try:
        return hermes_api.session_lookup(host.profile_home(), title_ids, check_ids)
    except Exception:
        return {}, (set() if not check_ids else None)


def _seed_library(registry: library.Registry, snapshot: dict, *, only: str | None = None) -> dict:
    """Add missing projects selected by the running broker and return the shelf snapshot."""
    attempted = False
    try:
        client, _error = host.try_connect(paths.runtime_dir())
        if client is None:
            return snapshot
        with client:
            answer = client.request({"op": "stats"})
        known = set(snapshot["games"])
        for lane in answer.get("lanes") or [] if answer.get("ok") else []:
            root = lane.get("selected_root")
            if not isinstance(root, str) or not root:
                continue
            identifier = game_id(root)
            if identifier in known or (only is not None and identifier != only):
                continue
            known.add(identifier)
            seen = [s for s in lane.get("sessions_seen") or [] if isinstance(s, str)]
            attempted = True
            registry.upsert(root, chat={"sessionId": seen[-1]} if seen else None, only_if_missing=True)
    except Exception:
        logger.debug("hermretro: seeding the library from the broker failed", exc_info=True)
    return registry.load() if attempted else snapshot


def _with_jobs(listed: list[dict], unavailable: list[str], entries: dict) -> None:
    """Give each game of the ``games`` answer its ``job`` (``jobs.for_games``), and list under ``unavailable`` a
    registered game whose folder is away while a job changes it (so a page does not take it for removed)."""
    by_game = jobs.for_games()
    for game in listed:
        game["job"] = by_game.get(game["id"])
    shown = {game["id"] for game in listed} | set(unavailable)
    for identifier in entries:
        if identifier not in shown and (by_game.get(identifier) or {}).get("state") == "running":
            unavailable.append(identifier)


def _demo_entry() -> dict:
    return dict(player_server.DEMO)


def _route_games(
    listed: list[dict], entries: dict, pending: Sequence[dict] = (), *, lookup_titles: bool = False
) -> None:
    """Resolve the page's chat links and Build conversations in the answering profile. A game without its source
    (``source`` false) has neither: no chat is ever opened for it."""
    here = host.profile_identity()
    links = [shelf.chat_link(game["chat"]) for game in listed]
    wanted = {value for link in links if link for key in ("sessionId", "conversationId") if (value := link.get(key))}
    sessions = [game["session"] for game in listed if game["session"]]
    titles, existing = _session_lookup(
        wanted if lookup_titles else set(),
        {item["storedId"] for item in [*sessions, *pending]},
    )
    owned = {}
    if wanted:
        for identifier, entry in entries.items():
            if not valid_id(identifier) or not isinstance(entry, dict):
                continue
            session = entry.get("session")
            if isinstance(session, dict) and isinstance(session.get("storedId"), str):
                for value in (session["storedId"], *library.session_aliases(session)):
                    if value in wanted:
                        owned[value] = identifier
    for item in pending:
        item.pop("profile", None)
        item["exists"] = None if existing is None else item["storedId"] in existing
    for game, chat in zip(listed, links, strict=True):
        if modes.recorded(entries.get(game["id"]) or {}, here) != modes.GUIDED:
            game["stages"] = None
        if game.get("source") is False:
            game["chat"] = game["session"] = None
            continue
        session = game["session"]
        if session:
            owner = session.pop("profile")
            session["thisProfile"] = owner in (None, here)
            session["profileName"] = _profile_name(owner) if owner else None
            session["exists"] = (
                None if existing is None or not session["thisProfile"] else session["storedId"] in existing
            )
        game["chat"] = None
        if chat and all(owned.get(chat.get(key)) in (None, game["id"]) for key in ("sessionId", "conversationId")):
            owner = chat.get("profile")
            conversation = chat.get("conversationId")
            game["chat"] = {
                "sessionId": chat["sessionId"],
                "title": titles.get(chat["sessionId"]) or titles.get(conversation),
                "conversationId": conversation,
                "profile": _profile_name(owner) if owner else None,
                "thisProfile": owner == here if owner else None,
            }


@rpc("games")
def rpc_games(ctx):
    def games(params, **_kwargs):
        try:
            registry = host.registry()
            recovery = _recover_installs(registry) if host.serves_studio(ctx) else []
            snapshot = _seed_library(registry, registry.load())
            summary = isinstance(params, dict) and params.get("summary") is True
            catalog = summary and params.get("catalog") is True
            # Bound first paint before upgrading hundreds of legacy folders. Keep the full
            # registry for chat ownership, but never report unseen jobs as missing games.
            initial = catalog and params.get("initial") is True and len(snapshot["games"]) > 64
            listed, unavailable = registry.library_listing(
                snapshot=snapshot, summary=summary, catalog=catalog, initial=initial
            )
            _with_jobs(listed, unavailable, {} if initial else snapshot["games"])
            pending = registry.pending(host.profile_identity(), snapshot=snapshot)
            _route_games(listed, snapshot["games"], pending, lookup_titles=True)
            for game in listed:
                game.pop("updatedAt", None)
            # The built-in demo cartridge is not part of the library (the Games shelf stays the user's own
            # games); the Emulator page plays it when there is nothing else to play.
            return {
                "ok": True,
                "games": listed,
                **({"partial": True} if initial else {}),
                "unavailable": unavailable,
                "pending": pending,
                "demo": _demo_entry(),
                "gamesDir": str(_games_dir_made()),
                "recoveryFolders": recovery,
                "device": {"hardwareEnabled": bool(ctx.get_config("hardware_enabled", False))},
            }
        except Exception as error:
            logger.exception("hermretro games failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}", "games": [], "demo": _demo_entry()}

    return games


@rpc("game_build_status")
def rpc_game_build_status(ctx):
    """Read one game's build artifacts and chat link for an emulator."""

    def game_build_status(params, **_kwargs):
        identifier = params.get("id") if isinstance(params, dict) else None
        if not valid_id(identifier):
            return {"ok": False, "code": "INVALID", "error": "A game id is required."}
        summary = params.get("summary") is True
        missing = {"ok": False, "code": "NO_GAME", "error": "Unknown game.", **({"summary": True} if summary else {})}
        try:
            registry = host.registry()
            snapshot = registry.load()
            entries = snapshot["games"]
            job = jobs.for_games().get(identifier) if summary else None
            root = shelf.registered_root(entries[identifier]) if identifier in entries else None
            if root is None:
                if (job or {}).get("state") == "running":
                    return {"ok": False, "code": "UNAVAILABLE", "error": "The game is being changed."}
                # Emulator can reopen before the shelf. Keep both can leave even the old library ID absent.
                if host.serves_studio(ctx):
                    _recover_installs(registry)
                    snapshot = registry.load()
                if summary and identifier not in snapshot["games"]:
                    snapshot = _seed_library(registry, snapshot, only=identifier)
                entries = snapshot["games"]
                root = shelf.registered_root(entries[identifier]) if identifier in entries else None
                if root is None:
                    return missing
            entry = entries[identifier]
            last = shelf.last_build(entry)
            with shelf_reads.reading(summary):
                artifacts, built = shelf.artifacts_for(root, last, require_web_rom=True, shelf_listing=summary)
                state = shelf.build_state(root, last, artifacts, built, walk=False)
                game = {
                    **shelf.game_details(entry, identifier, root, artifacts, state),
                    "install": shelf.installed_from(root, summary=summary),
                }
                if summary:
                    card = game_card.load(root, required=True)
                    title = card.get("title")
                    game["displayTitle"] = (title.strip() if isinstance(title, str) else "") or game["title"]
                    game["imageVersion"] = shelf.image_version(
                        root, registry.thumb_path(identifier), has_card=bool(card), required=True
                    ).version
                    game["job"] = job
                    game["deviceOp"] = shelf.device_op(root)
            _route_games([game], entries)
            return {
                "ok": True,
                "game": game,
                "device": {"hardwareEnabled": bool(ctx.get_config("hardware_enabled", False))},
            }
        except OSError as error:
            return {"ok": False, "code": "UNAVAILABLE", "error": str(error)}

    return game_build_status


@rpc("game_image")
def rpc_game_image(ctx):
    """Read the shelf artwork only for the requested version of a registered game."""

    def game_image(params, **_kwargs):
        params = params if isinstance(params, dict) else {}
        identifier, revision = params.get("id"), params.get("version")
        if not valid_id(identifier) or not isinstance(revision, str) or len(revision) != 24:
            return {"ok": False, "code": "INVALID", "error": "A game id and image version are required."}
        try:
            registry = host.registry()
            root = registry.registered_root(identifier)
            if root is None:
                return {"ok": False, "code": "NO_GAME", "error": "Unknown game."}
            thumb_path = registry.thumb_path(identifier)
            with shelf_reads.reading():
                before = shelf.image_version(
                    root, thumb_path, has_card=bool(game_card.load(root, required=True)), required=True
                )
                if before.version == revision:
                    cover = game_card.cover_data_url(root, required=True) if before.cover else None
                    thumb = cover or (
                        thumbnails.read_thumbnail(thumb_path, required=True) if before.thumbnail else None
                    )
                    after = shelf.image_version(
                        root, thumb_path, has_card=bool(game_card.load(root, required=True)), required=True
                    )
                    if after == before:
                        return {"ok": True, "thumb": thumb, "cover": bool(cover)}
            return {"ok": False, "code": "CHANGED", "error": "The game's artwork changed."}
        except OSError as error:
            return {"ok": False, "code": "UNAVAILABLE", "error": str(error)}

    return game_image


@rpc("game_thumb")
def rpc_game_thumb(ctx):
    def game_thumb(params, **_kwargs):
        try:
            params = params or {}
            identifier = str(params.get("id") or "")
            if host.game_root(identifier) is None:
                return {"ok": False, "error": "Unknown game."}
            png = thumbnails.decode_png(params.get("png"), thumbnails.MAX_THUMB_BYTES)
            host.registry().save_thumb(identifier, png)
            return {"ok": True}
        except ValueError as error:
            return {"ok": False, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro game_thumb failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return game_thumb


@rpc("presentations")
def rpc_presentations(ctx):
    """Games the agent presented (``chromatic_present_game``) after ``since`` (seconds), for a desktop
    that did not hear the tool complete. ``now`` is the backend's clock for the next ``since``."""

    def presentations(params, **_kwargs):
        try:
            if (params or {}).get("cursorOnly") is True:
                return {"ok": True, "now": time.time(), "presentations": []}
            since = (params or {}).get("since")
            since = float(since) if isinstance(since, (int, float)) and not isinstance(since, bool) else None
            here = host.profile_identity()
            listed = []
            registry = host.registry()
            snapshot = registry.load()
            for item in registry.presentations(since, snapshot=snapshot)[-20:]:
                owner = item.get("profile")
                ids = [value for value in (item.get("sessionId"), item.get("conversationId")) if value]
                kind, bound = registry.binding_for(owner, ids, snapshot=snapshot) if ids else (None, None)
                shown = {
                    "gameId": item["gameId"],
                    "title": item.get("title"),
                    "t": item["t"],
                    "note": item.get("note"),
                    "profile": _profile_name(owner) if owner else None,
                    "thisProfile": owner == here if owner else None,
                }
                entry = registry.get(item["gameId"], snapshot=snapshot)
                game_root = shelf.registered_root(entry) if entry is not None else None
                if game_root is not None and ownership.chat_allowed(game_root):
                    shown["sessionId"] = item.get("sessionId")
                    shown["conversationId"] = item.get("conversationId")
                    shown["buildConversation"] = kind == "game" and bound.get("id") == item["gameId"]
                listed.append(shown)
            return {"ok": True, "now": time.time(), "presentations": listed}
        except Exception as error:
            logger.exception("hermretro presentations failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}", "presentations": []}

    return presentations
