"""Resolve conventional names only within this chat's active V3 project."""

import json
import os
import unittest
from dataclasses import replace
from unittest.mock import Mock, patch

from backend.hermes import catalog, file_feedback, host, project_feedback, project_files, scope, runtime_requests
from backend.library import Access
from backend.system import engines
from tests.support import isolated_home, make_c_game


class ProjectFiles(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_c_game(self.home.base, "Beacon")
        registry = host.registry()
        row = registry.upsert(str(self.root), engine=engines.HERMRETRO)
        registry.bind(row["id"], "chat", host.profile_identity())
        self.access = scope.current("chat")

    def test_an_unavailable_managed_cover_points_to_the_editable_source(self):
        target = "chromatic_game_info"
        for path in ("cover.png", str(self.root / "cover.png"), (self.root / "cover.png").as_uri()):
            args = {"cover": path}
            wrapped = {"calls": [{"name": target, "arguments": args}]}
            for name, options in ((target, args), ("tool_call", wrapped)):
                refusal = scope.authorize(name, options, "chat", None)
                self.assertEqual(refusal["action"], "block")
                self.assertIn("art/cover.png", refusal["message"])
        self.assertFalse((self.root / "cover.png").exists())
        self.assertEqual(scope.authorize(target, {"cover": "../cover.png"}, "chat", None)["message"], engines.REFUSAL)
        for value in (False, None, " ", 1, ["art/cover.png"], {"path": "art/cover.png"}):
            with self.subTest(value=value):
                self.assertIn("PNG path", scope.authorize(target, {"cover": value}, "chat", None)["message"])
        self.assertIsNone(scope.authorize(target, {}, "chat", None))

    def test_file_schemas_distinguish_new_files_and_patch_paths(self):
        for name, tip in [
            ("write_file", "Write new files directly"),
            ("patch", "absolute paths for moves"),
            ("read_file", "Game-relative paths"),
            ("search_files", "Game-relative paths"),
        ]:
            schema = {"description": "native", "parameters": {"properties": {"path": {"type": "string"}}}}
            self.assertIn(tip, json.dumps(catalog._schema(name, schema, self.access)))
            self.assertNotIn(tip, json.dumps(schema))

    def test_empty_boot_selects_only_one_standard_readable_game_rom(self):
        name = "chromatic_emulator_run"
        build = self.root / "build"
        rom = build / "game.gbc"
        expected = {"romPath": str(rom)}
        self.assertEqual(runtime_requests.request(name, {}, "chat", None), expected)
        self.assertTrue(scope.permitted(self.access, name, expected))
        request = {"calls": [{"name": name}]}
        result = runtime_requests.request("tool_call", request, "chat", None)
        self.assertEqual(result["calls"][0]["arguments"], expected)
        self.assertNotIn("arguments", request["calls"][0])
        restart = {"restart": True, "initialFrames": 0, "includeImages": True}
        for options in (
            {"restart": True},
            {**restart, "debugMode": "rom", "scale": 2},
            {**restart, "cgb": True, "scale": 3},
            {**restart, "cgb": False},
            {**restart, "recording": {}},
            {"initialFrames": 90, "includeImages": True, "scale": 4},
            restart,
            {**restart, "initialFrames": 3600},
            *({**restart, "scale": scale} for scale in range(1, 7)),
        ):
            self.assertEqual(runtime_requests.request(name, options, "chat", None), {**expected, **options})
            wrapped = {"calls": [{"name": name, "arguments": options}]}
            sent = runtime_requests.request("tool_call", wrapped, "chat", None)
            self.assertEqual(sent["calls"][0]["arguments"], {**expected, **options})
            self.assertIsNone(scope.authorize("tool_call", sent, "chat", None))
        for option in (
            {"restart": False},
            {"restart": 1},
            {"verify": "check"},
            {"romPath": "build/other.gb"},
            {**restart, "verify": "check"},
            {**restart, "recording": {"outputPath": "recordings"}},
            {**restart, "recording": True},
            {**restart, "debugMode": "source"},
            {**restart, "cgb": 1},
            {**restart, "includeImages": 1},
            {**restart, "initialFrames": True},
            {**restart, "initialFrames": -1},
            {**restart, "initialFrames": 3601},
            {**restart, "scale": 7},
            {**restart, "scale": 0},
            {**restart, "scale": False},
            {**restart, "scale": 6.0},
            {"restart": True, "scale": 2, "includeImages": False},
            {**restart, "romPath": ""},
        ):
            self.assertIs(runtime_requests.request(name, option, "chat", None), option)
        second = build / "game.gb"
        second.write_bytes(rom.read_bytes())
        self.assertEqual(runtime_requests.request(name, {}, "chat", None), {})
        self.assertIs(runtime_requests.request(name, restart, "chat", None), restart)
        second.rename(build / "other.gb")
        os.link(rom, build / "copy.gbc")
        self.assertEqual(runtime_requests.request(name, {}, "chat", None), {})
        self.assertIs(runtime_requests.request(name, restart, "chat", None), restart)

    def test_implicit_image_and_header_requests_use_only_one_readable_rom(self):
        rom = str(self.root / "build/game.gbc")
        for tool, options, result in (
            ("rom_inspect", {}, {"romPath": rom}),
            (
                "emulator_run",
                {"restart": True, "scale": 4},
                {"romPath": rom, "restart": True, "scale": 4, "includeImages": True},
            ),
        ):
            name = "chromatic_" + tool
            direct = runtime_requests.request(name, options, "chat", None)
            self.assertEqual(direct, result)
            self.assertIsNone(scope.authorize(name, direct, "chat", None))
            wrapped = {"calls": [{"name": name, "arguments": options}]}
            sent = runtime_requests.request("tool_call", wrapped, "chat", None)
            self.assertEqual(scope.wrapped(sent), (name, result))
            self.assertIsNone(scope.authorize("tool_call", sent, "chat", None))
            self.assertIs(runtime_requests.request("tool_call", sent, "chat", None), sent)
        (self.root / "build/game.gb").write_bytes(b"another build")
        for name, options in (("chromatic_rom_inspect", {}), ("chromatic_emulator_run", {"scale": 4})):
            self.assertIs(runtime_requests.request(name, options, "chat", None), options)

    def test_compiler_log_shorthand_is_read_only_and_bound_to_the_current_project(self):
        path = self.root / "build" / "logs" / "game.gbc.log"
        path.parent.mkdir()
        path.write_text("compiler")
        args = {"path": "build/logs/game.gbc.log"}
        self.assertEqual(project_files.request("read_file", args, self.access), {"path": str(path)})
        self.assertIs(project_files.request("write_file", args, self.access), args)
        os.link(path, path.with_suffix(".copy"))
        self.assertIs(project_files.request("read_file", args, self.access), args)

    def test_build_search_rechecks_the_tree_and_never_allows_writes(self):
        build = self.root / "build"
        symbols = build / "game.gbc.debug" / "game.sym"
        symbols.write_text("score")
        for path in ("build", "./build/", "build/game.gbc.debug", "build/game.gbc.debug/game.sym"):
            args = {"path": path, "pattern": "score"}
            target = {**args, "path": str(self.root / path)}
            self.assertEqual(project_files.request("search_files", args, self.access), target)
            for name in ("read_file", "write_file", "patch"):
                self.assertIs(project_files.request(name, args, self.access), args)
        args = {"path": "build", "pattern": "*.sym"}
        active = project_files.request("search_files", args, self.access)
        os.link(symbols, build / "alias.sym")
        self.assertIs(project_files.request("search_files", args, self.access), args)
        result = project_files.response("search_files", active, args, self.fail, self.access)
        self.assertIn("error", json.loads(result))

    def test_short_writes_and_single_file_patches_keep_the_native_request_and_its_result(self):
        for name, fields in [
            ("patch", {"old_string": "void main", "new_string": "int main"}),
            ("write_file", {"content": "new text"}),
        ]:
            for path in ("./src/main.c", "scratch/map.py", "assets/art/icons.py", "play-routes.json", "README.md"):
                with self.subTest(name=name, path=path):
                    original = {"path": path, **fields}
                    target = str(self.root / path)
                    effective = project_files.request(name, original, self.access)
                    self.assertEqual(effective, {"path": target, **fields})
                    self.assertEqual(original["path"], path)
                    self.assertIsNone(scope.authorize(name, effective, "chat", None))
                    result = {"files_modified": [target], "verified": True}
                    run = Mock(return_value=json.dumps(result))
                    raw = catalog.discovery(name, effective, run, "chat", original_args=original)
                    self.assertEqual(json.loads(raw), {"resolvedPath": target, **result})
                    run.assert_called_once_with(effective)
                    rejected = '{"error":"Read the file before overwriting it"}'
                    run = Mock(return_value=rejected)
                    self.assertEqual(catalog.discovery(name, effective, run, "chat", original_args=original), rejected)
                    run.assert_called_once_with(effective)

    def test_resolved_script_keeps_exact_spelling_in_compact_feedback(self):
        path = "scratch/make_map.py"
        target = self.root / path
        target.parent.mkdir(exist_ok=True)
        target.write_text("pass")
        original = {"path": path, "content": "pass"}
        effective = project_files.request("write_file", original, self.access)
        result = {"verified": True, "files_modified": [str(target)]}
        raw = catalog.discovery("write_file", effective, lambda _: json.dumps(result), "chat", original_args=original)
        self.assertEqual(json.loads(raw)["script"], path)
        call = {"name": "write_file", "arguments": original}
        messages = [
            {"role": "assistant", "tool_calls": [{"id": "w", "function": call}]},
            {"role": "tool", "tool_call_id": "w", "content": raw},
        ]
        response = file_feedback.compact(messages, studio=True, composed=True)
        short = json.loads(response[1]["content"])
        self.assertEqual(short["script"], path)
        self.assertTrue(short["modified"])
        self.assertIn("chromatic_project_script", short["notice"])
        self.assertEqual(messages[1]["content"], raw)

    def test_managed_card_shortcuts_only_resolve_for_existing_safe_reads(self):
        for name in ("game.json", "cover.png"):
            path = self.root / name
            path.touch(exist_ok=True)
            args = {"path": name}
            for tool in ("read_file", "search_files"):
                sent = project_files.request(tool, args, self.access)
                self.assertEqual(sent, {"path": str(path)})
                self.assertTrue(scope.permitted(self.access, tool, sent))
            for tool in ("write_file", "patch"):
                self.assertIs(project_files.request(tool, args, self.access), args)
            os.link(path, self.root / (name + ".copy"))
            self.assertIs(project_files.request("read_file", args, self.access), args)

    def test_dot_is_a_narrow_read_and_missing_optional_files_stay_missing(self):
        for name, relative in [("read_file", "gbdk.json"), ("search_files", "src")]:
            self.assertEqual(
                project_files.request(name, {"path": "."}, self.access), {"path": str(self.root / relative)}
            )
        for name in ("play-routes.json", "README.md"):
            args = {"path": name}
            self.assertIs(project_files.request("read_file", args, self.access), args)
            (self.root / name).touch()
            self.assertEqual(project_files.request("read_file", args, self.access), {"path": str(self.root / name)})
        directory = {"path": "art"}
        self.assertIs(project_files.request("read_file", directory, self.access), directory)

    def test_a_build_reports_only_truly_absent_files_and_preserves_plan_diagnostics(self):
        response = {
            "ok": True,
            "engine": self.access.engine,
            "result": {"structuredContent": {"projectRoot": str(self.root), "success": True}},
        }

        def report():
            with patch.object(host.build.pipeline, "after_build", return_value={"pending": 2}):
                result = project_feedback.after_build(response, {}, "", "chat")
            self.assertEqual(result["testPlan"], {"pending": 2})
            return result.get("absentOptionalFiles")

        plan = "docs/game/TEST-PLAN.md"
        self.assertEqual(report(), ["README.md", "play-routes.json", plan])
        for target in ("play-routes.json", str(self.root / "play-routes.json"), plan, str(self.root / plan)):
            blocked = scope.authorize("read_file", {"path": target}, "chat", None)
            self.assertIn("write_file", blocked["message"])
            self.assertEqual(blocked["action"], "block")
        (self.root / "README.md").symlink_to("nonexistent")
        self.assertEqual(report(), ["play-routes.json", plan])
        (self.root / "docs").symlink_to(self.home.base)
        (self.root / "play-routes.json").touch()
        self.assertIsNone(report())
        (self.root / "play-routes.json").rename(self.root / "old.json")
        response["engine"] = engines.ORIGINAL
        self.assertIsNone(report())

    def test_descriptor_guidance_distinguishes_absent_optional_files_from_existing_or_linked_files(self):
        original = {"path": "."}
        sent = project_files.request("read_file", original, self.access)
        native = Mock(return_value='{"content":"{}"}')

        def read():
            return json.loads(project_files.response("read_file", sent, original, native, self.access))

        self.assertEqual(read()["absentOptionalFiles"], ["README.md", "play-routes.json", "docs/game/TEST-PLAN.md"])
        (self.root / "README.md").symlink_to("missing")
        (self.root / "play-routes.json").touch()
        (self.root / "docs/game").mkdir(parents=True)
        (self.root / "docs/game/TEST-PLAN.md").touch()
        self.assertNotIn("absentOptionalFiles", read())
        self.assertEqual(read()["readBeforeReplacing"], ["play-routes.json", "docs/game/TEST-PLAN.md"])
        native.return_value = '{"error":"Denied"}'
        self.assertEqual(read(), {"error": "Denied"})

    def test_reading_a_folder_returns_a_permitted_file_search_without_listing_or_opening_it(self):
        (self.root / "art").mkdir()
        for folder in ("art", "build", "src", "build/game.gbc.debug"):
            for path in (folder, str(self.root / folder)):
                blocked = scope.authorize("read_file", {"path": path}, "chat", None)
                self.assertEqual(blocked["action"], "block")
                query = json.loads(blocked["message"].split("search_files ", 1)[1])
                self.assertEqual(query, {"path": folder, "target": "files", "pattern": "*", "limit": 20})
                effective = project_files.request("search_files", query, scope.current("chat"))
                self.assertIsNone(scope.authorize("search_files", effective, "chat", None))
        link = self.root / "art/blocked-art-link"
        link.symlink_to(self.home.base)
        for path in ("art", "../art", str(self.home.base), str(self.root / "art")):
            blocked = scope.authorize("read_file", {"path": path}, "chat", None)
            self.assertNotIn("search_files", blocked["message"])
            self.assertNotIn(link.name, blocked["message"])

    def test_a_missing_art_path_does_not_prompt_another_read_with_an_absolute_path(self):
        for path in ("assets/art", "assets/art/make.py", "src/baked", "src/baked/index.json"):
            for value in (path, str(self.root / path)):
                blocked = scope.authorize("read_file", {"path": value}, "chat", None)
                self.assertEqual(blocked["action"], "block")
                self.assertIn("src/main.c", blocked["message"])
                self.assertNotIn("absolute", blocked["message"])
        os.link(self.root / "src/main.c", self.root / "alias.c")
        self.assertNotIn("src/main.c", scope.authorize("read_file", {"path": "src/baked"}, "chat", None)["message"])
        wrong = scope.authorize("search_files", {"path": str(self.home.base)}, "chat", None)
        self.assertIn("Omit path", wrong["message"])
        self.assertNotIn(str(self.home.base), wrong["message"])

    def test_only_name_recognition_changes_and_dangerous_or_ambiguous_paths_stay_blocked(self):
        other = make_c_game(self.home.base, "Other")
        src = self.root / "src"
        (src / "alias").symlink_to(other)
        os.link(other / "src/main.c", src / "hard.c")
        (src / "nested").mkdir()
        (src / "nested/gbdk.json").touch()
        for tool in ("patch", "write_file", "read_file"):
            for path in (
                "src/hard.c",
                "src/alias/src/main.c",
                "src/nested/main.c",
                "src/.env",
                "src/../src/main.c",
                "gbdk:gb.h",
                "image.py",
                "src/main.c/",
                "src/\0x",
                "src/\\name",
                "build/game.gb",
            ):
                with self.subTest(tool=tool, path=path):
                    args = {"path": path}
                    self.assertIs(project_files.request(tool, args, self.access), args)
        for tool in ("write_file", "patch"):
            args = {"path": "./"}
            self.assertIs(project_files.request(tool, args, self.access), args)
        for access in [
            Access(),
            Access(engines.ORIGINAL, self.root),
            replace(self.access, child=True),
            replace(self.access, workspace=self.root),
        ]:
            args = {"path": "src/main.c"}
            self.assertIs(project_files.request("write_file", args, access), args)

    def test_recheck_before_edit_prevents_cross_game_or_link_retargeting(self):
        other = make_c_game(self.home.base, "Second")
        for name in ("write_file", "patch"):
            original = {"path": "src/main.c"}
            target = project_files.request(name, original, self.access)
            with patch.object(scope, "current", return_value=Access(engines.HERMRETRO, other)):
                self.assertIn("error", catalog.discovery(name, target, self.fail, "chat", original_args=original))
            os.link(self.root / "src/main.c", self.root / "copy.c")
            self.assertIn("error", catalog.discovery(name, target, self.fail, "chat", original_args=original))
            (self.root / "copy.c").unlink()

    def test_only_an_exact_redundant_path_can_be_dropped_from_v4a(self):
        path = str(self.root / "src/main.c")
        text = f"*** Begin Patch\n*** Update File: {path}\n@@\n-old\n+new\n*** End Patch"
        args = {"path": path, "patch": text}
        sent = project_files.request("patch", args, self.access)
        self.assertEqual(sent, {"patch": text})
        run = Mock(return_value='{"success":true}')
        catalog.discovery("patch", sent, run, "chat", original_args=args)
        run.assert_called_once_with(sent)
        for invalid in [
            {**args, "path": str(self.root / "README.md")},
            {**args, "old_string": "old"},
            {**args, "patch": text.replace("Update", "Delete")},
            {**args, "patch": text.replace("@@", "*** Add File: /outside")},
            {**args, "patch": text.replace(path, "src/main.c"), "path": "art/main.c"},
        ]:
            self.assertIs(project_files.request("patch", invalid, self.access), invalid)
        self.assertIs(project_files.request("patch", args, replace(self.access, child=True)), args)

    def test_v4a_only_changes_the_active_header_paths_and_preserves_crlf_and_patch_text(self):
        patch = (
            "*** Update File: preamble\r\n*** Begin Patch\r\n"
            "*** Update File: src/main.c\r\n@@\r\n-abc\r\n+*** Update File: src/main.c\r\n"
            "***  Add   File: scratch/my map.py\r\n+print('src/main.c')\r\n"
            "*** End Patch\r\n*** Update File: trailing\r\n"
        )
        args = {"patch": patch, "mode": "patch"}
        expected = patch.replace("File: src/main.c", f"File: {self.root}/src/main.c", 1).replace(
            "File: scratch/", f"File: {self.root}/scratch/"
        )
        sent = project_files.request("patch", args, self.access)
        self.assertEqual(sent, {"patch": expected, "mode": "patch"})
        self.assertEqual(args["patch"], patch)
        self.assertIs(project_files.request("patch", sent, self.access), sent)
        other = Access(engines.HERMRETRO, make_c_game(self.home.base, "Different"))
        self.assertIn("error", project_files.response("patch", sent, args, self.fail, other))

    def test_v4a_does_not_partially_rewrite_unapproved_or_destructive_operations(self):
        (self.root / "src/alias").symlink_to("main.c")
        first = "*** Begin Patch\n*** Update File: src/main.c\n@@\n-old\n+new\n"
        for second in (
            "Delete File: src/main.c",
            "Move File: src/main.c -> src/other.c",
            "Add File: /outside",
            "Update File: src/alias",
            "Update File: src/../src/main.c",
            "Add File: .private",
            "Add File: build/game.gb",
        ):
            args = {"patch": first + "*** " + second + "\n*** End Patch"}
            self.assertIs(project_files.request("patch", args, self.access), args)
        args = {"patch": first + "*** End Patch", "path": "src/main.c"}
        sent = project_files.request("patch", args, self.access)
        self.assertEqual(sent, {"patch": args["patch"].replace("src/main.c", str(self.root / "src/main.c"))})
        os.link(self.root / "src/main.c", self.root / "other")
        self.assertIn("error", project_files.response("patch", sent, args, self.fail, self.access))
