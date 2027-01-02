"""Each binding write uses the registry lock from load through save."""

from __future__ import annotations

import re
import time
import uuid
from collections.abc import Set
from pathlib import Path

from ..system import engine_api, engines, flags, paths
from ..system.errors import CodedError
from ..game import ownership, project
from ..build import modes, plan_stages

__all__ = [
    "creation_kind",
    "first_build_delivered",
    "initial_plan",
    "kind",
    "new_game_kind",
    "plan_in",
    "standalone_workspace",
]

MAX_FORMER = 32
CHAT_KINDS = "chatKinds"
NO_SOURCE = "This game was installed without its source, so it has no chat."


def _pending_name(name) -> str | None:
    return (name.strip()[:120] or None) if isinstance(name, str) else None


class BindingError(CodedError):
    pass


def session_aliases(binding: dict) -> list[str]:
    aliases = binding.get("aliases")
    return [alias for alias in aliases if isinstance(alias, str)] if isinstance(aliases, list) else []


def _session_matches(binding, profile: str | None, wanted: Set[str]) -> bool:
    if not isinstance(binding, dict) or not isinstance(binding.get("storedId"), str):
        return False
    if profile is not None and binding.get("profile") not in (None, profile):
        return False
    known = {binding["storedId"], *session_aliases(binding)}
    return bool(known & wanted)


def initial_plan(entry: dict) -> bool | None:
    session = entry.get("session")
    return entry.get("initialPlan", session.get("plan") if isinstance(session, dict) else None)


def first_build_delivered(entry: dict) -> bool:
    """Older Build It games only recorded the latest presentation."""
    delivered = entry.get("firstBuildDelivered")
    if isinstance(delivered, bool):
        return delivered
    return project.last_delivery(entry) is not None


def chats_allowed(entry) -> bool:
    root = entry.get("projectRoot") if isinstance(entry, dict) else None
    return isinstance(root, str) and bool(root) and ownership.chat_allowed(Path(root))


def former_sessions(entry: dict) -> list[dict]:
    former = entry.get("formerSessions")
    return [item for item in former if isinstance(item, dict)] if isinstance(former, list) else []


def _let_go(entry: dict, binding: dict) -> None:
    """Keep the binding the game lets go of among its former ones, so Delete still finds its chats."""
    if not isinstance(binding.get("storedId"), str):
        return
    dropped = {
        "storedId": binding["storedId"],
        "profile": binding.get("profile"),
        "aliases": session_aliases(binding),
        "until": time.time(),
    }
    kept = [item for item in former_sessions(entry) if item.get("storedId") != dropped["storedId"]]
    entry["formerSessions"] = (kept + [dropped])[-MAX_FORMER:]


def forget_game_chats(entry: dict) -> None:
    """A first plan still owed stays owed."""
    session = entry.pop("session", None)
    if isinstance(session, dict) and session.get("plan") is True:
        entry.setdefault("initialPlan", True)
    entry.pop("formerSessions", None)
    entry.pop("chat", None)


def _takes_chat(entry: dict, chat: dict) -> bool:
    """A game with a Build conversation keeps that one: another chat that touches it (with the user's go-ahead) must
    never become the chat that finds this game later."""
    session = entry.get("session")
    if not isinstance(session, dict):
        return True
    wanted = {value for key in ("conversationId", "sessionId") if isinstance(value := chat.get(key), str)}
    return _session_matches(session, chat.get("profile"), wanted)


def _chat_follows_session(entry: dict) -> None:
    """A game just given its Build conversation links to it, unless its chat link already names that conversation
    (the shelf and the player open the linked chat)."""
    session = entry["session"]
    chat = entry.get("chat")
    if not isinstance(chat, dict) or not _takes_chat(entry, chat):
        stored = session["storedId"]
        entry["chat"] = {"conversationId": stored, "sessionId": stored, "profile": session.get("profile")}


def record_chat(entry: dict, chat: dict | None) -> None:
    if chat and _takes_chat(entry, chat) and chats_allowed(entry):
        entry["chat"] = chat


def wanted_ids(ids) -> frozenset[str]:
    return frozenset(value for value in ids if isinstance(value, str) and value)


def matched_record(data: dict, profile: str | None, wanted: frozenset[str]) -> tuple[str | None, dict | None]:
    kind, identifier, entry = _binding_in(data, profile, wanted)
    return kind, project.identified_game(identifier, entry) if kind == "game" else entry


