"""The model can recover every read from its current context, including after compaction."""

import json
import unittest
from unittest.mock import patch

from backend.hermes import catalog, file_feedback
from backend.system import engines


def pair(name, value, identifier="one", path="a.c"):
    return [
        {
            "role": "assistant",
            "tool_calls": [{"id": identifier, "function": {"name": name, "arguments": json.dumps({"path": path})}}],
        },
        {"role": "tool", "tool_call_id": identifier, "content": value},
    ]


class FileFeedback(unittest.TestCase):
    def test_only_identical_reads_with_the_original_still_in_context(self):
        raw = json.dumps({"content": "x" * 1500})
        changed = json.dumps({"content": "y" * 1500})
        first = pair("read_file", raw)
        second = pair("read_file", raw, "two")
        rest = pair("read_file", raw, "three", "b.c") + pair("read_file", changed, "four")
        messages = first + second + rest
        result = file_feedback.compact(messages)
        self.assertEqual(result[:2], first)
        self.assertIn("unchanged", result[3]["content"])
        self.assertEqual(result[4:], rest)
        self.assertEqual(file_feedback.compact(second), second)
        self.assertEqual(messages[3]["content"], raw)

    def test_patch_locations_keep_lint_and_session_keeps_original(self):
        diff = "--- a/a.c\n+++ b/a.c\n@@ -1 +3 @@\n+" + "x" * 600
        data = {
            "success": True,
            "diff": diff,
            "files_modified": ["a.c"],
            "resolved_path": "a.c",
            "lint": {"status": "ok"},
        }
        raw = json.dumps(data)
        messages = pair("patch", raw)
        with patch.object(catalog, "_policy", return_value=catalog.Access(engines.HERMRETRO)):
            model = catalog.request({"messages": messages})["request"]["messages"]
        summary = json.loads(model[1]["content"])
        self.assertEqual(summary["changes"], {"hunks": 1, "startLines": [3]})
        self.assertEqual(summary["lint"], data["lint"])
        self.assertLess(len(model[1]["content"]), len(raw) // 3)
        self.assertEqual(messages[1]["content"], raw)
        for change in ({"success": False}, {"files_modified": ["a", "b"]}, {"error": "failed"}, {"warning": "inspect"}):
            original = pair("patch", json.dumps({**data, **change}))
            self.assertEqual(file_feedback.compact(original), original)
        with patch.object(catalog, "_policy", return_value=catalog.Access(engines.SCRATCH)):
            self.assertEqual(catalog.request({"messages": messages})["request"]["messages"], messages)

    def test_responses_and_content_blocks_keep_unrelated_results(self):
        raw = json.dumps({"content": "z" * 900})
        options = {"path": "a.c"}
        calls = [
            {"type": "function_call", "name": "read_file", "call_id": "a", "arguments": options},
            {"type": "function_call_output", "call_id": "a", "output": raw},
        ]
        blocks = [
            {"role": "assistant", "content": [{"type": "tool_use", "name": "read_file", "id": "b", "input": options}]},
            {"role": "user", "content": [{"type": "tool_result", "tool_use_id": "b", "content": raw}]},
        ]
        self.assertIn("unchanged", file_feedback.compact(calls + blocks)[-1]["content"][0]["content"])
        self.assertIn("unchanged", file_feedback.compact(blocks + calls)[-1]["output"])
        self.assertEqual(file_feedback.compact(calls + pair("another", raw)), calls + pair("another", raw))


class SourceFeedback(unittest.TestCase):
    path = "/game/src/main.c"

    def write(self, content, **extra):
        result = {"verified": True, "files_modified": [self.path], "resolved_path": self.path, **extra}
        messages = pair("write_file", json.dumps(result), path=self.path)
        messages[0]["tool_calls"][0]["function"]["arguments"] = {"path": self.path, "content": content}
        return messages

    def test_playable_hint_once_on_a_verified_loop_edit_and_never_after_build(self):
        loop = self.write("void main(void) { for (;;) vsync(); }")
        pre = self.write("void draw(void) {}")
        messages = pre + loop + loop
        with patch.object(catalog, "_policy", return_value=catalog.Access(engines.HERMRETRO)):
            result = catalog.request({"messages": messages})["request"]["messages"]
        self.assertIn("chromatic_rom_build", result[3]["content"])
        self.assertIn("chromatic_c_check", result[3]["content"])
        for item in (result[1], result[5], file_feedback.compact(pair("chromatic_rom_build", "{}") + loop)[-1]):
            self.assertNotIn("notice", item["content"])
        for props in ({"verified": False}, {"error": "failed"}, {"warning": "recheck"}):
            failed = self.write("void main(void) {}", **props)
            self.assertEqual(file_feedback.compact(failed), failed)
        self.assertNotIn("notice", loop[1]["content"])

    def test_patch_and_single_wrapped_write_offer_the_same_optional_build(self):
        raw = json.dumps(
            {
                "success": True,
                "files_modified": [self.path],
                "diff": "--- a/main.c\n+++ b/main.c\n@@ -0,0 +1 @@\n+    game_loop();",
            }
        )
        result = file_feedback.compact(pair("patch", raw, path=self.path))
        self.assertIn("chromatic_rom_build", result[-1]["content"])
        messages = self.write("void main(void) {}")
        call = messages[0]["tool_calls"][0]
        inner = call["function"]
        call["function"] = {"name": "tool_call", "arguments": json.dumps({"calls": [inner]})}
        self.assertIn("chromatic_rom_build", file_feedback.compact(messages)[-1]["content"])
        call["function"]["arguments"] = {"calls": [inner, inner]}
        self.assertEqual(file_feedback.compact(messages), messages)

    def test_overlapping_reads_retain_changed_lines_and_truncation(self):
        body = ["one", "a" * 240, "three", "b" * 220]
        written = self.write("\n".join(body))

        def read(path, text):
            return pair("read_file", json.dumps({"content": text, "truncated": True, "total_lines": 5}), path=path)

        numbered = f"2|{body[1]}\n3|changed\n4|{body[3]}"
        second = read(self.path, numbered)
        answer = json.loads(file_feedback.compact(written + second)[-1]["content"])
        self.assertIn("3|changed", answer["content"])
        self.assertEqual(answer["content"].count("unchanged"), 2)
        self.assertTrue(answer["truncated"])
        self.assertEqual(answer["total_lines"], 5)
        first = read(self.path, "1|one\n" + numbered)
        self.assertIn("unchanged", file_feedback.compact(first + second)[-1]["content"])
        self.assertEqual(file_feedback.compact(second), second)
        for path, content in (
            ("other.c", numbered),
            (self.path, "garbage\n" + numbered),
            (self.path, numbered + "\n4|duplicate"),
        ):
            original = read(path, content)
            self.assertEqual(file_feedback.compact(written + original)[-2:], original)

    def test_reverted_lines_and_requested_small_windows_are_visible(self):
        original = json.dumps({"content": "7|" + "a" * 500})
        changed = json.dumps({"content": "7|" + "b" * 500})
        first = pair("read_file", original)
        reverted = file_feedback.compact(first + pair("read_file", changed) + first)
        self.assertEqual(reverted[-1]["content"], original)
        explicit = pair("read_file", original)
        explicit[0]["tool_calls"][0]["function"]["arguments"] = {"path": "a.c", "offset": 7, "limit": 16}
        self.assertEqual(file_feedback.compact(first + explicit)[-1]["content"], original)

    def test_block_text_and_multimodal_results(self):
        content = "20|" + "a" * 500
        read = pair("read_file", json.dumps({"content": content}))
        read[1]["content"] = [{"type": "text", "text": read[1]["content"]}]
        self.assertIn("unchanged", file_feedback.compact(read + read)[-1]["content"][0]["text"])
        read[1]["content"].append({"type": "image"})
        self.assertEqual(file_feedback.compact(read + read), read + read)

    def test_bulk_generation_advice_is_bounded_and_only_on_success(self):
        large = self.write("x" * 8200)
        small = self.write("void foo() {}")
        failed = self.write("x" * 8200, verified=False)
        result = file_feedback.compact(small + failed + large + large)
        self.assertIn("chromatic_project_script", result[5]["content"])
        for i in (1, 3, 7):
            self.assertNotIn("notice", result[i]["content"])


class RequestFeedback(unittest.TestCase):
    def test_schema_overlap_only_replaces_identical_tools_in_this_request(self):
        schema = {"description": "a" * 600}
        changed = {"description": "b" * 600}
        first = pair("tool_describe", json.dumps({"tools": {"a": schema, "b": schema}}))
        search = {
            "results": [{"query": "test", "matches": ["a", "b", "c"]}],
            "tools": {"a": schema, "b": changed, "c": schema},
        }
        second = pair("tool_search", json.dumps(search))
        for engine in engines.ENGINES:
            with patch.object(catalog, "_policy", return_value=catalog.Access(engine)):
                result = catalog.request({"messages": first + second})["request"]["messages"]
                reply = json.loads(result[-1]["content"])
                self.assertEqual(reply["results"], search["results"])
                if engine == engines.MODRETRO:
                    self.assertEqual(reply, search)
                else:
                    self.assertIn("unchanged", reply["tools"]["a"])
                self.assertEqual(reply["tools"]["b"], changed)
                self.assertEqual(reply["tools"]["c"], schema)
                alone = catalog.request({"messages": second})["request"]["messages"]
                self.assertEqual(json.loads(alone[-1]["content"]), search)
        self.assertEqual(json.loads(second[1]["content"]), search)

    def test_guide_changes_warnings_and_media_are_preserved(self):
        page = {"success": True, "content": "test" * 200}
        first = pair("skill_view", json.dumps(page))
        changed = pair("skill_view", json.dumps({**page, "content": "new" * 200}))
        warned = pair("skill_view", json.dumps({**page, "warning": "check"}))
        media = pair("skill_view", [{"type": "text", "text": first[1]["content"]}, {"type": "image"}])
        result = file_feedback.compact(first + first + changed + warned + media)
        self.assertEqual(result[:2], first)
        self.assertIn("unchanged", result[3]["content"])
        self.assertEqual(result[4:], changed + warned + media)

    def test_modretro_does_not_receive_c_workflow_hints(self):
        path = "plugins/main.c"
        messages = pair(
            "write_file", json.dumps({"verified": True, "files_modified": [path], "resolved_path": path}), path=path
        )
        messages[0]["tool_calls"][0]["function"]["arguments"] = {"path": path, "content": "void main(void) {}" * 800}
        with patch.object(catalog, "_policy", return_value=catalog.Access(engines.MODRETRO)):
            result = catalog.request({"messages": messages})["request"]["messages"]
        self.assertEqual(result, messages)

    def test_only_routine_compilation_lines_on_success_with_full_log(self):
        warning = "Compiling: src/bad.c warning near line 3\n"
        build = {
            "stdout": "Compiling: src/main.c\n" * 20 + warning,
            "success": True,
            "logPath": "build/log",
            "diagnostics": ["inspect"],
        }

        def call(**extra):
            return pair("chromatic_rom_build", json.dumps({"structuredContent": {**build, **extra}}))

        result = json.loads(file_feedback.compact(call())[-1]["content"])["structuredContent"]
        self.assertEqual(result, {**build, "stdout": warning, "compileLinesHidden": 20})
        for messages in (call(success=False), call(logPath=None)):
            self.assertEqual(file_feedback.compact(messages), messages)
