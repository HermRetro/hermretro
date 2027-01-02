import os
import threading
import unittest
from types import SimpleNamespace
from unittest import mock

from backend import runs
from backend.benchmark import driver, rpcs
from backend.runs import batches, kinds, store
from backend.hermes.workflow import ON_ITS_OWN, rules, unattended
from backend.system import engines, flags as experiments
from tests.backend.benchmark.driving import DONE, OPUS, SENT, SOL, Gateway
from tests.backend.benchmark.test_kinds import MAKERS
from tests.backend.library.kind_words import foreign
from tests.support import isolated_home

C_PREFIX = "Make a game.\n\n" + unattended(engines.HERMRETRO)
C_SENT = C_PREFIX + ' Create its project with chromatic_project_create, template "c". ' + rules("hermretro_engine")
ASK = {
    "request": "a" * 16,
    "prompt": {"name": None, "text": "Make a game."},
    "models": [OPUS, SOL],
    "effort": "high",
}


class Watching(Gateway):
    """Also what the broker would read as the run's kind while each run's chat is going."""

    def __init__(self, *receipts):
        super().__init__(*receipts)
        self.kinds = []

    def receipt(self, session, admission):
        self.kinds.append(runs.made_in([session]))
        return super().receipt(session, admission)


class Switch(unittest.TestCase):
    """Custom games, read once as the page starts a batch, through the run RPC and the real driver; each run's chat
    makes the game of its batch's kind."""

    def setUp(self):
        isolated_home(self)
        self.selection = self.enterContext(
            mock.patch.object(experiments, "read", return_value=experiments.Selection(("benchmark",), engines.ORIGINAL))
        )
        os.environ.pop("HERMRETRO_EVERY_PROFILE", None)
        self.ctx = SimpleNamespace(profile_name="hermretro")
        self.flip = None
        self.enterContext(mock.patch.object(rpcs, "_announce", lambda _event: None))
        self.enterContext(mock.patch.object(driver, "_complete", return_value=True))
        self.enterContext(mock.patch.object(driver, "POLL_SECONDS", 0))

    def created(self, _session):
        """As a run's chat starts: the switch flipped when the test asks, and the game made as its batch says."""
        if self.flip is not None:
            self.select(self.flip)
        batch = batches.read(batches.active()["batch"])
        run = next(run for run in batch["runs"] if run["state"] == "running")
        MAKERS[kinds.made_in(batch)](batches.game_path(batch["id"], run["folder"]).parent)

    def start(self, request="a" * 16) -> tuple[dict, Watching]:
        gateway = Watching([DONE], [DONE])
        gateway.on_created = self.created
        with mock.patch.object(rpcs, "_Gateway", lambda: gateway):
            answer = rpcs.rpc_benchmark_run_start(self.ctx)({"store": store.store_id(), **ASK, "request": request})
        self.assertTrue(answer["ok"], answer)
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark":
                thread.join(30)
        return batches.detail(answer["batch"]["id"]), gateway

    def assertMadeIn(self, kind, batch, gateway):
        self.assertEqual(batches.record(batch["id"])["engine"], kind)
        self.assertEqual(
            [chat["text"] for chat in gateway.started], [C_SENT if kind == "hermretro_engine" else SENT] * 2
        )
        self.assertEqual(set(gateway.kinds), {kind})
        self.assertEqual([run["result"]["kind"] for run in batch["runs"]], [kind, kind])
        self.assertEqual([run["state"] for run in batch["runs"]], ["finished", "finished"])

    def select(self, scratch):
        self.selection.return_value = experiments.Selection(
            ("benchmark",), "hermretro_engine" if scratch else "original_modretro"
        )

    def test_off_at_the_start_every_run_is_made_in_gb_studio(self):
        self.assertMadeIn("original_modretro", *self.start())

    def test_one_read_decides_both_benchmark_access_and_engine(self):
        self.select(True)
        self.assertMadeIn("hermretro_engine", *self.start())
        self.selection.assert_called_once_with()

    def test_flipped_while_a_batch_runs_nothing_changes_for_it_and_the_next_batch_reads_it_again(self):
        for at_start, request, again in ((False, "a" * 16, "b" * 16), (True, "c" * 16, "d" * 16)):
            with self.subTest(at_start=at_start):
                self.select(at_start)
                self.flip = not at_start
                self.assertMadeIn("hermretro_engine" if at_start else "original_modretro", *self.start(request))
                self.assertEqual(
                    self.selection.return_value.engine, "original_modretro" if at_start else "hermretro_engine"
                )
                self.flip = None
                self.assertMadeIn("original_modretro" if at_start else "hermretro_engine", *self.start(again))


