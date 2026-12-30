"""Read-only profile history projections. Only Hermes may delete sessions."""

from __future__ import annotations

import contextlib
import json
import itertools
import os
import sqlite3
import stat
import subprocess
import sys
import time
from functools import cache
from pathlib import Path
from types import SimpleNamespace

# A maintenance command has no chat, approval channel or launch-time consent of its own.
_CHAT_ENV = {
    "HERMES_YOLO_MODE",
    "HERMES_ACP_AUTO_APPROVE",
    "HERMES_IGNORE_RULES",
    "HERMES_ACCEPT_HOOKS",
    "HERMES_INTERACTIVE",
    "HERMES_NONINTERACTIVE",
    "HERMES_EXEC_ASK",
    "HERMES_GATEWAY_SESSION",
    "HERMES_CRON_SESSION",
    "HERMES_SINGLE_QUERY_SESSION",
    "HERMES_TUI_GATEWAY_URL",
    "HERMES_PROFILE",
    "HERMES_PROFILE_NAME",
}


def run_profile_command(profile_home: Path, *arguments: str, timeout: float = 180) -> subprocess.CompletedProcess[str]:
    """Run the local Hermes CLI in the requested profile, even with a different saved active profile."""
    import hermes_sdk

    env = {
        key: value
        for key, value in os.environ.items()
        if key not in _CHAT_ENV and not key.startswith(("HERMES_SESSION_", "PYTHON"))
    }
    # A named profile is already pinned by its path. A root home needs the pin to skip active_profile.
    env.update(HERMES_HOME=str(profile_home), HERMES_GATEWAY_PROFILE_PIN="1")
    # The new private studio needs only its linked plugin. Let Hermes perform its
    # normal enable and consent checks without starting unrelated default downloads.
    if arguments == ("plugins", "enable", "hermretro") and profile_home.name.startswith(".hermretro-"):
        env["HERMES_DISABLE_LAZY_INSTALLS"] = "1"
    # A shell launcher can belong to another Hermes release. Stay in the serving one, which its
    # Python finds only by path, and keep the working directory out of Python imports.
    env["PYTHONPATH"] = str(Path(hermes_sdk.__file__).parents[1])
    command = [sys.executable, "-sP", "-m", "hermes_cli.main"]
    return subprocess.run(
        [*command, *arguments],
        env=env,
        stdin=subprocess.DEVNULL,
        capture_output=True,
        text=True,
        timeout=timeout,
    )


def _open_state_db_ro(profile_home: Path, *, reject_symlink: bool = False) -> sqlite3.Connection | None:
    """Open a profile's ``state.db`` read-only via proper file URI, or None when absent."""
    database = Path(profile_home) / "state.db"
    if reject_symlink:
        try:
            mode = database.lstat().st_mode
        except FileNotFoundError:
            return None
        except OSError as error:
            raise sqlite3.DatabaseError(str(error)) from error
        if stat.S_ISLNK(mode):
            raise sqlite3.DatabaseError("its session database is a link to another")
        if not stat.S_ISREG(mode):
            raise sqlite3.DatabaseError("its session database is not a regular file")
    elif not database.is_file():
        return None
    return sqlite3.connect(f"{database.as_uri()}?mode=ro", uri=True, timeout=1.0)


def session_lookup(
    profile_home: Path, title_ids: set[str], check_ids: set[str]
) -> tuple[dict[str, str], set[str] | None]:
    """Read chat titles and session existence in a single read-only query of ``state.db``."""
    all_ids = title_ids | check_ids
    if not all_ids:
        return {}, set()
    try:
        connection = _open_state_db_ro(profile_home)
        if connection is None:
            return {}, (set() if not check_ids else None)
        with contextlib.closing(connection):
            marks = ",".join("?" * len(all_ids))
            rows = connection.execute(
                f"SELECT id, title FROM sessions WHERE id IN ({marks})", sorted(all_ids)
            ).fetchall()
        titles = {row[0]: row[1] for row in rows if row[0] in title_ids and row[1]}
        existing = {row[0] for row in rows if row[0] in check_ids}
        return titles, existing
    except Exception:
        return {}, (set() if not check_ids else None)