def binding_for(registry, profile: str | None, ids, snapshot: dict | None = None) -> tuple[str | None, dict | None]:
    """What a chat is: ``("game", entry)``, ``("pending", record)`` or ``(None, None)``; read from ``snapshot`` when
    given (one read serves a whole check)."""
    wanted = wanted_ids(ids)
    if not wanted:
        return None, None
    if snapshot is not None:
        return matched_record(snapshot, profile, wanted)
    kind, bound, _ = registry.store.load_binding(profile, wanted)
    return kind, bound


def kind() -> str:
    """The workflow for a new conversation, captured once."""
    choice = engines.preferred(flags.read().engine)
    if not choice:
        raise BindingError("ENGINE_UNAVAILABLE", "Install an engine to create a game.")
    return choice


def creation_kind(tool: str, arguments: dict) -> str | None:
    """The requested format, independent of what files the worker returns."""
    if tool == "project_create":
        return "gbdk" if arguments.get("template") == "c" else "gbstudio"
    return "gbstudio" if tool == "project_create_blank" else None


def new_game_kind(pending: dict, *, creating: str | None = None) -> str:
    """Read the saved workflow independently of today's profile settings."""
    chosen = engines.recorded(pending)
    if chosen is None:
        if "engineRelease" in pending:
            raise BindingError("ENGINE_RELEASE_UNAVAILABLE", engines.RECOVERY)
        raise BindingError("ENGINE_UNKNOWN", "The saved engine does not match the project format.")
    # Only an explicit creation can refine the saved engine. Legacy bindings stay in their original format.
    if creating and pending.get("mode") in (modes.BUILD, modes.GUIDED) and "kind" in pending:
        return engines.for_creation(chosen, creating) or chosen
    return chosen


def _reserve_source(record: dict) -> None:
    """Reserve a unique source directory in this chat. Never create it just for a question."""
    choice = engines.of(engines.recorded(record))
    if record["mode"] == modes.BUILD and choice.standalone:
        # A broker can outlive the gateway and have a different default games directory.
        root = paths.games_dir().resolve() / f"ModRetro-{uuid.uuid4().hex}"
        record["sourceWorkspace"] = str(root / "src")


def standalone_workspace(record: dict | None) -> Path | None:
    """The initial, unselected C workspace. It never comes from a tool argument."""
    if not record or record.get("mode") != modes.BUILD or modes.recorded(record, record.get("profile")) != modes.BUILD:
        return None
    choice = engines.of(engines.recorded(record))
    value = record.get("sourceWorkspace")
    if not choice.standalone or not isinstance(value, str):
        return None
    source = Path(value)
    if source.name != "src" or not re.fullmatch(r"ModRetro-[0-9a-f]{32}", source.parent.name):
        return None
    try:
        return source if source.is_absolute() and source.resolve() == source else None
    except (OSError, RuntimeError, ValueError):
        return None


def _start_engine(kept, kind, pin):
    if kept:
        if pin is not None and pin != kept.get("engineRelease"):
            raise BindingError("ENGINE_MISMATCH", engines.REFUSAL)
        return engines.snapshot(new_game_kind(kept), kept)
    if pin is None:
        return engines.snapshot(kind())
    catalog = engine_api.catalog()
    release = catalog.resolve(pin)
    if not release or not any(row["pin"] == pin for row in engines.choices(flags.read().engine)):
        raise BindingError("ENGINE_UNAVAILABLE", "Choose an installed engine and try again.")
    if release.adapter != engine_api.PORTABLE:
        choice = engines.imported(pin, release.project)["engine"]
        return engines.snapshot(choice, {"engineRelease": release.pin()})
    return engines.snapshot(release.id, {"engineRelease": release.pin()})


def build_start(
    registry,
    stored: str,
    profile: str | None,
    name: str | None,
    plan: bool,
    kind,
    *,
    max_pending: int,
    engine_release=None,
) -> dict:
    if not isinstance(stored, str) or not stored or len(stored) > 256:
        raise BindingError("INVALID", "A stored session id is required.")
    with registry.locked():
        data = registry.load()
        bound, _, existing = _binding_in(data, profile, {stored})
        if bound == "game":
            raise BindingError("BOUND", "This conversation already belongs to a game.")
        if bound == "pending":
            if engine_release is not None and engine_release != existing.get("engineRelease"):
                raise BindingError("ENGINE_MISMATCH", engines.REFUSAL)
            return existing
        if plan is not None and type(plan) is not bool:
            raise BindingError("INVALID", "Choose a valid game mode.")
        kept = kept_record(data, profile, {stored})
        selection = _start_engine(kept, kind, engine_release)
        release = engines.release_for(selection)
        if plan and release and release.adapter == engine_api.PORTABLE:
            raise BindingError("INVALID", "This engine does not support Guided mode.")
        record = {
            "mode": modes.selected(plan is True),
            "storedId": stored,
            "profile": profile,
            "createdAt": time.time(),
            "name": _pending_name(name),
            "plan": plan is True,
            **selection,
        }
        _reserve_source(record)
        if plan is True:
            plan_stages.begin(record, profile)
        data["pending"][stored] = record
        _keep_newest(data["pending"], max_pending)  # an abandoned New Game should not linger forever
        registry.save(data)
        return record