class Context(unittest.TestCase):
    """What a run's chat is sent after the batch's prompt, by its batch's kind."""

    def test_modretro_runs_allow_c_scenes_and_standalone_c(self):
        for batch in ({"prompt": {"text": "Make a game."}, **engines.snapshot(engines.ORIGINAL)},):
            with self.subTest(batch=batch):
                self.assertEqual(driver.sent(batch), SENT)
                self.assertIn("native scene", driver.sent(batch))
                self.assertIn("sourcePath", driver.sent(batch))
                self.assertEqual(foreign("original_modretro", driver.sent(batch)), [])
        self.assertIn(rules("original_modretro"), driver.kind_context("original_modretro"))

    def test_a_c_runs_context_names_template_c_and_the_c_skill_and_no_gb_studio_creator(self):
        sent = driver.sent({"prompt": {"text": "Make a game."}, **engines.snapshot(engines.HERMRETRO)})
        self.assertEqual(sent, C_SENT)
        self.assertTrue(sent.startswith(C_PREFIX + " "))
        for words in (
            'chromatic_project_create, template "c"',
            "hermretro:engine-authoring",
            rules("hermretro_engine"),
        ):
            self.assertIn(words, sent)
        self.assertEqual(foreign("hermretro_engine", sent), [])
        self.assertIn("do not ask questions or wait for approval", ON_ITS_OWN)

    def test_unattended_hermretro_tests_what_the_user_asked_for(self):
        batch = {"prompt": {"text": "Observe the shoreline."}, **engines.snapshot(engines.HERMRETRO)}
        sent = driver.sent(batch)
        self.assertIn("do not ask questions or wait for approval", sent)
        self.assertIn("Use observation, input or both", sent)
        self.assertIn(rules("hermretro_engine"), sent)
        self.assertNotIn("Test controls, visuals, mechanics and recovery", sent)
        self.assertEqual(foreign("hermretro_engine", sent), [])

    def test_an_unknown_kind_cannot_author_a_game(self):
        for kind in ("rust", None, 2, "GBDK"):
            with self.subTest(kind=kind):
                batch = {"prompt": {"text": "Make a game."}, "kind": kind}
                with self.assertRaises(ValueError):
                    driver.sent(batch)


class OldBatch(unittest.TestCase):
    """A batch recorded before batches named their kind: GB Studio for its chat, the broker and recovery."""

    def setUp(self):
        self.home = isolated_home(self).home
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300, "hermretro_engine")
        self.id, self.folder = made["id"], made["runs"][0]["folder"]
        batches.update(self.id, lambda body: (body.pop("kind"), body.pop("engine")))
        batches.set_active(self.id, "bench-chat", self.folder)

    def test_missing_authoring_identity_is_refused(self):
        with self.assertRaisesRegex(ValueError, "Unknown benchmark engine"):
            driver.sent(batches.record(self.id))


class MadeIn(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300, "hermretro_engine")
        self.id = made["id"]
        batches.set_active(self.id, "bench-chat", made["runs"][0]["folder"])

    def test_a_runs_chat_by_its_batch_and_no_other_chat(self):
        self.assertEqual(runs.made_in(["", "bench-chat"]), "hermretro_engine")
        self.assertIsNone(runs.made_in(["plain-chat"]))
        self.assertIsNone(runs.made_in([]))

    def test_a_batch_that_cannot_be_read_names_none(self):
        with mock.patch.object(batches, "record", side_effect=store.StoreError("BATCH_UNKNOWN", "gone")):
            self.assertIsNone(runs.made_in(["bench-chat"]))
