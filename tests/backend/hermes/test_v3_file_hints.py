"""V3 file feedback is advisory. Hermes still authorizes and executes each call exactly once."""

import json
import os
import unittest
from dataclasses import replace
from unittest.mock import Mock, patch

from backend.hermes import catalog, host, project_feedback, project_files, scope
from backend.library import Access
from backend.system import engines
from tests.support import isolated_home, make_c_game


class FileHints(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_c_game(self.home.base, "Beacon")
        registry = host.registry()
        row = registry.upsert(str(self.root), engine=engines.HERMRETRO_V3)
        registry.bind(row["id"], "chat", host.profile_identity())
        self.access = scope.current("chat")

    def test_schema_explains_local_search_and_text_read_limits_without_caching_state(self):
        schema = {"parameters": {"properties": {"path": {"type": "string"}}}}
        for name, expected in (
            ("read_file", ["text only", "absentOptionalFiles", "chromatic_graphics_analyze", "assetPath"]),
            ("search_files", ["Omit path for src/", "SDK folder", "gbdk:gb.h"]),
        ):
            first = catalog._schema(name, schema, self.access)
            description = first["parameters"]["properties"]["path"]["description"]
            for text in expected:
                self.assertIn(text, description)
            (self.root / "play-routes.json").touch()
            self.assertEqual(catalog._schema(name, schema, self.access), first)

    def test_summary_refreshes_current_files_but_never_reports_another_games_files(self):
        response = {
            "ok": True,
            "engine": self.access.engine,
            "result": {"structuredContent": {"projectRoot": str(self.root)}},
        }
        before = project_feedback.summary(response, "", "chat")
        self.assertIn("play-routes.json", before["absentOptionalFiles"])
        routes = self.root / "play-routes.json"
        routes.write_text("{}")
        after = project_feedback.summary(response, "", "chat")
        self.assertNotIn("play-routes.json", after["absentOptionalFiles"])
        self.assertEqual(after["readBeforeReplacing"], ["play-routes.json"])
        os.link(routes, self.root / "alias.json")
        self.assertNotIn("play-routes.json", json.dumps(project_feedback.summary(response, "", "chat")))
        self.assertEqual(project_feedback.optional_files(self.root, self.access.engine, "", "other"), {})
        self.assertEqual(project_feedback.optional_files(self.home.base, self.access.engine, "", "chat"), {})
        response["engine"] = engines.HERMRETRO_V2
        self.assertNotIn("absentOptionalFiles", json.dumps(project_feedback.summary(response, "", "chat")))

    def test_png_example_requires_a_readable_output_and_preserves_the_script_result(self):
        path = self.root / "art/cover.PNG"
        path.parent.mkdir()
        path.touch()
        changed = {"ok": True, "changed": ["src/main.c", "art/cover.PNG"], "output": "kept"}

        def run(result):
            args = {"script": "art/make.py"}
            native = Mock(return_value=json.dumps(result))
            raw = catalog.discovery("chromatic_project_script", args, native, "chat")
            native.assert_called_once_with(args)
            return json.loads(raw)

        result = run(changed)
        tool, image = next(iter(result.pop("pngExample").items()))
        self.assertEqual(tool, "chromatic_graphics_analyze")
        self.assertEqual(image, {"assetPath": "art/cover.PNG"})
        self.assertTrue(scope.permitted(self.access, tool, image))
        self.assertEqual(result, changed)
        for bad in ({**changed, "ok": False}, {**changed, "changed": ["../other.png"]}):
            self.assertEqual(run(bad), bad)
        os.link(path, self.root / "alias.png")
        self.assertEqual(run(changed), changed)

    @staticmethod
    def refused(target, hunk):
        return {
            "success": False,
            "error": "Patch validation failed (no files were modified):\n"
            f"  • {target}: hunk {hunk} (no hint) not found — Found 2 matches for old_string. Provide more context.",
        }

    def test_patch_feedback_preserves_the_refusal_and_exemplifies_unique_source_lines(self):
        main = self.root / "src/main.c"
        routes = self.root / "play-routes.json"
        main.write_text("void first(void) {\n    step();\n}\nvoid second(void) {\n    wait();\n}\n")
        routes.write_text('{\n  "one": {\n    "screens": [1]\n  },\n  "two": {\n    "screens": [1]\n  }\n}\n')
        text = (
            "*** Begin Patch\n*** Update File: src/main.c\n@@\n void first(void) {\n+    init();\n@@\n }\n+// ready\n"
            '*** Update File: play-routes.json\n@@\n     "screens": [1]\n   }\n+// next\n*** End Patch'
        )
        original = {"patch": text}
        sent = project_files.request("patch", original, self.access)
        for path, hunk in ((main, 2), (routes, 1)):
            source = path.read_text()
            failure = self.refused(path, hunk)
            native = Mock(return_value=json.dumps(failure))
            for request in (original, sent):
                raw = catalog.discovery("patch", sent, native, "chat", original_args=request)
                native.assert_called_once_with(sent)
                native.reset_mock()
                result = json.loads(raw)
                hint = result.pop("patchContext")
                self.assertEqual(result, failure)
                self.assertEqual(hint["hunk"], hunk)
                self.assertEqual(len(hint["examples"]), 2)
                for example in hint["examples"]:
                    self.assertEqual(source.count(example["context"]), 1)
                    self.assertTrue(source.split("\n", example["line"] - 1)[-1].startswith(example["context"]))
                self.assertEqual(path.read_text(), source)

    def test_unique_context_keeps_commas_after_repeated_json_braces(self):
        path = self.root / "play-routes.json"
        path.write_text('[\n  {"a":1\n  },\n  {"b":2\n  }\n]\n')
        args = {"patch": f"*** Update File: {path}\n@@\n   }}\n+code"}
        refused = json.dumps(self.refused(path, 1))
        result = json.loads(project_files.feedback("patch", args, refused, self.access))
        contexts = [item["context"] for item in result["patchContext"]["examples"]]
        self.assertEqual(contexts, ['  {"a":1\n  },', '  {"b":2\n  }'])

    def test_unavailable_or_uncertain_context_never_replaces_a_native_error(self):
        path = self.root / "src/main.c"
        refusal = json.dumps(self.refused(path, 1))
        args = {"patch": f"*** Update File: {path}\n@@\n }}\n+code"}
        for access in (
            replace(self.access, child=True),
            Access(engines.HERMRETRO_V2, self.root),
            Access(self.access.engine, make_c_game(self.home.base, "Other")),
        ):
            with patch("backend.library.source_files.read", side_effect=AssertionError):
                self.assertIs(project_files.feedback("patch", args, refusal, access), refusal)
        for content in (b"}\n" * 80, b"\xff\n}\n", b"\0\n}\n", b"x" * 131073):
            path.write_bytes(content)
            self.assertIs(project_files.feedback("patch", args, refusal, self.access), refusal)
        path.write_text("first\n}\nsecond\n}\n")
        os.link(path, self.root / "alias.c")
        self.assertIs(project_files.feedback("patch", args, refusal, self.access), refusal)