def _keep_newest(records: dict, most: int) -> None:
    dated = [(key, project.timestamp(item.get("createdAt"))) for key, item in records.items() if isinstance(item, dict)]
    for key, _ in sorted(dated, key=lambda item: item[1])[:-most]:
        del records[key]


def chat_kind(registry, profile: str | None, stored: str, kind, *, max_kept: int) -> str | None:
    """What a chat with no game and no New Game record makes: the kind ``kind()`` names the first time it is asked,
    kept for that chat in ``chatKinds``. None for a chat that has a game or a New Game record."""
    # Unlocked fast path: already bound or already recorded chats never need the exclusive games.lock.
    try:
        fast = registry.load()
        if _binding_in(fast, profile, {stored})[0] is not None:
            return None
        existing = kept_record(fast, profile, {stored})
        if existing is not None:
            return new_game_kind(existing)
    except OSError:
        pass
    with registry.locked():
        data = registry.load()
        if _binding_in(data, profile, {stored})[0] is not None:
            return None
        record = kept_record(data, profile, {stored})
        if record is None:
            record = {
                "storedId": stored,
                "profile": profile,
                "createdAt": time.time(),
                "mode": modes.BUILD,
                **engines.snapshot(kind()),
                "aliases": [],
            }
            _reserve_source(record)
            kept = data.setdefault(CHAT_KINDS, {})
            kept[stored] = record
            _keep_newest(kept, max_kept)
            registry.save(data)
        return new_game_kind(record)


def kept_kind(registry, profile: str | None, ids, *, creating: str | None = None) -> str | None:
    """The kind ``chat_kind`` kept for a chat, None when it kept none."""
    record = kept_record(registry.load(), profile, {value for value in ids if isinstance(value, str) and value})
    return new_game_kind(record, creating=creating) if record else None


def kept_record(data: dict, profile: str | None, wanted: set) -> dict | None:
    kept = data.get(CHAT_KINDS)
    records = kept.values() if isinstance(kept, dict) else ()
    return next((record for record in records if _session_matches(record, profile, wanted)), None)


def build_cancel(registry, stored: str, profile: str | None) -> bool:
    with registry.locked():
        data = registry.load()
        record = data["pending"].get(stored)
        if not _session_matches(record, profile, {stored}):
            return False
        del data["pending"][stored]
        registry.save(data)
        return True


def bind(registry, identifier: str, stored: str, profile: str | None, *, replace: str | None = None) -> dict:
    if not project.valid_id(identifier) or not isinstance(stored, str) or not stored or len(stored) > 256:
        raise BindingError("INVALID", "A game id and a stored session id are required.")
    if replace is not None and (not isinstance(replace, str) or not replace or len(replace) > 256):
        raise BindingError("INVALID", "replace must be the stored session id being replaced.")
    with registry.locked():
        data = registry.load()
        entry = data["games"].get(identifier)
        if not isinstance(entry, dict):
            raise BindingError("NO_GAME", "That game is not in the library.")
        if not chats_allowed(entry):
            raise BindingError("NO_SOURCE", NO_SOURCE)
        kind, _, other = _binding_in(data, profile, {stored})
        if kind == "game" and other is not entry:
            raise BindingError("BOUND", "This conversation already belongs to another game.")
        current = entry.get("session")
        if isinstance(current, dict):
            current_id = current.get("storedId")
            if current_id != stored and replace is None:
                raise BindingError("HAS_CONVERSATION", "This game already has its own conversation.")
            if profile is not None and current.get("profile") not in (None, profile):
                raise BindingError("OTHER_PROFILE", "This game's conversation lives in another Hermes profile.")
            if current_id == stored:
                return project.identified_game(identifier, entry)
            if current_id != replace:
                raise BindingError("STALE", "This game's conversation changed since the page last looked.")
        elif replace is not None:
            raise BindingError("STALE", "This game no longer has the conversation being replaced.")
        if isinstance(current, dict):
            _let_go(entry, current)
        entry["session"] = {"storedId": stored, "profile": profile, "createdAt": time.time(), "aliases": []}
        if kind == "pending":
            _adopt(entry, other)
        elif isinstance(current, dict) and current.get("plan") is True:
            entry.setdefault("initialPlan", True)
        if entry.get("initialPlan") is True:
            entry["session"]["plan"] = True
        elif kind != "pending" and entry.get("initialPlan") is None:
            entry["session"]["edit"] = True
        mode = modes.recorded(entry, profile)
        if mode is None:
            raise BindingError("INVALID_MODE", modes.INVALID)
        selected = new_game_kind(entry)
        kept = kept_record(data, profile, {stored})
        if kept and (new_game_kind(kept) != selected or engines.release_for(kept) != engines.release_for(entry)):
            raise BindingError("ENGINE_MISMATCH", engines.REFUSAL)
        entry.update(engines.snapshot(selected, entry))
        entry["mode"] = mode
        _chat_follows_session(entry)
        data["pending"].pop(stored, None)
        registry.save(data)
        return project.identified_game(identifier, entry)


