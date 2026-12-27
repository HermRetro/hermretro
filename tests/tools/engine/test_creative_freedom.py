"""A creative-freedom decision must survive both players, all six requests and the maker's own report."""

import json
import tempfile
import unittest
from pathlib import Path

from tools.engine import creative_freedom as trial


class Freedom(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.folder = self.root / "sealed"
        self.current = self.manifest("current", 1)
        self.old = self.manifest("old", 2)

    def manifest(self, arm, seed):
        path = self.root / (arm + ".json")
        games = {}
        for i, case in enumerate(trial.CASES):
            name = f"{arm}-{case}.gbc"
            rom = bytearray(32768)
            rom[0x143] = 0xC0
            rom[0x14D] = (-0xC0 - 25) & 255
            rom[0x200:0x202] = bytes([seed, i])
            (self.root / name).write_bytes(rom)
            games[case] = dict(rom=name, controls="No input" if case == "tide" else "A", compromises=[])
        trial.write(path, dict(build=str(seed) * 64, budgetMinutes=45, model="tester", effort="high", games=games))
        return path

    def pack(self, paired=True):
        trial.prepare(self.current, self.folder, self.old if paired else None)
        games = trial.read(self.folder / "key.json")["games"]
        for judge in trial.JUDGES:
            ballot = {}
            for game in games:
                findings = {k: dict(verdict="met", evidence="frame 1000") for k in trial.CASES[game["case"]][1]}
                ballot[game["codes"][judge]] = dict(
                    findings=findings,
                    inputs="-:240 a+b:3 -:50",
                    departures=[],
                    originality=4,
                    clarity=4,
                    reason="Readable changes",
                )
            trial.write(self.folder / judge / "ballot.json", ballot)
        self.cost = {
            game["sha256"]: dict(elapsedSeconds=1, outputTokens=2)
            if game["arm"] == "candidate"
            else dict(elapsedSeconds=100, outputTokens=200)
            for game in games
        }
        self.measured = self.folder / "measurements.json"
        trial.write(self.measured, self.cost)
        self.candidate = next(game for game in games if game["arm"] == "candidate" and game["case"] == "thread")
        self.path = self.folder / "two" / "ballot.json"
        self.code = self.candidate["codes"]["two"]

    def test_blind_players_receive_opposite_orders_and_no_private_fields(self):
        self.pack()
        seen, orders = set(), []
        for judge in trial.JUDGES:
            path = self.folder / judge
            order = trial.read(path / "order.json")
            for row in order:
                self.assertEqual(set(row), {"code", "request", "controls", "criteria"})
                self.assertNotIn(row["code"], seen)
                self.assertNotRegex(json.dumps(row), "tester|current-|old-|HermRetro|baseline|candidate")
                seen.add(row["code"])
            orders.append([trial.digest((path / (r["code"] + ".gbc")).read_bytes()) for r in order])
        self.assertEqual(len(seen), 24)
        self.assertEqual(orders[0], orders[1][::-1])
        report = trial.score(self.folder)
        self.assertTrue(report["fidelity"] and report["qualifies"])
        self.assertEqual(report["totals"]["outputTokens"], {"candidate": 12, "baseline": 1200})
        self.assertEqual(report["arms"]["candidate"]["thread"]["counts"]["met"], 10)

    def test_one_judges_one_gap_blocks_even_a_hundredfold_gain(self):
        self.pack()
        for verdict in ("partial", "missing", "unverified"):
            ballot = trial.read(self.path)
            ballot[self.code]["findings"]["gesture"]["verdict"] = verdict
            trial.write(self.path, ballot)
            report = trial.score(self.folder)
            self.assertFalse(report["fidelity"] or report["qualifies"])
            self.assertEqual(report["blockers"], [f"thread two gesture {verdict}"])

    def test_ratings_and_unexpected_substitutions_cannot_be_averaged_away(self):
        self.pack()
        for change in ({"originality": 3}, {"clarity": 1}, {"departures": ["Replaced the drawing with a menu"]}):
            ballot = trial.read(self.path)
            ballot[self.code].update(originality=4, clarity=4, departures=[])
            ballot[self.code].update(change)
            trial.write(self.path, ballot)
            report = trial.score(self.folder)
            self.assertFalse(report["qualifies"])
            self.assertEqual(len(report["blockers"]), 1)

    def test_maker_admits_loss_even_when_both_judges_missed_it(self):
        manifest = trial.read(self.current)
        manifest["games"]["garden"]["compromises"] = [{"cause": "engine", "detail": "no persistent growth"}]
        manifest["games"]["echo"]["compromises"] = [{"cause": "time", "detail": "dropped a gesture"}]
        trial.write(self.current, manifest)
        self.pack()
        report = trial.score(self.folder)
        self.assertFalse(report["fidelity"] or report["qualifies"])
        self.assertCountEqual(report["blockers"], ["garden engine no persistent growth", "echo time dropped a gesture"])
        for judge in trial.JUDGES:
            self.assertNotIn("persistent growth", (self.folder / judge / "order.json").read_text())

    def test_single_arm_can_show_fidelity_but_cannot_approve_an_optimization(self):
        self.pack(False)
        report = trial.score(self.folder)
        self.assertTrue(report["fidelity"])
        self.assertFalse(report["qualifies"])
        self.assertEqual(report["blockers"], ["No matched baseline"])

    def test_absent_measurement_or_regression_blocks_a_claim(self):
        self.pack()
        del self.cost[self.candidate["sha256"]]["outputTokens"]
        self.cost[self.candidate["sha256"]]["elapsedSeconds"] = 900
        trial.write(self.measured, self.cost)
        report = trial.score(self.folder)
        self.assertFalse(report["qualifies"])
        self.assertNotIn("outputTokens", report["totals"])
        self.assertCountEqual(report["blockers"], ["Missing matched outputTokens", "No saving in elapsedSeconds"])

    def test_mismatched_settings_missing_reports_and_identifying_cards_rejected(self):
        manifest = trial.read(self.current)
        for key, value in (("model", "different"), ("effort", "low"), ("budgetMinutes", 30), ("build", "2" * 64)):
            trial.write(self.current, {**manifest, key: value})
            with self.assertRaises(ValueError):
                trial.prepare(self.current, self.folder, self.old)
        for change in (
            {"controls": "Codex model"},
            {"compromises": None},
            {"compromises": [{"cause": "engine"}]},
            {"rom": "current-garden.gbc"},
        ):
            data = {**manifest, "games": {**manifest["games"], "echo": {**manifest["games"]["echo"], **change}}}
            trial.write(self.current, data)
            with self.assertRaises(ValueError):
                trial.prepare(self.current, self.folder)
        self.assertFalse(self.folder.exists())

    def test_both_ballots_need_exact_cases_criteria_observations_and_play(self):
        self.pack()
        original = trial.read(self.path)
        for change in (
            {"findings": {}},
            {"inputs": ""},
            {"inputs": "left+right:3"},
            {"inputs": "fake:4"},
            {"originality": True},
            {"reason": " "},
            {"departures": None},
        ):
            trial.write(self.path, {**original, self.code: {**original[self.code], **change}})
            with self.assertRaises(ValueError):
                trial.score(self.folder)
        original[self.code]["findings"]["canvas"]["evidence"] = " "
        trial.write(self.path, original)
        with self.assertRaisesRegex(ValueError, "evidence"):
            trial.score(self.folder)
        del original[self.code]
        trial.write(self.path, original)
        with self.assertRaisesRegex(ValueError, "ballot"):
            trial.score(self.folder)

    def test_changed_order_rom_and_private_mapping_fail_closed(self):
        self.pack()
        path = self.folder / "two" / "order.json"
        original = trial.read(path)
        trial.write(path, original[::-1])
        with self.assertRaisesRegex(ValueError, "packet"):
            trial.score(self.folder)
        trial.write(path, original)
        (self.folder / "two" / (self.code + ".gbc")).write_bytes((self.root / "old-garden.gbc").read_bytes())
        with self.assertRaisesRegex(ValueError, "Changed ROM"):
            trial.score(self.folder)
        key = trial.read(self.folder / "key.json")
        key["games"].pop()
        trial.write(self.folder / "key.json", key)
        with self.assertRaisesRegex(ValueError, "Incomplete trial"):
            trial.score(self.folder)
