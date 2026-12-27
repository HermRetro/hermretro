"""A blind comparison binds each rating to the actual bytes the judge could play."""

import json
import tempfile
import unittest
from pathlib import Path

from tools.engine import compare_games as games


class Comparison(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.manifest = self.root / "trials.json"
        self.folder = self.root / "sealed"
        self.requests = []
        for i, name in enumerate(("Dive", "Surf")):
            group = dict(request=name, model="computer", effort="high", games={})
            self.requests.append(group)
            for j, engine in enumerate(games.ENGINES):
                path = self.root / f"{engine}-{name}.gbc"
                cart = bytearray(32768)
                cart[0x143] = 0xC0
                cart[0x14D] = (-0xC0 - 25) & 255
                cart[0x200] = 3 * i + j
                path.write_bytes(cart)
                group["games"][engine] = dict(rom=path.name, controls="A jumps")
        games.write(self.manifest, self.requests)

    def pack(self):
        games.prepare(self.manifest, self.folder)
        key = games.read(self.folder / "key.json")
        for judge, overall in zip(games.JUDGES, (71, 80), strict=True):
            votes = {
                g["codes"][judge]: dict(
                    seen="level 1",
                    best="jump",
                    weakest="movement",
                    scores=dict.fromkeys(games.CATEGORIES, 6),
                    overall=overall,
                )
                for g in key["games"]
            }
            games.write(self.folder / judge / "ballot.json", votes)
        return key["games"]

    def test_matched_runtime_pair_keeps_separate_blind_aliases(self):
        for group in self.requests:
            entries = group["games"]
            group["games"] = {"hermretro_v2": entries["hermretro_v2"], "hermretro_v3": entries["hermretro"]}
        games.write(self.manifest, self.requests)
        rows = self.pack()
        self.assertEqual(len(rows), 4)
        self.assertEqual(set(games.score(self.folder)["means"]), set(games.RUNTIME_PAIR))

    def test_distinct_aliases_opposite_orders_and_symmetric_coverage(self):
        key = self.pack()
        codes = set()
        orders = []
        for judge in games.JUDGES:
            folder = self.folder / judge
            sequence = games.read(folder / "order.json")
            for row in sequence:
                self.assertEqual(set(row), {"code", "request", "controls"})
                self.assertNotIn(row["code"], codes)
                codes.add(row["code"])
            self.assertNotRegex(json.dumps(sequence), r"hermretro|computer|modretro|high")
            orders.append([games.digest((folder / (row["code"] + ".gbc")).read_bytes()) for row in sequence])
        self.assertEqual(orders[0], orders[1][::-1])
        self.assertEqual(len(set(orders[0])), 6)
        records = {game["sha256"]: {"elapsedSeconds": 150, "verifiedChallenges": 0} for game in key}
        records[key[0]["sha256"]]["outputTokens"] = 42
        games.write(self.folder / "measurements.json", records)
        result = games.score(self.folder)
        for mean in result["means"].values():
            self.assertEqual(mean, dict(overall=75.5, elapsedSeconds=150, verifiedChallenges=0))
        self.assertEqual(result["incomplete"], ["outputTokens", "firstPlayableSeconds"])

    def test_paired_requests_keep_followup_changes_out_of_the_first_trial(self):
        library = games.read(Path(games.__file__).with_name("authoring_briefs.json"))
        self.assertEqual(len({row["category"] for row in library.values()}), 10)
        for name, row in library.items():
            self.assertEqual(games.brief(name), row["request"])
            self.assertEqual(games.brief(name, change=True), row["change"])
            self.assertNotIn(row["change"], row["request"])
            self.assertIsNone(games.IDENTITY.search(row["request"]))
        with self.assertRaisesRegex(ValueError, "Choose a brief"):
            games.brief("../private")

    def test_file_sizes_do_not_substitute_for_actual_model_costs(self):
        keys = self.pack()
        records = {
            game["sha256"]: dict(sourceTokens=450, nativeFileBytes=0, buildAttempts=3, checkFailures=1) for game in keys
        }
        records[keys[0]["sha256"]]["inputTokens"] = 8500
        games.write(self.folder / "measurements.json", records)
        result = games.score(self.folder)
        self.assertIn("inputTokens", result["incomplete"])
        self.assertIn("outputTokens", result["incomplete"])
        for mean in result["means"].values():
            self.assertEqual(mean["sourceTokens"], 450)
            self.assertNotIn("outputTokens", mean)
            self.assertEqual(mean["nativeFileBytes"], 0)

    def test_incomplete_or_identifying_request_and_repeated_rom(self):
        for bad in ("missing", "title", "repeat", "checksum"):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                groups = games.read(self.manifest)
                batch = groups[0]["games"]
                if bad == "missing":
                    batch.pop("modretro")
                if bad == "title":
                    batch["hermretro"]["controls"] = "Made with HermRetro"
                if bad == "repeat":
                    batch["modretro"] = batch["hermretro"]
                if bad == "checksum":
                    (self.root / batch["modretro"]["rom"]).write_bytes(bytes(32768))
                games.write(self.root / "case.json", groups)
                games.prepare(self.root / "case.json", self.folder)
            self.assertFalse(self.folder.exists())

    def test_missing_invalid_and_duplicate_votes(self):
        self.pack()
        path = self.folder / "one/ballot.json"
        rows = games.read(path)
        code = next(iter(rows))
        for value in (True, "10", 0, 11):
            rows[code]["scores"]["play"] = value
            games.write(path, rows)
            with self.assertRaisesRegex(ValueError, "play"):
                games.score(self.folder)
        rows.pop(code)
        games.write(path, rows)
        with self.assertRaisesRegex(ValueError, "votes"):
            games.score(self.folder)
        path.write_text('{"1234": {}, "1234": {}}')
        with self.assertRaisesRegex(ValueError, "Repeated key"):
            games.score(self.folder)

    def test_no_overwrite_or_substitution_after_judging(self):
        key = self.pack()
        with self.assertRaises(FileExistsError):
            games.prepare(self.manifest, self.folder)
        target = self.folder / "one"
        (target / (key[2]["codes"]["one"] + ".gbc")).write_bytes(
            (target / (key[0]["codes"]["one"] + ".gbc")).read_bytes()
        )
        with self.assertRaisesRegex(ValueError, "Changed ROM"):
            games.score(self.folder)
        games.write(target / "order.json", [])
        with self.assertRaisesRegex(ValueError, "Changed order"):
            games.score(self.folder)

    def test_reject_unmatched_or_invalid_measurements(self):
        key = self.pack()
        sha = key[0]["sha256"]
        for readings in (
            {"missing": {}},
            {sha: {"outputTokens": 0}},
            {sha: {"buildAttempts": 2, "buildFailures": 1, "checkFailures": 2}},
            {sha: {"nativeFileBytes": 0.1}},
            {sha: {"sourceTokens": 0}},
            {sha: {"inputTokens": True}},
            {sha: {"editSeconds": -4}},
            {sha: {"verifiedChallenges": 1.5}},
            {sha: {"firstPlayableSeconds": 150, "elapsedSeconds": 90}},
        ):
            games.write(self.folder / "measurements.json", readings)
            with self.subTest(readings=readings), self.assertRaises(ValueError):
                games.score(self.folder)