def unbind(registry, identifier: str, stored: str, profile: str | None) -> bool:
    if not project.valid_id(identifier) or not isinstance(stored, str) or not stored:
        raise BindingError("INVALID", "A game id and a stored session id are required.")
    with registry.locked():
        data = registry.load()
        entry = data["games"].get(identifier)
        current = entry.get("session") if isinstance(entry, dict) else None
        if not isinstance(current, dict):
            return False
        if profile is not None and current.get("profile") not in (None, profile):
            raise BindingError("OTHER_PROFILE", "This game's conversation lives in another Hermes profile.")
        if not _session_matches(current, profile, {stored}):
            return False
        if current.get("plan") is True:
            entry.setdefault("initialPlan", True)
        _let_go(entry, current)
        del entry["session"]
        registry.save(data)
        return True


def claim_pending(registry, identifier: str, profile: str | None, ids) -> dict | None:
    wanted = {value for value in ids if isinstance(value, str) and value}
    with registry.locked():
        data = registry.load()
        record = next((r for r in data["pending"].values() if _session_matches(r, profile, wanted)), None)
        entry = data["games"].get(identifier)
        if record is None or not isinstance(entry, dict) or isinstance(entry.get("session"), dict):
            return None
        if not chats_allowed(entry):
            return None
        _claim_new(data, entry, record)
        registry.save(data)
        return project.identified_game(identifier, entry)


def _claim_engine(entry: dict, record: dict, created: str | None) -> None:
    engine = new_game_kind(record, creating=created)
    if (
        (created and created != entry["kind"])
        or engines.of(engine).format != entry["kind"]
        or entry.get("engine", engine) != engine
        or (
            "engineRelease" in entry
            and (engines.recorded(entry) != engine or engines.release_for(record) != engines.release_for(entry))
        )
    ):
        raise BindingError("ENGINE_MISMATCH", "The project cannot be claimed by this engine.")
    entry.update(engines.snapshot(engine, record))


def _adopt(entry: dict, record: dict, created: str | None = None) -> None:
    """Both the page and broker can finish a claim. Transfer the same pair under the registry lock."""
    mode = modes.recorded(record, record.get("profile"))
    if not mode or entry.get("mode", mode) != mode:
        raise BindingError("INVALID_MODE", modes.INVALID)
    _claim_engine(entry, record, created)
    entry["mode"] = mode
    entry.setdefault("initialPlan", mode == modes.GUIDED)
    plan_stages.carry(entry, record)
    if modes.recorded(entry, record.get("profile")) != mode:
        raise BindingError("INVALID_MODE", modes.INVALID)


def _claim_new(data: dict, entry: dict, record: dict, created: str | None = None) -> None:
    _adopt(entry, record, created)
    entry["session"] = {
        "storedId": record["storedId"],
        "profile": record.get("profile"),
        "createdAt": time.time(),
        "aliases": record.get("aliases", []),
    }
    if entry["initialPlan"] is True:
        entry["session"]["plan"] = True
    _chat_follows_session(entry)
    data["pending"].pop(record["storedId"], None)


def claim_in(
    data: dict, identifier: str, profile: str | None, conversation_id, sessions_seen=(), created: str | None = None
) -> bool:
    """Claim a new project in the same locked write that adds the game. A pending chat
    never acquires an existing project merely by selecting it."""
    if not isinstance(conversation_id, str) or not conversation_id or len(conversation_id) > 256:
        return False
    wanted = {conversation_id, *(value for value in sessions_seen if isinstance(value, str) and value)}
    entry = data["games"].get(identifier)
    kind, _, record = _binding_in(data, profile, wanted)
    if kind == "game" or not isinstance(entry, dict) or isinstance(entry.get("session"), dict):
        return False
    if not chats_allowed(entry):
        return False
    if kind == "pending":
        if created:
            _claim_new(data, entry, record, created)
        return bool(created)
    kept = kept_record(data, profile, wanted)
    if created and kept:
        _claim_engine(entry, kept, created)
        entry.setdefault("mode", modes.BUILD)
    aliases = [value for value in sessions_seen if isinstance(value, str) and value and value != conversation_id]
    entry["session"] = {
        "storedId": conversation_id,
        "profile": profile,
        "createdAt": time.time(),
        "aliases": aliases[-16:],
    }
    _chat_follows_session(entry)
    return True


