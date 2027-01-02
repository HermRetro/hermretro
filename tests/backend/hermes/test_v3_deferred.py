"""The V3 catalog should prevent bad calls without widening what this chat can run."""

import json
import unittest
from copy import deepcopy
from unittest.mock import Mock, patch

from backend.hermes import catalog, deferred, guides, scope, runtime_requests
from backend.library import Access
from backend.system import engines
from tests.support import isolated_home


class DeferredTools(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.policy = Access(engines.HERMRETRO)
        self.current = self.enterContext(patch.object(scope, "current", return_value=self.policy))

    def test_large_build_and_step_results_keep_their_frames_out_of_the_text_budget(self):
        for name, count in (("chromatic_rom_build", 19), ("chromatic_emulator_step", 1)):
            text = json.dumps({"buildRef": "original", "structuredContent": {"frame": 12}})
            image = {"type": "image_url", "image_url": {"url": "data:image/png;base64," + "A" * (120000 // count)}}
            envelope = {
                "_multimodal": True,
                "content": [{"type": "text", "text": text}, *[image] * count],
                "text_summary": text,
                "meta": {"tool": name, "images": count},
            }
            raw = json.dumps(envelope)
            call = {"name": name, "arguments": {}}
            for tool, args in ((name, {}), ("tool_call", {"calls": [call]})):
                self.assertEqual(catalog.discovery(tool, args, Mock(return_value=raw)), envelope)
                self.assertIs(catalog.discovery(tool, args, Mock(return_value=envelope)), envelope)
            for calls in ([call, call], [{"name": "read_file"}], [{"name": "chromatic_session_status"}]):
                self.assertIs(catalog.discovery("tool_call", {"calls": calls}, Mock(return_value=raw)), raw)
            for bad in (raw[:-1], raw.replace("data:image/png", "file"), raw.replace("original", "different", 1)):
                self.assertIs(catalog.discovery(name, {}, Mock(return_value=bad)), bad)
            with patch.object(scope, "current", return_value=Access(engines.ORIGINAL)):
                self.assertEqual(catalog.discovery(name, {}, Mock(return_value=raw)), envelope)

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
            self.assertEqual(catalog._schema(name, original, Access(engines.ORIGINAL)), original)
        calls = [{"name": "chromatic_emulator_step", "arguments": {"inputs": "a:1"}}] * 11
        self.assertIsNotNone(scope.authorize("tool_call", {"calls": calls}, "chat", None))

    def test_catalog_places_the_target_inside_the_single_call_and_keeps_its_fields_open(self):
        for key in ("parameters", "input_schema"):
            tool = {"name": "tool_call", key: {"properties": {"calls": {"type": "array"}}}}
            shown = catalog.request({"tools": [tool]})["request"]["tools"][0]
            self.assertIn("direct", shown["description"])
            params = shown[key]
            calls = params["properties"]["calls"]
            self.assertFalse(params["additionalProperties"])
            self.assertIn('"name":"chromatic_project_inspect","arguments":{"summary":true}', calls["description"])
            item = calls["items"]
            self.assertEqual(item["required"], ["name"])
            self.assertFalse(item["additionalProperties"])
            self.assertEqual(item["properties"]["name"]["minLength"], 1)
            options = item["properties"]["arguments"]
            self.assertEqual(options["type"], "object")
            self.assertNotIn("additionalProperties", options)
            tool[key]["properties"]["calls"]["items"] = {"required": ["name", "arguments"]}
            restricted = Mock(visible=Mock(return_value=False))
            hidden = deferred.schema("tool_call", tool, restricted)
            self.assertNotIn("chromatic_project_inspect", str(hidden))
            self.assertEqual(hidden[key]["properties"]["calls"]["items"]["required"], ["name", "arguments"])
        no_args = {"calls": [{"name": "chromatic_session_status"}]}
        self.assertIsNone(scope.authorize("tool_call", no_args, "chat", None))

    def test_missing_or_misplaced_targets_never_run_even_with_recognizable_arguments(self):
        for options in ({"inputs": "a:1"}, {"changes": []}, {"title": "Race"}, {"path": "src/main.c"}):
            encoded = json.dumps([{"arguments": options}])
            for request in (
                {"calls": [{"arguments": options}]},
                {"calls": encoded},
                {"calls": encoded[:-1]},
                {"calls": encoded[:-1], "name": "chromatic_game_info"},
            ):
                sent = runtime_requests.request("tool_call", request, "chat", None)
                self.assertIs(sent, request)
                refusal = scope.authorize("tool_call", sent, "chat", None)
                self.assertEqual(refusal["action"], "block")
                message = refusal["message"]
                self.assertNotIn("chromatic_game_info", message)
                if "name" in request:
                    self.assertIn("Move name inside calls[0]", message)
                elif isinstance(request["calls"], str):
                    self.assertIn("calls was a string", message)
                else:
                    self.assertIn("one call", message)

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
        self.assertEqual(deferred.search_page(original, Access(engines.ORIGINAL)), (original, None))

    def test_search_never_replays_a_different_call_or_discards_invalid_arguments(self):
        many = {"queries": [str(index) for index in range(16)]}
        answer = json.loads(catalog.discovery("tool_search", many, lambda _: '{"tools":{}}'))
        self.assertEqual(answer["next"]["queries"], many["queries"][7:14])
        self.assertEqual(answer["remainingAfterNext"], many["queries"][14:])
        valid = {"queries": ["game"] * 10}
        for args in ({"queries": [*valid["queries"], None]}, {**valid, "other": True}, {**valid, "limit": "3"}):
            self.assertEqual(deferred.search_page(args, self.policy), (args, None))
        sent, _ = deferred.search_page(valid, self.policy)
        self.current.return_value = Access(engines.ORIGINAL)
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
        self.current.return_value = Access(engines.HERMRETRO, child=True)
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
        self.assertEqual(guides.request(original, Access(engines.ORIGINAL)), original)
        for args in (
            {**original, "name": "hermretro:engine-authoring"},
            {**original, "file_path": "../references/cover.md"},
        ):
            self.assertEqual(guides.request(args, self.policy), args)
        with patch.object(guides, "allowed", return_value=False):
            self.assertEqual(guides.request(original, self.policy), original)

    def test_unknown_emulator_fields_keep_the_refusal_and_give_one_scoped_retry(self):
        for action, bad, hint in (
            ("run", "debug, frames, scale", "initialFrames"),
            ("step", "name, startFrame", "expect.variables"),
            ("step", "romPath", "chromatic_emulator_run"),
            ("step", "button", "at least one frame"),
            ("status", "actions, checkOnly", "{}"),
            ("observe", "length", "current frame"),
            ("inspect", "heartbeat", "view:symbols"),
        ):
            name = "chromatic_emulator_" + action
            error = f"{bad}: not a parameter of {name}. The tool was NOT invoked. Valid parameters: testStart, romPath."
            raw = json.dumps({"error": error, "error_type": "invalid_arguments"})
            dispatch = Mock(return_value=raw)
            result = catalog.discovery("tool_call", {}, dispatch)
            dispatch.assert_called_once_with({})
            self.assertEqual(json.loads(result)["error_type"], "invalid_arguments")
            for part in (name, bad, "did not run", hint):
                self.assertIn(part, result)
            self.assertNotIn("testStart", result)
            self.assertEqual(deferred.validation(result, self.policy, catalog._schema), result)
            nested = json.dumps({"error": raw})
            block = {"type": "function_call_output", "output": nested}
            outgoing = catalog.request({"input": [block]})["request"]["input"][0]
            self.assertEqual(json.loads(outgoing["output"])["error"], result)
            self.assertEqual(block["output"], nested)
            self.assertIs(deferred.validation(raw, Access(engines.ORIGINAL), catalog._schema), raw)
            for other in (raw.replace("invalid_arguments", "error"), json.dumps({"error": error}), raw[:-1]):
                self.assertIs(deferred.validation(other, self.policy, catalog._schema), other)

    def test_missing_paths_get_the_exact_field_without_inventing_a_target(self):
        for name, field in (("chromatic_graphics_analyze", "assetPath"), ("chromatic_project_script", "script")):
            refusal = f"tool_call to '{name}' is missing required argument(s): {field}. The tool was NOT invoked."
            schema = {"required": [field], "properties": {field: {"type": "string"}}}
            raw = json.dumps({"error": refusal + " Parameters schema: " + json.dumps(schema)})
            message = json.loads(catalog.discovery("tool_call", {}, Mock(return_value=raw)))["error"]
            self.assertIn(field, message)
            self.assertIn("did not run", message)
            self.assertNotIn("Parameters schema", message)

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
        self.current.return_value = Access(engines.HERMRETRO, child=True)
        self.assertEqual(json.loads(catalog.discovery("tool_call", {}, lambda _: raw)), {"error": engines.REFUSAL})
        self.current.return_value = Access(engines.ORIGINAL)
        self.assertIn("error", json.loads(catalog.discovery("tool_call", {}, lambda _: raw)))

    def test_fix_is_a_change_and_never_supplies_missing_evidence(self):
        name = "chromatic_build_report"
        change = {"kind": "fixed", "text": "Fixed input on retry"}
        original = {"changes": [change], "untested": ["Link cable"]}
        normalized = {**original, "changes": [{**change, "kind": "changed"}]}

        def wrap(value):
            return {"calls": [{"name": name, "arguments": value}]}

        self.assertEqual(runtime_requests.request(name, original, "chat", None), normalized)
        self.assertEqual(runtime_requests.request("tool_call", wrap(original), "chat", None), wrap(normalized))
        for changes in (["missing title and summary"], [{"kind": "invented"}], [change] * 9):
            bad = {"changes": changes}
            self.assertEqual(runtime_requests.request(name, bad, "chat", None), bad)
        for limited in (Access(engines.HERMRETRO, child=True), Access(engines.ORIGINAL)):
            self.current.return_value = limited
            self.assertEqual(runtime_requests.request(name, original, "chat", None), original)
