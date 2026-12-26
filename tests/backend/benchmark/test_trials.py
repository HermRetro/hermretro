"""A comparison uses the normal driver, one fresh chat per condition."""

import json
import os
from pathlib import Path

from backend import runs
from backend.benchmark import driver, hooks, report
from backend.runs import batches, store
from backend.system import engines

from .driving import DONE, OPUS, SOL, DriverCase, Gateway

BRIEF = {"name": "Chute", "text": "Make a skydiving game."}
CONTROL = "hermretro_no_components"


class EngineTrials(DriverCase):
    def start_trial(self, *models, request="0" * 16):
        self.lock = batches.take_run_lock()
        trial = batches.create(request, BRIEF, list(models), "high", 123, trial=True)
        batches.set_active(trial["id"])
        return trial

    def test_one_launch_per_condition_and_the_same_instructions_on_retry(self):
        body = self.start_trial(OPUS, SOL)
        gateway = Gateway(*([[DONE]] * 8))
        gateway.lost = {4}
        batch = self.drive(body["id"], gateway)
        self.assertEqual(batch["models"], [OPUS, SOL])
        self.assertEqual(len({chat["cwd"] for chat in gateway.started}), 8)
        self.assertEqual(len({chat["session"] for chat in gateway.started}), 8)
        self.assertEqual(gateway.resubmitted[0][2], gateway.started[3]["text"])
        conditions = ["gbstudio", "hermretro", "gbdk", CONTROL]
        for i, (run, chat) in enumerate(zip(batch["runs"], gateway.started, strict=True)):
            self.assertEqual(run["condition"], conditions[(i + i // 4) % 4])
            self.assertEqual(run["run"]["condition"], run["condition"])
            self.assertEqual(run["engine"], "hermretro" if run["condition"] == CONTROL else run["condition"])
            self.assertEqual({key: chat[key] for key in OPUS}, batch["models"][i // 4])
            self.assertEqual((chat["reasoning"], chat["max_turns"]), ("high", 123))
            self.assertTrue(chat["text"].startswith(BRIEF["text"] + "\n\n"))
            self.assertEqual("chromatic_component_" in chat["text"], run["condition"] == "hermretro")
        self.assertEqual(driver.find_request("0" * 16)["id"], body["id"])

    def test_only_hermretro_arms_export_edit_estimates(self):
        batch = self.start_trial(OPUS)["id"]

        class Editing(Gateway):
            def receipt(self, session, admission):
                hooks.record_tool_call(
                    tool_name="write_file",
                    session_id=session,
                    args={"path": "/game/scratch/solve.py", "content": "private code"},
                    result='{"verified":true}',
                )
                return super().receipt(session, admission)

        self.drive(batch, Editing([DONE], [DONE], [DONE], [DONE]))
        exported = json.loads(Path(report.export(batch)["path"]).read_text())
        for run in exported["runs"]:
            edits = run["metrics"].get("edit_tokens")
            if run["engine"] == "hermretro":
                self.assertGreater(edits["by_kind"]["solver"], 0)
                self.assertEqual(edits["by_kind"], edits["before_build"])
            else:
                self.assertIsNone(edits)
        self.assertNotIn("private code", json.dumps(exported))
        self.assertNotIn("solve.py", json.dumps(exported))

    def test_failed_runs_keep_their_measurements_for_compare_and_export(self):
        body = self.start_trial(OPUS)
        batch = body["id"]

        class Measured(Gateway):
            def receipt(self, session, admission):
                folder = runs.session_of([session]).folder
                started = batches.read_run(batch, folder, batches.RUN)["started"]
                batches.append_event(
                    batch,
                    folder,
                    {
                        "at": started + 3,
                        "tool": "chromatic_rom_build",
                        "seconds": 1,
                        "facts": {"area": "building", "tokens": 11, "build": "built"},
                    },
                )
                return super().receipt(session, admission)

        self.drive(batch, Measured([{"status": "terminal", "outcome": "failed"}], [DONE], [DONE], [DONE]))
        other = self.batch(SOL)
        self.drive(other, Gateway([DONE]))
        trial, plain = report.compare([batch, other])["batches"]
        self.assertNotIn("trial", plain)
        self.assertEqual(plain["kind"], "gbstudio")
        self.assertTrue(trial["trial"])
        first = trial["runs"][0]
        self.assertEqual(first["state"], "failed")
        metrics = first["result"]["metrics"]
        self.assertEqual(metrics["first"]["build"], 3)
        self.assertNotIn("response_tokens", metrics)
        exported = json.loads(Path(report.export(batch)["path"]).read_text())
        self.assertEqual(exported["models"], [OPUS])
        self.assertEqual(exported["runs"][3]["condition"], CONTROL)
        self.assertEqual(exported["runs"][0]["metrics"]["first"], metrics["first"])

    def test_only_the_modretro_condition_can_choose_the_modretro_c_profile(self):
        body = self.start_trial(OPUS)
        self.addCleanup(os.close, self.lock)
        for run in body["runs"]:
            with self.subTest(condition=run["condition"]):
                batches.set_active(body["id"], "active", run["folder"])
                expected = engines.MODRETRO_C if run["condition"] == engines.MODRETRO else run["engine"]
                self.assertEqual(runs.made_in(["active"], creating="gbdk"), expected)
                self.assertEqual(runs.made_in(["active"]), run["engine"])

    def test_corrupt_trial_cannot_release_a_running_chat(self):
        body = self.start_trial(OPUS)
        self.addCleanup(os.close, self.lock)
        batch = body["id"]
        folder = body["runs"][3]["folder"]
        batches.set_active(batch, "active", folder)
        self.assertEqual(runs.workflow(["active"]), ("hermretro", False, body["turns"]))
        body["runs"][3]["condition"] = "hermretro"
        (self.home / "benchmark" / "batch" / batch / "batch.json").write_text(json.dumps(body))
        with self.assertRaises(store.StoreError):
            batches.record(batch)
        self.assertFalse(driver.recover_locked(Gateway()))
        self.assertEqual(runs.workflow(["active"]), (None, False, None))
        self.assertEqual(runs.session_of(["active"]).folder, folder)

    def test_interruption_leaves_unstarted_conditions_unmeasured(self):
        body = self.start_trial(OPUS)
        batch = self.drive(body["id"], Gateway([{"status": "unknown"}]))
        self.assertEqual([r["state"] for r in batch["runs"]], ["interrupted"] + ["not_run"] * 3)
        self.assertIsNone(batch["runs"][-1]["result"])
        self.assertTrue(report.export(body["id"])["path"])