def forget_chats(registry, kept: set[str] | None = None) -> None:
    """Games let go of conversations that are gone (the factory reset deleted the studio's chats): a Build
    session, a chat link, a New Game conversation not yet claimed and a chat's kept kind, unless named in ``kept``
    (the session ids still there; None: none are). A first plan still owed stays owed."""
    if not registry.path.exists():
        return
    kept = kept or set()
    with registry.locked():
        data = registry.load()
        for entry in data["games"].values():
            if not isinstance(entry, dict):
                continue
            session, chat = entry.get("session"), entry.get("chat")
            if isinstance(session, dict) and not ({session.get("storedId"), *session_aliases(session)} & kept):
                if session.get("plan") is True:
                    entry.setdefault("initialPlan", True)
                del entry["session"]
            if isinstance(chat, dict) and not ({chat.get("sessionId"), chat.get("conversationId")} & kept):
                del entry["chat"]
            former = [item for item in former_sessions(entry) if {item.get("storedId"), *session_aliases(item)} & kept]
            if former:
                entry["formerSessions"] = former
            else:
                entry.pop("formerSessions", None)
        data["pending"] = {stored: value for stored, value in (data.get("pending") or {}).items() if stored in kept}
        if isinstance(data.get(CHAT_KINDS), dict):
            data[CHAT_KINDS] = {stored: value for stored, value in data[CHAT_KINDS].items() if stored in kept}
        registry.save(data)


def note_alias(registry, profile: str | None, conversation_id: str, session_id: str) -> None:
    """Every record the chat has (its game's binding or New Game record, and its kept kind, which a Games reset keeps)
    finds it under both ids."""
    if not conversation_id or not session_id or conversation_id == session_id:
        return
    with registry.locked():
        data = registry.load()
        kind, _, found = _binding_in(data, profile, {conversation_id})
        # A rotation must never turn another game's session into this game's alias.
        other = _binding_in(data, profile, {session_id})[2]
        if other is not None and other is not found:
            return
        records = [
            found.get("session") if kind == "game" else found,
            kept_record(data, profile, {conversation_id, session_id}),
        ]
        added = [_aliased(record, (conversation_id, session_id)) for record in records if isinstance(record, dict)]
        if any(added):
            registry.save(data)


def _aliased(binding: dict, ids) -> bool:
    known = {binding["storedId"], *session_aliases(binding)}
    added = [value for value in ids if value not in known]
    if added:
        binding["aliases"] = (session_aliases(binding) + added)[-16:]
    return bool(added)


def plan_in(profile: str | None, *, game: str | None = None, ids=()):
    def find(data: dict):
        bound = data["games"].get(game) if game else _binding_in(data, profile, set(ids))[2]
        return bound if bound and modes.recorded(bound, profile) == modes.GUIDED else None

    return find


def _binding_in(data: dict, profile: str | None, wanted: Set[str]) -> tuple[str | None, str | None, dict | None]:
    for identifier, entry in data["games"].items():
        if (
            project.valid_id(identifier)
            and isinstance(entry, dict)
            and _session_matches(entry.get("session"), profile, wanted)
        ):
            return "game", identifier, entry
    for record in data["pending"].values():
        if _session_matches(record, profile, wanted):
            return "pending", None, record
    return None, None, None


def pending(registry, profile: str | None = None, *, snapshot: dict | None = None) -> list[dict]:
    data = registry.load() if snapshot is None else snapshot
    listed = [
        {
            "storedId": r.get("storedId"),
            "name": _pending_name(r.get("name")),
            "createdAt": project.timestamp(r.get("createdAt"), None),
            "profile": r.get("profile"),
            "stages": plan_stages.public(r) if modes.recorded(r, r.get("profile")) == modes.GUIDED else None,
        }
        for r in data["pending"].values()
        if isinstance(r, dict)
        and isinstance(r.get("storedId"), str)
        and (profile is None or r.get("profile") in (None, profile))
    ]
    return sorted(listed, key=lambda r: project.timestamp(r.get("createdAt")))
