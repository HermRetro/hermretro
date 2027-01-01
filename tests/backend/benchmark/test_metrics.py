"""Benchmarks observe real tool shapes without asking an agent to report milestones."""

import json
import unittest

from backend.benchmark.metrics import summarize
from backend.benchmark.observations import observe

ROM = "a" * 64
OTHER = "b" * 64


def test_result(rom=ROM, result="passed", notes=None):
    return {"ok": True, "rom": {"sha256": rom}, "checks": [{"id": "T1", "result": result, "notes": notes or []}]}


class Measurements(unittest.TestCase):
    def setUp(self):
        self.events = []

    def call(self, tool, reply, args=None, seconds=1.25):
        self.events.append(
            {
                "at": 100 + len(self.events) * 2,
                "tool": tool,
                "seconds": seconds,
                "facts": observe(tool, args or {}, reply),
            }
        )

    def build(self, rom=ROM, **extra):
        self.call("chromatic_rom_build", {"structuredContent": {"success": bool(rom), "rom": {"sha256": rom}}, **extra})

    def data(self):
        return summarize(self.events, 99)

    def test_copy_search_never_counts_as_a_failed_live_check(self):
        for status in ("partial", "no_path", "diverged"):
            copy = {"exploration": {"status": status}, "advancedFrames": 0, "unmet": "No confirmed path."}
            self.call("chromatic_emulator_step", {"structuredContent": copy}, {"find": {}})
            self.assertNotIn("miss", self.events[-1]["facts"])
        live = {"route": {"status": "stopped"}, "search": {"status": "found"}}
        self.call("chromatic_emulator_step", {"structuredContent": live}, {"find": {}})
        self.assertTrue(self.events[-1]["facts"]["miss"])

    def test_generator_files_count_once_and_batch_inspection_is_discovery(self):
        self.call("chromatic_component_inspect", {"ok": True, "helpers": {"kit:composer": {}, "kit:tilemaps": {}}})
        self.call(
            "chromatic_component_add",
            {
                "ok": True,
                "added": ["art/gbmusic.py", "art/gbmap.py", "art/gbart.py", "art/gbtiles.py"],
                "use": {"kit:composer": "", "kit:tilemaps": "", "pixel_art": ""},
            },
        )
        self.call("write_file", {"ok": True}, {"path": "/game/art/gbmap.py"})
        self.assertEqual(self.data()["components"], {"installed": 3, "modified": 1, "removed": 0, "discovered": 2})

    def test_milestones_require_positive_evidence_on_the_current_build(self):
        self.build(None)
        self.build(playtest=test_result(OTHER))
        self.call("chromatic_playtest", test_result(notes=["Not kept: rebound"]))
        self.call("chromatic_playtest", test_result(result="sampled"))
        self.call("chromatic_playtest", {"ok": True, "checks": []})
        self.call("chromatic_present_game", {"ok": True, "recorded": True}, {"unfinished": "show this preview"})
        self.assertEqual(self.data()["first"], {"build": 3, "playable": None, "review": None})
        self.build(OTHER, playtest=test_result(OTHER))
        self.call("chromatic_present_game", {"ok": True, "recorded": True})
        self.build()
        self.assertEqual(self.data()["first"], {"build": 3, "playable": 13, "review": 15})

    def test_recovery_unions_overlapping_failures_and_leaves_unresolved_time_open(self):
        self.build()
        self.call("chromatic_playtest", test_result(result="failed"))
        self.build(None)
        self.build(None)
        self.call("chromatic_playtest", test_result())
        self.assertIsNone(self.data()["first"]["playable"])
        self.build()
        self.assertTrue(self.data()["unresolved"])
        self.call("chromatic_playtest", test_result())
        self.assertEqual(self.data()["recovery_seconds"], 10)
        self.assertEqual(self.data()["failures"], 3)
        self.assertFalse(self.data()["unresolved"])

    def test_temporary_boot_clears_release_evidence_even_for_identical_bytes(self):
        self.build()
        self.call("chromatic_emulator_run", {"structuredContent": {"romSha256": ROM, "recording": {"sessionId": "r"}}})
        self.call(
            "chromatic_emulator_run",
            {"structuredContent": {"romSha256": ROM, "testOnly": "Temporary scene"}},
            {"testStart": {}},
        )
        self.assertIn("run", self.events[-1]["facts"])
        self.assertIsNone(self.events[-1]["facts"]["run"])
        self.call(
            "chromatic_emulator_step",
            {"structuredContent": {"route": {"status": "completed"}, "recordingSpan": {"sessionId": "r"}}},
            {"route": [{"expect": {"scene": "End"}}]},
        )
        self.assertIsNone(self.data()["first"]["playable"])

    def test_route_needs_an_assertion_and_matching_recording(self):
        self.build()
        self.call("chromatic_emulator_run", {"structuredContent": {"romSha256": ROM, "recording": {"sessionId": "r"}}})
        route = {"route": [{"expect": {"scene": "Outside"}}]}

        def step(session, args):
            self.call(
                "chromatic_emulator_step",
                {"structuredContent": {"route": {"status": "completed"}, "recordingSpan": {"sessionId": session}}},
                args,
            )

        step("r", {"route": [{"inputs": []}]})
        step("other", route)
        self.assertIsNone(self.data()["first"]["playable"])
        step("r", route)
        self.assertEqual(self.data()["first"]["playable"], 9)

    def test_saved_route_recovery_requires_an_executed_assertion(self):
        self.build()
        self.call("chromatic_emulator_run", {"structuredContent": {"romSha256": ROM, "recording": {"sessionId": "r"}}})

        def step(result, **options):
            self.call(
                "chromatic_emulator_step",
                {"structuredContent": {"route": result, "recordingSpan": {"sessionId": "r"}}},
                {"routePath": "scratch/gate.json", **options},
            )

        step({"status": "stopped"})
        step({"status": "completed"}, routeSteps=1)
        self.assertTrue(self.data()["unresolved"])
        self.assertIsNone(self.data()["first"]["playable"])
        step({"status": "completed", "asserted": True})
        self.assertEqual(self.data()["first"]["playable"], 9)
        self.assertEqual(self.data()["recovery_seconds"], 4)
        self.assertFalse(self.data()["unresolved"])

    def test_wrapped_tools_text_only_and_repeated_exchanges(self):
        for text in ("one two", "one two", "updated"):
            self.call(
                "tool_call",
                {"_multimodal": True, "text_summary": text, "images": ["x" * 9000]},
                {"calls": [{"name": "read_file", "arguments": {"path": "/private/main.c"}}]},
            )
        self.call("image_generate", "done")
        self.call("patch", "done", {"path": "src/main.c"}, seconds=None)
        data = self.data()
        self.assertEqual(data["response_tokens"]["tool_call"], [2, 2, 2])
        self.assertEqual((data["repeated_reads"], data["repeated_operations"]), (2, 1))
        self.assertEqual(data["tool_seconds"]["artwork"], 1.25)
        self.assertIsNone(data["tool_seconds"]["implementation"])
        self.assertNotIn("private", json.dumps(self.events))
        self.assertNotIn("one two", json.dumps(self.events))

    def test_pixel_art_counts_as_one_component_across_modules(self):
        files = ["art/gbart.py", "art/gbtiles.py", "art/gbexport.py"]
        self.call("chromatic_component_add", {"ok": True, "added": files, "use": {"pixel_art": ""}})
        self.call("write_file", "done", {"path": "art/other.py"})
        self.call("chromatic_project_script", {"ok": True, "changed": ["src/pixel_art.c", "src/pixel_art.h"]})
        self.assertEqual(self.data()["components"]["modified"], 0)
        self.call("patch", "done", {"path": "/game/art/gbtiles.py"})
        self.assertEqual(self.data()["components"]["modified"], 1)
        self.call("chromatic_project_script", {"ok": True, "changed": files})
        self.call("chromatic_component_remove", {"ok": True, "removed": "pixel_art"})
        self.assertEqual(self.data()["components"], {"discovered": 0, "installed": 1, "modified": 1, "removed": 1})

    def test_components_count_unique_copies_and_observed_edits(self):
        def component(action, **reply):
            self.call("chromatic_component_" + action, {"ok": True, **reply})

        component("search", matches={"pool": "slots", "spawn": "timer"})
        component("inspect", name="pool")
        component(
            "add",
            added=["src/pool.c", "src/pool.h", "src/spawn.c", "src/flash.c"],
            use={"pool": "", "spawn": "", "flash": "", "hud": ""},
        )
        component("add", added=[], use={"pool": "", "hud": ""})
        self.call("patch", "done", {"patch": "*** Update File: /game/src/pool.c\n@@\n+go"})
        self.call("chromatic_project_script", {"ok": True, "changed": ["src/spawn.c"]})
        for _ in range(2):
            component("list", installed={"pool": {"src/pool.h": "edited"}, "flash": {"src/flash.h": "missing"}})
        component("remove", removed="flash")
        self.call("write_file", "done", {"path": "src/flash.h"})
        self.assertEqual(self.data()["components"], {"discovered": 2, "installed": 3, "modified": 2, "removed": 1})

    def test_python_art_counts_once_for_multiple_files_and_tracks_only_its_own_edits(self):
        self.call(
            "chromatic_component_add",
            {
                "ok": True,
                "added": ["art/gbart.py", "art/gbexport.py", "art/gbtiles.py"],
                "use": {"pixel_art": "", "loop": ""},
            },
        )
        self.call("write_file", "done", {"path": "/game/art/draw.py"})
        self.assertEqual(self.data()["components"]["modified"], 0)
        self.call("patch", "done", {"path": "/game/art/gbtiles.py"})
        self.call("chromatic_component_add", {"ok": True, "added": [], "use": {"pixel_art": ""}})
        self.assertEqual(self.data()["components"], {"discovered": 0, "installed": 1, "modified": 1, "removed": 0})

    def test_old_logs_have_no_measurements_and_mixed_logs_are_partial(self):
        self.events.append({"tool": "read_file"})
        self.assertIsNone(self.data())
        self.build()
        self.assertTrue(self.data()["partial"])

    def test_quick_check_on_build_measures_response_without_crediting_recorded_play(self):
        args = {"quickCheck": {"button": "a", "variable": "jumping"}}
        trial = {"status": "passed", "passed": True, "responded": 1, "offsets": 1, "missedOffsets": []}

        def check(options=args, **overrides):
            data = {"success": True, "rom": {"sha256": ROM}, "routeChecks": {"quickCheck": {**trial, **overrides}}}
            self.call("chromatic_rom_build", {"structuredContent": data}, options)

        check({})
        check(status="error")
        check(inconclusiveOffsets=[0])
        self.assertNotIn("mechanic", self.data()["first"])
        check()
        self.assertEqual(self.data()["first"], {"build": 1, "mechanic": 7, "playable": None, "review": None})

    def test_only_a_passing_button_comparison_on_the_build_marks_input_response(self):
        def route(comparisons, status="passed", rom=ROM):
            row = {"status": status, "comparisons": comparisons}
            data = {"success": True, "rom": {"sha256": rom}, "routeChecks": {"results": [row]}}
            self.call("chromatic_rom_build", {"structuredContent": data})

        proof = [{"step": 1, "without": "a", "field": "private_field", "pixels": 64}]
        route([])
        route([{"nonblank": 2}, {"sameAs": 0}, {"without": "a"}, None])
        route(proof, "failed")
        route(proof, rom=None)
        self.assertNotIn("mechanic", self.data()["first"])
        route(proof)
        route(proof)
        self.assertEqual(self.data()["first"], {"build": 1, "mechanic": 9, "playable": None, "review": None})
        self.assertNotIn("private_field", json.dumps(self.events))

    def test_mechanic_is_separate_from_recorded_verification(self):
        self.build()

        def trial(rom=ROM, **overrides):
            check = {"passed": True, "responded": 1, "offsets": 1, "missedOffsets": [], **overrides}
            self.call(
                "chromatic_emulator_run",
                {"structuredContent": {"romSha256": rom, "inputCheck": check}},
                {"tryInput": {"button": "right", "variable": "x"}},
            )

        trial(OTHER)
        trial(passed=False)
        trial(inconclusiveOffsets=[0])
        self.assertNotIn("mechanic", self.data()["first"])
        trial()
        trial()
        self.assertEqual(self.data()["first"], {"build": 1, "mechanic": 9, "playable": None, "review": None})

    def test_argument_estimates_split_large_writes_and_do_not_store_source(self):
        self.call("write_file", "ok", {"path": "/project/art/make.py", "content": "private" * 1000})
        self.call("write_file", "ok", {"path": "/project/src/main.c", "content": "x" * 200})
        self.call("chromatic_emulator_step", "ok", {"inputs": "right:4"})
        del self.events[-1]["facts"]["argumentTokens"]
        self.assertNotIn("private", json.dumps(self.events))
        totals = self.data()["argument_tokens"]
        self.assertEqual((totals["covered"], totals["events"]), (2, 3))
        self.assertGreater(totals["largest_by_area"]["artwork"], 2000)
        self.assertGreater(totals["by_area"]["implementation"], 50)
        self.assertNotIn("testing", totals["by_area"])

    def test_edit_estimates_partition_cost_without_double_counting_rewrites(self):
        def add(tool, args, result, failed=False):
            facts = observe(tool, args, result, failed, hermretro=True)
            self.events.append({"at": 100 + len(self.events) * 2, "tool": tool, "facts": facts})
            return facts["argumentTokens"]

        args = {"path": "/game/src/secret.c", "content": "private"}
        source = add("write_file", args, {"verified": True})
        add("write_file", args, {"verified": True}, True)
        self.build(rom=None)
        solver = add(
            "tool_call",
            {"calls": [{"name": "write_file", "arguments": {"path": "/game/scratch/search.py"}}]},
            {"verified": True},
        )
        self.build()
        add("write_file", args, {"verified": True})
        add("patch", {"path": args["path"], "new_string": "x"}, {"success": True})
        add("patch", {"patch": "*** Update File: /game/art/tiles.py\n*** Add File: /game/src/more.c"}, {})
        add("write_file", {"path": "/game/scratch/edit.py"}, {})
        add("write_file", {"path": "/game/scratch/compose.py"}, {})
        edits = self.data()["edit_tokens"]
        self.assertEqual(edits["before_build"], {"source": 2 * source, "solver": solver})
        self.assertEqual((edits["rewrites"], edits["rewrite_tokens"]), (1, source))
        self.assertEqual(set(edits["by_kind"]), {"source", "solver", "mixed", "assets", "scripts"})
        self.assertEqual(
            sum(edits["by_kind"].values()),
            sum(e["facts"]["argumentTokens"] for e in self.events if e["tool"] != "chromatic_rom_build"),
        )
        self.assertNotIn("secret", json.dumps(self.events))
        self.assertNotIn("private", json.dumps(self.events))
        self.assertNotIn("written", json.dumps(edits))