def lineage_tool_messages(profile_home: Path, stored: str, tool_call_ids: set[str]) -> list[tuple]:
    """Tool message rows ``(tool_call_id, timestamp, tool_name, content_prefix)`` across a session's lineage."""
    if not tool_call_ids:
        return []
    try:
        connection = _open_state_db_ro(profile_home)
        if connection is None:
            return []
        with contextlib.closing(connection):
            return list(
                connection.execute(
                    """
                    WITH RECURSIVE lineage(id) AS (
                        SELECT ?
                        UNION
                        SELECT s.id FROM sessions AS s JOIN lineage AS l ON s.parent_session_id = l.id
                    )
                    SELECT m.tool_call_id, m.timestamp, m.tool_name, substr(m.content, 1, 8192)
                    FROM lineage AS l JOIN messages AS m ON m.session_id = l.id
                    WHERE m.role = 'tool' AND m.tool_call_id IN (SELECT value FROM json_each(?))
                    """,
                    (stored, json.dumps(sorted(tool_call_ids))),
                )
            )
    except sqlite3.Error:
        return []


def root_chat_ids(profile_home: Path) -> list[str]:
    """Top-level session IDs in ``profile_home``; raises ``ChatStoreError`` if symlinked or unreadable."""
    try:
        connection = _open_state_db_ro(profile_home, reject_symlink=True)
        if connection is None:
            return []
        with contextlib.closing(connection):
            return [row[0] for row in connection.execute("SELECT id FROM sessions WHERE parent_session_id IS NULL")]
    except sqlite3.Error as error:
        raise ChatStoreError(str(error)) from error


def listed_chat_count(profile_home: Path) -> int:
    """Count of conversations and forks as Hermes lists them; raises ``ChatStoreError`` if symlinked/unreadable."""
    try:
        connection = _open_state_db_ro(profile_home, reject_symlink=True)
        if connection is None:
            return 0
        with contextlib.closing(connection):
            query = (
                "SELECT COUNT(*) FROM sessions WHERE parent_session_id IS NULL OR model_config LIKE '%_branched_from%'"
            )
            return connection.execute(query).fetchone()[0]
    except sqlite3.Error as error:
        raise ChatStoreError(str(error)) from error


def all_session_ids(profile_home: Path) -> set[str]:
    """Every session ID still in ``profile_home``'s database (chats, delegates, forks)."""
    try:
        connection = _open_state_db_ro(profile_home, reject_symlink=True)
        if connection is None:
            return set()
        with contextlib.closing(connection):
            return {row[0] for row in connection.execute("SELECT id FROM sessions")}
    except sqlite3.Error as error:
        raise ChatStoreError(str(error)) from error


class ChatDeleteError(Exception):
    """Hermes did not delete a chat (it refused: the chat is busy, or its store is not there)."""


class ChatStoreError(Exception):
    """A profile's session database could not be read or is a symlink."""


@contextlib.contextmanager
def _history_reader(database: Path):
    connection = _open_state_db_ro(database.parent, reject_symlink=True)
    if connection is None:
        raise ChatStoreError("The session database disappeared.")
    with contextlib.closing(connection):
        connection.row_factory = sqlite3.Row
        connection.execute("BEGIN")
        yield _History(connection)


