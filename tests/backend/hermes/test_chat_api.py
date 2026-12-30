from contextlib import chdir, closing
import os
import json
import sqlite3
import subprocess
import sys
import time
import types
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import api, api_chats
from tests.support import fake_command, fake_install, isolated_home


class FakeStore:
    """A profile's store: ``rows`` the session ids, ``walk`` each id's delete targets, ``pending`` the ids with
    unfinished work."""

    def __init__(self, rows, walk, pending=(), broken=False):
        self.rows, self.walk, self.unfinished, self.broken = (
            set(rows),
            walk,
            set(pending),
            broken,
        )

    def exists(self, identifier):
        return identifier in self.rows

    def targets(self, identifier):
        return self.walk[identifier]

    def pending(self, identifier):
        return identifier in self.unfinished

    def __enter__(self):
        if self.broken:
            raise OSError("database is locked")
        return self

    def __exit__(self, *_exc):
        return False


class ChatFootprints(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.profile = self.home.base / "profile"
        self.profile.mkdir(parents=True, exist_ok=True)
        with (
            closing(sqlite3.connect(self.profile / "state.db")) as store,
            store,
        ):  # Hermes's two transcript guards
            store.execute("CREATE TABLE session_turn_leases (conversation_id TEXT, holder TEXT, expires_at REAL)")
            store.execute("CREATE TABLE compression_locks (session_id TEXT, holder TEXT, expires_at REAL)")

    def guard(self, table, identifier, expires_in):
        with closing(sqlite3.connect(self.profile / "state.db")) as store, store:
            store.execute(
                f"INSERT INTO {table} VALUES (?, 'pid=1:turn=a', ?)",
                (identifier, time.time() + expires_in),
            )

    def read(self, store, ids):
        with mock.patch.object(api_chats, "_history_reader", return_value=store):
            return api.chat_footprints(self.profile, ids)

    def history(self):
        db = self.enterContext(closing(sqlite3.connect(self.profile / "state.db")))
        db.executescript("""
            CREATE TABLE sessions(id TEXT PRIMARY KEY, parent_session_id TEXT, end_reason TEXT,
              source TEXT, user_id TEXT, session_key TEXT, chat_id TEXT, model_config TEXT);
            CREATE TABLE state_meta(key TEXT, value TEXT);
            CREATE TABLE session_admissions(target_session_id TEXT, status TEXT);
            CREATE TABLE worker_executions(session_id TEXT, status TEXT);
        """)
        return db

    def test_pending_reads_are_shared_only_within_one_snapshot(self):
        db = self.history()
        db.executescript("""
            PRAGMA journal_mode=WAL;
            INSERT INTO sessions(id,parent_session_id,end_reason) VALUES
                ('first',NULL,'compression'), ('second','first',NULL), ('other',NULL,NULL);
            INSERT INTO session_admissions VALUES ('first','terminal');
            INSERT INTO worker_executions VALUES ('second','terminal');
        """)
        connect = sqlite3.connect
        statements = []

        def traced(*args, **kwargs):
            reader = connect(*args, **kwargs)
            reader.set_trace_callback(statements.append)
            return reader

        def ids_during(update):
            yield "first"
            with db:
                db.execute(update)
            yield "second"
            yield "other"

        for update, busy in [
            ("UPDATE session_admissions SET status='queued'", False),
            ("UPDATE session_admissions SET status='terminal'", True),
            ("UPDATE worker_executions SET status='running'", False),
            ("UPDATE worker_executions SET status='terminal'", True),
        ]:
            with self.subTest(update=update), mock.patch.object(sqlite3, "connect", traced):
                statements.clear()
                found = api.chat_footprints(self.profile, ids_during(update))
                self.assertEqual(found["first"], {"targets": ["first", "second"], "busy": busy})
                self.assertEqual(found["second"], {"targets": ["second", "first"], "busy": busy})
                self.assertEqual(found["other"], {"targets": ["other"], "busy": False})
                self.assertEqual(sum("FROM session_admissions" in sql for sql in statements), 3)
                self.assertEqual(api.chat_footprints(self.profile, ["first"])["first"]["busy"], not busy)

    def test_real_lineage_links_resets_and_delegates_but_never_forks_or_other_owners(
        self,
    ):
        with self.history() as db:
            db.execute("INSERT INTO worker_executions VALUES ('delegate', 'started')")
            for sid, parent, reason, marker in [
                ("first", None, "compression", {}),
                ("second", "first", "session_reset", {}),
                ("third", "second", None, {"_reset_from": "second"}),
                ("fork", "first", None, {"_branched_from": "first"}),
                ("delegate", "third", None, {"_delegate_from": "third"}),
            ]:
                db.execute(
                    "INSERT INTO sessions VALUES (?,?,?,'cli','me',NULL,NULL,?)",
                    (sid, parent, reason, json.dumps(marker)),
                )
            policy = {
                "session_id": "first",
                "lineage": ["first", "second", "third"],
                "entry": {"session_id": "third"},
            }
            db.execute(
                "INSERT INTO state_meta VALUES ('gateway.local_policy.v1:first',?)",
                (json.dumps(policy),),
            )
            db.commit()
            review = api.chat_footprints(self.profile, ["third", "fork"])
            self.assertCountEqual(review["third"]["targets"], ["first", "second", "third", "delegate"])
            self.assertTrue(review["third"]["busy"])
            self.assertEqual(review["fork"], {"targets": ["fork"], "busy": False})
            db.execute("UPDATE worker_executions SET status='terminal'")
            db.commit()
            self.assertFalse(api.chat_footprints(self.profile, ["first"])["first"]["busy"])
            for child in ("second", "third", "delegate"):
                with self.subTest(child=child):
                    db.execute("UPDATE sessions SET user_id='me'")
                    db.execute("UPDATE sessions SET user_id='someone' WHERE id=?", (child,))
                    db.commit()
                    self.assertIsNone(api.chat_footprints(self.profile, ["first"]))

    def test_each_id_with_what_its_delete_takes(self):
        walk = {"root": ["root", "continued", "delegate"], "lone": ["lone"]}
        found = self.read(FakeStore({"root", "continued", "delegate", "lone"}, walk), ["root", "lone"])
        self.assertEqual(found["root"], {"targets": ["root", "continued", "delegate"], "busy": False})
        self.assertEqual(found["lone"], {"targets": ["lone"], "busy": False})

    def test_unverifiable_targets_never_authorize_a_delete(self):
        for targets in ([], ["other"], ["root", None], ["root", ""]):
            with self.subTest(targets=targets):
                self.assertIsNone(self.read(FakeStore({"root"}, {"root": targets}), ["root"]))

    def test_linked_or_replaced_database_invalidates_review(self):
        database = self.profile / "state.db"
        store = FakeStore({"root"}, {"root": ["root"]})
        original = database.lstat()
        elsewhere = self.home.base / "other.db"
        elsewhere.touch()
        with mock.patch.object(Path, "lstat", side_effect=[original, elsewhere.lstat()]):
            self.assertIsNone(self.read(store, ["root"]))
        database.rename(self.profile / "owned.db")
        database.symlink_to(self.profile / "owned.db")
        self.assertIsNone(self.read(store, ["root"]))

    def test_work_on_any_target_makes_it_busy(self):
        walk = {"root": ["root", "delegate"]}
        found = self.read(FakeStore({"root", "delegate"}, walk, pending={"delegate"}), ["root"])
        self.assertTrue(found["root"]["busy"])

    def test_a_live_turn_lease_or_compression_lock_makes_it_busy(self):
        walk = {"root": ["root", "continued"], "lone": ["lone"]}
        store = FakeStore({"root", "continued", "lone"}, walk)
        self.guard("session_turn_leases", "root", 300)  # a turn outside the ledger: keyed by its lineage root
        self.guard("compression_locks", "lone", 300)  # a compression between turns
        found = self.read(store, ["root", "lone"])
        self.assertTrue(found["root"]["busy"])
        self.assertTrue(found["lone"]["busy"])

    def test_an_expired_guard_is_not_busy(self):
        self.guard("session_turn_leases", "root", -1)
        self.guard("compression_locks", "root", -1)
        self.assertFalse(self.read(FakeStore({"root"}, {"root": ["root"]}), ["root"])["root"]["busy"])

    def test_guards_that_cannot_be_read_are_none(self):
        (self.profile / "state.db").unlink()
        (self.profile / "state.db").write_bytes(b"")  # a store without the guard tables
        self.assertIsNone(self.read(FakeStore({"root"}, {"root": ["root"]}), ["root"]))

    def test_missing_schema_is_unknown(self):
        self.assertIsNone(api.chat_footprints(self.profile, ["root"]))

    def test_an_id_not_in_the_store_is_absent(self):
        self.assertEqual(self.read(FakeStore(set(), {}), ["gone"]), {"gone": {"absent": True}})

    def test_a_store_that_cannot_be_read_is_none(self):
        self.assertIsNone(self.read(FakeStore({"root"}, {"root": ["root"]}, broken=True), ["root"]))

    def test_a_profile_without_a_store_has_no_chats(self):
        (self.profile / "state.db").unlink()
        self.assertEqual(api.chat_footprints(self.profile, ["a"]), {"a": {"absent": True}})

    def test_a_store_that_cannot_be_looked_at_or_is_not_a_file_proves_nothing(self):
        with mock.patch.object(Path, "lstat", side_effect=PermissionError):
            self.assertIsNone(api.chat_footprints(self.profile, ["a"]))
        (self.profile / "state.db").unlink()
        (self.profile / "state.db").mkdir()
        self.assertIsNone(api.chat_footprints(self.profile, ["a"]))


def segment(calls, usd, status="estimated", tokens=1):
    """One session's stored totals, as Hermes's reader answers them."""
    return types.SimpleNamespace(
        input_tokens=tokens,
        output_tokens=2 * tokens,
        cache_read_tokens=3 * tokens,
        cache_write_tokens=4 * tokens,
        reasoning_tokens=5 * tokens,
        api_call_count=calls,
        estimated_cost_usd=usd,
        cost_status=status,
    )


class ChatUsage(unittest.TestCase):
    """What a chat has spent so far, read with Hermes's own reader (a fake one here)."""

    def setUp(self):
        self.home = isolated_home(self)
        self.profile = self.home.base / "profile"
        self.profile.mkdir(parents=True, exist_ok=True)
        (self.profile / "state.db").write_bytes(b"")

    def read(self, rows, chain=None, broken=False):
        """``rows`` the sessions by id; ``chain`` each id's compression chain forward (the id alone by default)."""
        store = FakeStore(set(), {}, broken=broken)
        store.rows = rows
        store.segment = rows.get
        store.chain = lambda identifier: (chain or {}).get(identifier, (identifier,))
        with mock.patch.object(api_chats, "_history_reader", return_value=store):
            return api.chat_usage(self.profile, "run")

    def test_its_tokens_calls_and_cost(self):
        self.assertEqual(
            self.read({"run": segment(6, 0.25)}),
            {
                "tokens": {
                    "input": 1,
                    "output": 2,
                    "cache_read": 3,
                    "cache_write": 4,
                    "reasoning": 5,
                },
                "calls": 6,
                "cost": {"usd": 0.25, "status": "estimated"},
            },
        )

    def test_the_sessions_hermes_continued_it_in_after_a_compaction_count_too(self):
        rows = {
            "run": segment(6, 0.25),
            "continued": segment(4, 0.5, tokens=10),
            "stale": segment(99, 9.0),
        }
        usage = self.read(rows, chain={"run": ("run", "continued")})
        self.assertEqual(
            (usage["calls"], usage["cost"]["usd"], usage["tokens"]["input"]),
            (10, 0.75, 11),
        )

    def test_a_missing_or_repeated_segment_cannot_give_a_reliable_total(self):
        for chain in ((), ("other",), ("run", "missing"), ("run", "run")):
            with self.subTest(chain=chain):
                self.assertIsNone(self.read({"run": segment(3, 0.25)}, chain={"run": chain}))

    def test_a_cost_hermes_could_not_price_is_not_known_and_a_priced_zero_is_zero(self):
        self.assertEqual(
            self.read({"run": segment(2, 0.0, status="unknown")})["cost"],
            {"usd": None, "status": "unknown"},
        )
        rows = {"run": segment(2, 0.25), "continued": segment(1, 0.0, status="unknown")}
        self.assertEqual(
            self.read(rows, chain={"run": ("run", "continued")})["cost"],
            {"usd": None, "status": "unknown"},
        )
        self.assertEqual(
            self.read({"run": segment(2, 0.0, status="included")})["cost"],
            {"usd": 0.0, "status": "included"},
        )

    def test_a_cost_not_reported_yet_is_not_known_and_a_new_continuation_leaves_the_cost_so_far(
        self,
    ):
        self.assertEqual(
            self.read({"run": segment(0, None, status=None)})["cost"],
            {"usd": None, "status": None},
        )
        rows = {"run": segment(3, 0.4), "continued": segment(0, None, status=None)}
        self.assertEqual(
            self.read(rows, chain={"run": ("run", "continued")})["cost"],
            {"usd": 0.4, "status": "estimated"},
        )

    def test_a_chat_not_in_the_store_is_none(self):
        self.assertIsNone(self.read({}))

    def test_a_store_that_cannot_be_read_is_none(self):
        self.assertIsNone(self.read({"run": segment(1, 0.1)}, broken=True))

    def test_missing_schema_is_unknown(self):
        self.assertIsNone(api.chat_usage(self.profile, "run"))

    def test_a_profile_without_a_store_is_none(self):
        (self.profile / "state.db").unlink()
        self.assertIsNone(api.chat_usage(self.profile, "run"))


class DeleteChat(unittest.TestCase):
    def setUp(self):
        self.root = isolated_home(self).base
        fake_install(self, self.root / "install")

    def test_only_staged_enable_opts_out_of_unrelated_installs(self):
        key = "HERMES_DISABLE_LAZY_INSTALLS"
        enable = ("plugins", "enable", "hermretro")
        with mock.patch.dict(os.environ, {key: "0"}), mock.patch.object(subprocess, "run") as run:
            for name, args, expected in (
                (".hermretro-new", enable, "1"),
                ("hermretro", enable, "0"),
                (".hermretro-new", ("plugins", "enable", "other"), "0"),
                (".hermretro-new", ("config", "get", "key"), "0"),
            ):
                api.run_profile_command(self.root / "profiles" / name, *args)
                self.assertEqual(run.call_args.kwargs["env"][key], expected)
                self.assertEqual(os.environ[key], "0")

    def test_a_command_runs_the_serving_hermes_that_its_python_cannot_import(self):
        for folder in ("work", "inherited"):
            fake_command(self.root / folder, f"raise SystemExit('the {folder} folder was imported')")
        self.enterContext(chdir(self.root / "work"))
        inherited = {"PYTHONPATH": str(self.root / "inherited"), "PYTHONIOENCODING": "utf-16-le"}
        with mock.patch.dict(os.environ, inherited):
            done = api.run_profile_command(self.root / "profiles" / "studio", "config", "get", "key")
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(json.loads(done.stdout), [["config", "get", "key"], str(self.root / "profiles" / "studio")])

    def test_default_profile_delete_cannot_follow_a_saved_active_profile(self):
        parent = {
            "HERMES_HOME": str(self.root / "profiles" / "other"),
            "HERMES_YOLO_MODE": "1",
            "HERMES_SESSION_ID": "stale",
            "HERMES_TUI_GATEWAY_URL": "ws://other",
        }
        with (
            mock.patch.dict(os.environ, parent),
            mock.patch.object(api_chats.subprocess, "run") as run,
        ):
            run.return_value.returncode = 0
            api.delete_chat(self.root, "s")
        options = run.call_args.kwargs
        env = options["env"]
        self.assertEqual(env["HERMES_HOME"], str(self.root))
        self.assertEqual(env["HERMES_GATEWAY_PROFILE_PIN"], "1")
        self.assertEqual(set(parent).intersection(env), {"HERMES_HOME"})
        self.assertEqual(options["stdin"], subprocess.DEVNULL)
        self.assertEqual(options["timeout"], 180)

    def test_hermes_deletes_the_exact_id_in_its_profile(self):
        done = subprocess.CompletedProcess([], 0, "", "")
        with mock.patch.object(api_chats.subprocess, "run", return_value=done) as ran:
            api.delete_chat(Path("/profiles/hermretro"), "20260101_abc")
        command = ran.call_args.args[0]
        self.assertEqual(command[:4], [sys.executable, "-sP", "-m", "hermes_cli.main"])
        self.assertEqual(command[4:], ["sessions", "delete", "20260101_abc", "--yes"])
        self.assertEqual(ran.call_args.kwargs["env"]["HERMES_HOME"], "/profiles/hermretro")

    def test_a_refusal_is_an_error_with_what_hermes_said(self):
        done = subprocess.CompletedProcess([], 1, "", "Session is busy\n")
        with mock.patch.object(api_chats.subprocess, "run", return_value=done):
            with self.assertRaises(api.ChatDeleteError) as refused:
                api.delete_chat(Path("/profiles/hermretro"), "s")
        self.assertIn("busy", str(refused.exception))


class SDKLookup(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).base
        self.db = self.home / "state.db"
        self.db.touch()
        self.get = mock.Mock()
        self.services = types.SimpleNamespace(profile_home=self.home, sessions=types.SimpleNamespace(get=self.get))
        self.enterContext(mock.patch.object(api, "_services", self.services))

    def test_exact_ids_once_across_both_sets(self):
        self.get.side_effect = lambda key: None if key == "gone" else types.SimpleNamespace(session_id=key, title=key)
        result = api.session_lookup(self.home, {"a", "b"}, {"a", "c", "gone"})
        self.assertEqual(result, ({"a": "a", "b": "b"}, {"a", "c"}))
        self.assertEqual(self.get.call_count, 4)

    def test_incomplete_or_wrong_answers_never_report_absence(self):
        for error in (RuntimeError(), types.SimpleNamespace(session_id="other", title="wrong")):
            self.get.side_effect = [None, error]
            self.assertEqual(api.session_lookup(self.home, {"b"}, {"a"}), ({}, None))

    def test_linked_and_missing_stores_are_unavailable(self):
        for folder in ("missing", "linked"):
            home = self.home / folder
            home.mkdir()
            if folder == "linked":
                (home / "state.db").symlink_to(self.db)
            self.services.profile_home = home
            self.assertEqual(api.session_lookup(home, set(), {"a"}), ({}, None))
        self.get.assert_not_called()

    def test_bulk_foreign_and_older_readers_use_the_requested_snapshot(self):
        with closing(sqlite3.connect(self.db)) as connection:
            connection.executescript("CREATE TABLE sessions(id, title); INSERT INTO sessions VALUES ('0', 'Game');")
        for size, profile, sessions in (
            (9, self.home, self.services.sessions),
            (1, self.home / "other", self.services.sessions),
            (1, self.home, object()),
        ):
            self.services.profile_home, self.services.sessions = profile, sessions
            ids = {str(i) for i in range(size)}
            self.assertEqual(api.session_lookup(self.home, ids, ids), ({"0": "Game"}, {"0"}))
        self.get.assert_not_called()


class SDKDeletion(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).base
        self.services = mock.Mock(profile_home=self.home)
        self.enterContext(mock.patch.object(api, "_services", self.services))
        self.cli = self.enterContext(mock.patch.object(api, "_delete_with_cli"))

    def test_only_the_serving_profile_can_use_the_session_service(self):
        self.services.sessions.delete.return_value = ("chat", "child")
        api.delete_chat(self.home, "chat")
        other = self.home / "profiles/other"
        api.delete_chat(other, "chat")
        self.services.sessions.delete.assert_called_once_with("chat")
        self.cli.assert_called_once_with(other, "chat")

    def test_linked_database_protects_both_deletion_paths(self):
        (self.home / "state.db").symlink_to(self.home / "other.db")
        for profile in (self.home, self.home / "other"):
            self.services.profile_home = profile
            with self.assertRaises(api.ChatDeleteError):
                api.delete_chat(self.home, "chat")
        self.services.sessions.delete.assert_not_called()
        self.cli.assert_not_called()

    def test_busy_ambiguous_or_missing_never_retries(self):
        self.services.sessions.delete.side_effect = [
            PermissionError("busy"),
            TimeoutError(),
            (),
            ("other",),
            "chat-prefix",
            None,
        ]
        for _ in range(6):
            with self.assertRaises(api.ChatDeleteError):
                api.delete_chat(self.home, "chat")
        self.cli.assert_not_called()
