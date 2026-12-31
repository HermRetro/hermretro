"""The V3 catalog should prevent bad calls without widening what this chat can run."""

import json
import unittest
from copy import deepcopy
from unittest.mock import patch

from backend.hermes import catalog, deferred, guides, scope, v3_requests
from backend.library import Access
from backend.system import engines
from tests.support import isolated_home


class DeferredTools(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.policy = Access(engines.HERMRETRO_V3)
        self.current = self.enterContext(patch.object(scope, "current", return_value=self.policy))

    def test_catalog_advertises_real_limits_without_mutating_the_host_schema(self):
        for name, field, limit in (
            ("tool_search", "queries", 7),
            ("tool_describe", "names", 10),
            ("tool_call", "calls", 1),
        ):
            original = {
                "name": name,
                "description": "Batch independent calls.",
                "parameters": {"properties": {field: {"type": "array", "items": {"type": "object"}}}},
            }
            raw = deepcopy(original)
            shown = catalog.request({"tools": [original]})["request"]["tools"][0]
            self.assertEqual(original, raw)
            items = shown["parameters"]["properties"][field]
            self.assertEqual((items["minItems"], items["maxItems"]), (1, limit))
            if name == "tool_call":
                self.assertIn("Exactly one", shown["description"])
                self.assertNotIn("Batch", str(shown))
            self.assertEqual(catalog._schema(name, original, Access(engines.HERMRETRO_V2)), original)
        calls = [{"name": "chromatic_emulator_step", "arguments": {"inputs": "a:1"}}] * 11
        self.assertIsNotNone(scope.authorize("tool_call", {"calls": calls}, "chat", None))

    def test_search_listing_does_not_offer_an_unavailable_name_or_a_shared_count(self):
        listing = (
            "Search 3 additional tools\nchromatic tools (2):\n"
            "- chromatic_scene_create: Studio\n- chromatic_rom_build: Build\n- terminal: Execute"
        )
        result = catalog._schema("tool_search", {"description": listing}, self.policy)
        self.assertEqual(
            result["description"], "Search additional tools\nchromatic tools:\n- chromatic_rom_build: Build"
        )

    def test_ten_searches_use_two_host_pages_with_original_order_and_limit(self):
        queries = [
            "chromatic_" + name
            for name in (
                "project_create",
                "rom_build",
                "emulator_run",
                "emulator_step",
                "emulator_observe",
                "present_game",
                "project_inspect",
                "rom_inspect",
                "game_info",
                "session_status",
            )
        ]
        original = {"queries": queries, "limit": 3}
        calls = []

        def search(args):
            calls.append(args)
            return json.dumps(
                {
                    "tools": {"chromatic_game_info": {}, "terminal": {"description": "private"}},
                    "results": [{"query": q, "matches": ["terminal"], "loaded": ["terminal"]} for q in args["queries"]],
                }
            )

        def page(args):
            effective, _ = deferred.search_page(args, self.policy)
            raw = catalog.discovery("tool_search", effective, search, original_args=args)
            self.assertNotIn("private", raw)
            self.assertNotIn("terminal", raw)
            return json.loads(raw)

        one = page(original)
        self.assertEqual(len(calls), 1)
        self.assertEqual(one["next"], {"queries": queries[7:], "limit": 3})
        two = page(one["next"])
        self.assertNotIn("next", two)
        self.assertEqual(calls, [{"queries": queries[:7], "limit": 3}, one["next"]])
        self.assertEqual([row["query"] for row in one["results"] + two["results"]], queries)
        self.assertEqual(deferred.search_page(original, Access(engines.HERMRETRO_V2)), (original, None))

    def test_search_never_replays_a_different_call_or_discards_invalid_arguments(self):
        many = {"queries": [str(index) for index in range(16)]}
        answer = json.loads(catalog.discovery("tool_search", many, lambda _: '{"tools":{}}'))
        self.assertEqual(answer["next"]["queries"], many["queries"][7:14])
        self.assertEqual(answer["remainingAfterNext"], many["queries"][14:])
        valid = {"queries": ["game"] * 10}
        for args in ({"queries": [*valid["queries"], None]}, {**valid, "other": True}, {**valid, "limit": "3"}):
            self.assertEqual(deferred.search_page(args, self.policy), (args, None))
        sent, _ = deferred.search_page(valid, self.policy)
        self.current.return_value = Access(engines.HERMRETRO_V2)
        raw = catalog.discovery("tool_search", sent, self.fail, original_args=valid)
        self.assertEqual(json.loads(raw), {"error": engines.REFUSAL})

    def test_guessed_file_names_find_only_visible_descriptions_and_never_execute(self):
        for names, actual in (
            (["chromatic_project_write", "chromatic_write_file", "chromatic_project_edit"], ["write_file", "patch"]),
            (
                ["chromatic_project_files", "chromatic_project_move", "chromatic_project_rename"],
                ["chromatic_project_inspect"],
            ),
        ):
            original = {"names": names}
            sent = catalog.describe_request(original, "chat", None, {})
            self.assertEqual(sent, {"names": actual})
            self.assertIsNone(scope.authorize("tool_describe", sent, "chat", None))
            self.assertIsNotNone(scope.authorize("tool_describe", original, "chat", None))
            for name in names:
                self.assertIsNotNone(scope.authorize(name, {}, "chat", None))
            answer = json.loads(
                catalog.discovery("tool_describe", sent, lambda _: '{"tools":{}}', original_args=original)
            )
            self.assertEqual(answer["unavailable"], names)
            self.assertEqual(set(answer["alternatives"].values()), set(actual))
            self.assertNotIn("chromatic_project_move", answer["alternatives"])
            self.assertNotIn("chromatic_project_rename", answer["alternatives"])
        write = {"names": ["chromatic_write_file"]}
        self.current.return_value = Access(engines.HERMRETRO_V3, child=True)
        self.assertEqual(catalog.describe_request(write, "chat", None, {}), write)
        self.assertIsNotNone(scope.authorize("tool_describe", write, "chat", None))
        self.assertIn(
            "error", catalog.discovery("tool_describe", {"names": ["write_file"]}, self.fail, original_args=write)
        )

    def test_cover_lookup_only_resolves_the_accessible_pixel_art_workflow(self):
        original = {"name": "hermretro:pixel-art", "file_path": "references/cover.md"}
        sent = guides.request(original, self.policy)
        self.assertEqual(sent, {**original, "file_path": "references/workflow.md"})
        self.assertIsNone(scope.authorize("skill_view", sent, "chat", None))
        self.assertEqual(guides.request(original, Access(engines.HERMRETRO_V2)), original)
        for args in ({**original, "name": "hermretro:engine-v3"}, {**original, "file_path": "../references/cover.md"}):
            self.assertEqual(guides.request(args, self.policy), args)
        with patch.object(guides, "allowed", return_value=False):
            self.assertEqual(guides.request(original, self.policy), original)

    def test_missing_report_fields_return_one_short_error_even_if_hermes_validated_first(self):
        message = "tool_call to 'chromatic_build_report' is missing required argument(s): title, summary."
        schema = {"required": ["title", "summary"], "properties": {"title": {"description": "x" * 2000}}}
        raw = json.dumps({"error": message + " Parameters schema: " + json.dumps(schema)})
        nested = json.dumps({"error": json.dumps({"error": message, "parameters": schema})})
        response = catalog.discovery("tool_call", {}, lambda _: raw)
        self.assertLess(len(response), 200)
        self.assertIn("title and summary", json.loads(response)["error"])
        self.assertIn("kind", json.loads(response)["error"])
        result = catalog.request({"input": [{"type": "function_call_output", "output": nested}]})
        shown = json.loads(result["request"]["input"][0]["output"])
        self.assertEqual(json.loads(shown["error"]), json.loads(response))
        self.current.return_value = Access(engines.HERMRETRO_V3, child=True)
        self.assertEqual(json.loads(catalog.discovery("tool_call", {}, lambda _: raw)), {"error": engines.REFUSAL})
        self.current.return_value = Access(engines.HERMRETRO_V2)
        self.assertEqual(catalog.discovery("tool_call", {}, lambda _: raw), raw)

    def test_fix_is_a_change_and_never_supplies_missing_evidence(self):
        name = "chromatic_build_report"
        change = {"kind": "fixed", "text": "Fixed input on retry"}
        original = {"changes": [change], "untested": ["Link cable"]}
        normalized = {**original, "changes": [{**change, "kind": "changed"}]}

        def wrap(value):
            return {"calls": [{"name": name, "arguments": value}]}

        self.assertEqual(v3_requests.request(name, original, "chat", None), normalized)
        self.assertEqual(v3_requests.request("tool_call", wrap(original), "chat", None), wrap(normalized))
        for changes in (["missing title and summary"], [{"kind": "invented"}], [change] * 9):
            bad = {"changes": changes}
            self.assertEqual(v3_requests.request(name, bad, "chat", None), bad)
        for limited in (Access(engines.HERMRETRO_V3, child=True), Access(engines.HERMRETRO_V2)):
            self.current.return_value = limited
            self.assertEqual(v3_requests.request(name, original, "chat", None), original)