class _History:
    """Project only the usage and relationships needed for a review, from one snapshot."""

    def __init__(self, connection):
        self.db = connection
        self.edges = None

    def exists(self, identifier):
        return self.db.execute("SELECT 1 FROM sessions WHERE id=?", (identifier,)).fetchone() is not None

    def segment(self, identifier):
        row = self.db.execute(
            """SELECT input_tokens, output_tokens, cache_read_tokens, cache_write_tokens, reasoning_tokens,
                      api_call_count, estimated_cost_usd, cost_status
               FROM sessions WHERE id=?""",
            (identifier,),
        ).fetchone()
        return SimpleNamespace(**row) if row else None

    def chain(self, identifier):
        # Billing follows one forward continuation, never a fork, reset or delegate.
        chain = []
        while identifier is not None:
            if identifier in chain or len(chain) >= 1000:
                raise ChatStoreError("Invalid compression chain.")
            chain.append(identifier)
            row = self.db.execute(
                """SELECT c.id FROM sessions p JOIN sessions c ON c.parent_session_id=p.id
                   WHERE p.id=? AND p.end_reason='compression' AND coalesce(c.source,'')!='tool'
                     AND json_extract(c.model_config,'$._branched_from') IS NULL
                     AND json_extract(c.model_config,'$._delegate_from') IS NULL
                     AND json_extract(c.model_config,'$._reset_from') IS NULL
                     AND (coalesce(c.created_source,'')!='subagent'
                          OR json_extract(c.model_config,'$._chat_adopted') IS NOT NULL
                          OR ((p.source='subagent' OR p.created_source='subagent'
                               OR json_extract(p.model_config,'$._delegate_from') IS NOT NULL)
                              AND json_extract(p.model_config,'$._chat_adopted') IS NULL))
                   ORDER BY CASE WHEN c.end_reason='compression' THEN 0 WHEN c.ended_at IS NULL THEN 1 ELSE 2 END,
                       max(coalesce(c.last_activity_at,0),
                           coalesce((SELECT max(timestamp) FROM messages WHERE session_id=c.id),0)) DESC,
                       c.started_at DESC, c.id DESC LIMIT 1""",
                (identifier,),
            ).fetchone()
            identifier = row[0] if row else None
        return chain

    def _relationships(self):
        # Only read relation markers. Do not fetch prompts, messages or the full model configuration.
        rows = {
            row["id"]: row
            for row in self.db.execute(
                """SELECT id,parent_session_id AS parent,end_reason,source,user_id,session_key,chat_id,
                      json_extract(model_config,'$._branched_from') AS branch,
                      json_extract(model_config,'$._delegate_from') AS delegate,
                      json_extract(model_config,'$._reset_from') AS reset
               FROM sessions"""
            )
        }
        bindings = {
            key.removeprefix("gateway.history_control.v1."): value
            for key, value in self.db.execute(
                "SELECT key,value FROM state_meta WHERE key GLOB 'gateway.history_control.v1.*'"
            )
        }
        edges = {sid: set() for sid in rows}
        uncertain = set()

        def same_owner(left, right):
            return bindings.get(left) == bindings.get(right) and all(
                rows[left][key] == rows[right][key] for key in ("user_id", "session_key", "chat_id")
            )

        for sid, row in rows.items():
            parent = row["parent"]
            if row["delegate"] is not None:
                for anchor in (parent, row["delegate"]):
                    if anchor in rows:
                        if same_owner(anchor, sid):
                            edges[anchor].add(sid)
                        else:
                            uncertain.update((anchor, sid))
            if parent not in rows or rows[parent]["end_reason"] != "compression" or row["source"] == "tool":
                continue
            if parent in (row["branch"], row["delegate"], row["reset"]):
                continue
            # Refuse an ambiguous cross-owner edge. Never authorize an extra
            # standalone delete on the strength of a parent pointer alone.
            if not same_owner(parent, sid):
                uncertain.update((sid, parent))
                continue
            edges[parent].add(sid)
            edges[sid].add(parent)
        prefix = "gateway.local_policy.v1:"
        for key, value in self.db.execute("SELECT key,value FROM state_meta WHERE key GLOB ?", (prefix + "*",)):
            policy = json.loads(value)
            owner = key[len(prefix) :]
            members = policy.get("lineage", [owner])
            if not isinstance(members, list) or not members or len(set(members)) != len(members):
                raise ChatStoreError("Invalid local history.")
            if owner not in rows or not all(sid in rows for sid in members):
                uncertain.update(members)
                uncertain.add(owner)
                continue
            if policy["session_id"] != owner or members[0] != owner or members[-1] != policy["entry"]["session_id"]:
                uncertain.update([owner, *members])
                continue
            for parent, child in itertools.pairwise(members):
                reset = rows[parent]["end_reason"] == "session_reset" and rows[child]["reset"] == parent
                if (
                    rows[child]["parent"] != parent
                    or not same_owner(parent, child)
                    or not (reset or child in edges[parent])
                ):
                    uncertain.update(members)
                    break
                edges[parent].add(child)
                edges[child].add(parent)
        return edges, uncertain

    def targets(self, identifier):
        if self.edges is None:
            self.edges, self.uncertain = self._relationships()
        found, todo = set(), [identifier]
        while todo:
            current = todo.pop()
            if current in self.uncertain:
                raise ChatStoreError("Unverified session ownership.")
            if current not in found:
                found.add(current)
                todo.extend(self.edges[current] - found)
        return [identifier, *sorted(found - {identifier})]

    def pending(self, identifier):
        return (
            self.db.execute(
                """SELECT 1 FROM session_admissions WHERE target_session_id=? AND status!='terminal'
               UNION ALL SELECT 1 FROM worker_executions WHERE session_id=? AND status!='terminal' LIMIT 1""",
                (identifier, identifier),
            ).fetchone()
            is not None
        )


