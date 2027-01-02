"""An edit can invalidate one assertion after every replay passed."""

import json
from unittest.mock import patch

from backend.build import pipeline, playtest
from backend.build.gateway import playtest_tools
from backend.hermes import catalog, host, playtesting, scope
from backend.library import Access
from backend.system import engines
from tests.backend.build.playtest_fakes import FakeEngine, PlaytestCase, replayed
from tests.backend.build.test_pipeline import built


class Recovery(PlaytestCase):
    def setUp(self):
        super().setUp()
        (self.root / "game.gbsproj").write_text("{}")
        self.folder = self.recording()
        self.bind("T1", toActionIndex=6)
        self.bind("T2")
        self.play(FakeEngine(emulator_replay=[replayed(), replayed()]))
        self.last = built(self.root)
        self.edit("pull above 3000")

    def edit(self, words):
        self.plan(f"T1 | {words} | passed", "T2 | the lamp lights | passed")

    def gate(self, benchmark=False):
        return pipeline.gate("chromatic_present_game", self.root, self.last, benchmark=benchmark)

    def tool(self, **args):
        return json.loads(playtest_tools.playtest_handler(args, session_id="main"))

    def suggestion(self):
        return self.tool(action="status")["recovery"]["options"][0]["recheck"]

    def test_edit_to_presentation_and_replay_of_only_the_changed_check(self):
        plan = str(self.root / "docs/game/TEST-PLAN.md")
        response = json.dumps({"success": True, "files_modified": [plan]})
        direct = Access(engines.ORIGINAL, self.root, mode="build_it")
        with patch.object(scope, "current", return_value=direct):
            self.assertEqual(catalog.discovery("patch", {}, lambda _: response), response)
        access = Access(engines.ORIGINAL, self.root, mode="unattended")
        with patch.object(scope, "current", return_value=access):
            for tool in ("patch", "write_file"):
                answer = catalog.discovery(tool, {"path": plan}, lambda _: response, session_id="main")
                self.assertEqual(json.loads(answer)["playtest"]["stale"], ["T1"])
            script = json.dumps({"ok": True, "changed": ["docs/game/TEST-PLAN.md"]})
            answer = catalog.discovery("chromatic_project_script", {}, lambda _: script, session_id="main")
            self.assertEqual(json.loads(answer)["playtest"]["stale"], ["T1"])
            unrelated = json.dumps({"success": True, "files_modified": ["/other/docs/game/TEST-PLAN.md"]})
            self.assertEqual(catalog.discovery("patch", {}, lambda _: unrelated), unrelated)
            self.edit("the gate stays shut")
            self.assertEqual(catalog.discovery("patch", {}, lambda _: response), response)
        self.assertIsNone(self.gate())
        self.edit("pull around 2000")
        held = self.gate()
        self.assertEqual(held["code"], "PLAYTEST_FIRST")
        self.assertEqual(self.gate(True)["recovery"], held["recovery"])
        option = held["recovery"]["options"][0]
        self.assertEqual((option["requirement"], option["at"]), ("pull around 2000", 6))
        previous = playtest.read(self.root)["results"]["T2"]

        def replay(tool, args, kwargs, policy):
            self.assertEqual(policy, {"plan_replay": True})
            self.assertEqual(args["toActionIndex"], 6)
            return replayed(), None

        with (
            patch.object(host, "engine_call", side_effect=replay) as engine,
            patch.object(playtesting, "saved", self.save),
        ):
            result = self.tool(**option["recheck"])
            self.assertEqual(result["counts"]["passed"], 1, result)
            engine.assert_called_once()
        self.assertEqual(playtest.read(self.root)["results"]["T2"], previous)
        self.assertIsNone(self.gate(True))
        self.assertEqual(self.tool(**option["recheck"])["code"], "INVALID_BINDING")

    def test_changed_words_or_missing_recording_cannot_reuse_old_evidence(self):
        first = self.suggestion()
        self.edit("a new requirement")
        self.assertEqual(self.tool(**first)["code"], "INVALID_BINDING")
        self.folder.rename(self.folder.with_name("moved"))
        self.assertEqual(self.tool(**self.suggestion())["code"], "INVALID_BINDING")
        self.assertEqual(self.kept(), {"T2": "passed"})
        self.assertEqual(self.gate()["pipeline"]["checks"]["stale"], ["T1"])

    def test_failed_targeted_replay_still_blocks_presentation(self):
        args = self.suggestion()
        with (
            patch.object(host, "engine_call", return_value=(replayed("failed", problems=["Missed."]), None)),
            patch.object(playtesting, "saved", self.save),
        ):
            self.assertEqual(self.tool(**args)["counts"]["failed"], 1)
        self.assertEqual(self.gate()["pipeline"]["checks"]["failed"], ["T1"])

    def test_benchmark_requires_evidence_even_for_never_bound_checks(self):
        self.edit("the gate stays shut")
        playtest.unbind(self.root, "T1")
        self.assertIsNone(self.gate())
        self.assertEqual(self.gate(True)["code"], "PLAYTEST_FIRST")
        self.plan()
        self.assertEqual(self.gate(True)["code"], "PLAYTEST_FIRST")