def chat_footprints(profile_home: Path, ids) -> dict[str, dict] | None:
    """``busy``: whether any row Hermes's delete takes has what its idle rule (``require_idle``) refuses: an admission
    or a worker not finished, a live turn lease or compression lock. None when the store cannot be read, or is not a
    file. A profile with no store has no chats."""
    database = Path(profile_home) / "state.db"
    try:
        initial = database.lstat()
        if not stat.S_ISREG(initial.st_mode):
            return None
    except FileNotFoundError:
        return {identifier: {"absent": True} for identifier in ids}
    except OSError:
        return None
    try:
        with _history_reader(database) as reader:
            # Overlapping footprints see the same admissions and workers only within this read transaction.
            pending = cache(reader.pending)
            found = {}
            for identifier in ids:
                if not reader.exists(identifier):
                    found[identifier] = {"absent": True}
                    continue
                targets = reader.targets(identifier)
                if identifier not in targets or any(not isinstance(target, str) or not target for target in targets):
                    return None
                busy = any(pending(target) for target in targets)
                found[identifier] = {"targets": targets, "busy": busy}
        present = [footprint for footprint in found.values() if not footprint.get("absent")]
        guarded = _guarded(
            database,
            {target for footprint in present for target in footprint["targets"]},
        )
        # A profile reset or replacement during preflight invalidates the earlier read.
        if not os.path.samestat(initial, database.lstat()):
            return None
        for footprint in present:
            footprint["busy"] = footprint["busy"] or bool(guarded & set(footprint["targets"]))
        return found
    except Exception:  # a store that cannot be read makes every chat busy for the caller
        return None


TOKENS = (
    ("input", "input_tokens"),
    ("output", "output_tokens"),
    ("cache_read", "cache_read_tokens"),
    ("cache_write", "cache_write_tokens"),
    ("reasoning", "reasoning_tokens"),
)


def chat_usage(profile_home: Path, session_id: str) -> dict | None:
    """Summed over the chat's compression chain, as Hermes sums a turn's usage. A cost Hermes could not price (status
    ``unknown``: it stores 0 for it), or has not reported yet, is None."""
    database = Path(profile_home) / "state.db"
    if not database.is_file():
        return None
    try:
        with _history_reader(database) as reader:
            if not reader.exists(session_id):
                return None
            chain = reader.chain(session_id)
            if not chain or chain[0] != session_id or len(set(chain)) != len(chain):
                return None
            segments = [reader.segment(segment) for segment in chain]
    except Exception:  # numbers that cannot be read are numbers not known
        return None
    if any(segment is None for segment in segments):
        return None  # never quote partial totals for a changing chain
    statuses = [segment.cost_status for segment in segments if segment.cost_status]
    amounts = [segment.estimated_cost_usd for segment in segments if segment.estimated_cost_usd is not None]
    unpriced = "unknown" in statuses or not amounts
    return {
        "tokens": {key: sum(getattr(segment, field) or 0 for segment in segments) for key, field in TOKENS},
        "calls": sum(segment.api_call_count or 0 for segment in segments),
        "cost": {
            "usd": None if unpriced else sum(amounts),
            "status": "unknown" if "unknown" in statuses else (statuses[-1] if statuses else None),
        },
    }


def _guarded(database: Path, targets: set[str]) -> set[str]:
    """Which of ``targets`` a live turn lease (keyed by its conversation's lineage root, which a delete's targets hold)
    or compression lock holds: rows not yet expired, as ``require_idle`` reads them. Hermes's reader has no read of a
    lease without its holder, so the two tables are read here, read-only; a row whose holder died counts until it
    expires. Raises ``sqlite3.Error`` when they cannot be read."""
    if not targets:
        return set()
    marks = ",".join("?" * len(targets))
    with contextlib.closing(sqlite3.connect(f"{database.as_uri()}?mode=ro", uri=True)) as connection:
        now = time.time()
        leased = connection.execute(
            f"SELECT conversation_id FROM session_turn_leases WHERE conversation_id IN ({marks}) AND expires_at > ?",
            [*targets, now],
        ).fetchall()
        locked = connection.execute(
            f"SELECT session_id FROM compression_locks WHERE session_id IN ({marks}) AND expires_at >= ?",
            [*targets, now],
        ).fetchall()
    return {row[0] for row in (*leased, *locked)}


def delete_chat(profile_home: Path, session_id: str) -> None:
    """Under Hermes's own refusal of a busy chat, as the factory reset does."""
    try:
        done = run_profile_command(profile_home, "sessions", "delete", session_id, "--yes")
    except (OSError, subprocess.TimeoutExpired) as error:
        raise ChatDeleteError(f"Hermes could not be run ({type(error).__name__}).") from error
    if done.returncode != 0:
        tail = " ".join((done.stderr or done.stdout or "").strip().splitlines()[-2:])
        raise ChatDeleteError(tail or f"hermes sessions delete answered {done.returncode}.")
