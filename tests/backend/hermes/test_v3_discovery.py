"""V3 discovery normalizes host requests before authorization. Hidden resources stay hidden."""

import json
import os
import unittest
from unittest.mock import patch

from backend.build import modes
from backend.features import FEATURES
from backend.hermes import catalog, declare, guides, host, project_files, scope, tool_hints, workflow
from backend.library import Access
from backend.library.gateway import tools as library_tools
from backend.system import engines, paths
from tests.support import isolated_home, make_c_game


class Discovery(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_c_game(self.home.base, "Beacon")
        registry = host.registry()
        row = registry.upsert(str(self.root), engine=engines.HERMRETRO)
        registry.bind(row["id"], "chat", host.profile_identity())
        self.access = scope.current("chat")
        self.assertEqual(self.access.root, self.root)

    def test_card_distinguishes_missing_docs_from_a_file_to_preserve(self):
        def readme():
            result = json.loads(library_tools.game_info_handler({}, session_id="chat"))
            self.assertTrue(result["ok"], result)
            return result["readme"]

        path = self.root / "README.md"
        self.assertEqual(readme(), "missing")
        path.write_text("Personal notes")
        self.assertEqual(readme(), "present")
        path.rename(self.root / "other.md")
        path.symlink_to("other.md")
        self.assertEqual(readme(), "unavailable")

    def test_header_shortcuts_resolve_only_named_read_only_files_for_a_bound_v3_game(self):
        local = self.home.base / "tools"
        folder = local / "toolchain/.local/gbdk/include/gb"
        folder.mkdir(parents=True)
        with patch.object(paths, "setup_root", return_value=local):
            for name in ("gb.h", "hardware.h", "metasprites.h", "cgb.h"):
                header = folder / name
                header.write_text("const int KEY;")
                for tool in ("read_file", "search_files"):
                    args = {"path": f"gbdk:{name}"}
                    sent = project_files.request(tool, args, self.access)
                    self.assertEqual(sent, {"path": str(header)})
                    self.assertTrue(scope.permitted(self.access, tool, sent))
                    self.assertFalse(scope.permitted(self.access, "write_file", sent))
                    self.assertFalse(scope.permitted(self.access, tool, {"path": str(folder)}))
                    for other in (Access(engines.ORIGINAL, self.root), Access(engines.HERMRETRO)):
                        self.assertEqual(project_files.request(tool, args, other), args)
                        self.assertFalse(scope.permitted(other, tool, sent))

    def test_rejected_lookups_name_the_narrower_tool_without_opening_a_folder(self):
        for tool, path, suggestion in (
            ("search_files", "/other/gbdk/include", "gbdk:gb.h"),
            ("read_file", "gbdk:unknown.h", "gbdk:hardware.h"),
            ("read_file", str(self.root / "README.md"), "chromatic_project_inspect"),
        ):
            blocked = scope.authorize(tool, {"path": path}, "chat", None)
            self.assertEqual(blocked["action"], "block")
            self.assertIn(suggestion, blocked["message"])
            self.assertNotIn("/other/", blocked["message"])

    def test_headers_reject_links_and_recheck_the_alias_before_dispatch(self):
        local = self.home.base / "tools"
        folder = local / "toolchain/.local/gbdk/include/gb"
        folder.mkdir(parents=True)
        source = folder / "gb.h"
        source.write_text("old")
        with patch.object(paths, "setup_root", return_value=local):
            original = {"path": "gbdk:gb.h"}
            sent = project_files.request("read_file", original, self.access)
            self.assertEqual(sent["path"], str(source))
            source.rename(folder / "other.h")
            source.symlink_to(folder / "other.h")
            os.link(folder / "other.h", folder / "cgb.h")
            denied = project_files.response("read_file", sent, original, self.fail, self.access)
            self.assertIn("error", json.loads(denied))
            for entry in (source, folder / "cgb.h", folder / "other.h", folder / ".." / "gb/gb.h"):
                self.assertFalse(self.access.readable(str(entry)))
                self.assertFalse(self.access.readable(str(entry), search=True))
            (folder / "hardware.h").write_text("private")
            folder.rename(folder.with_name("redirected"))
            folder.symlink_to(folder.with_name("redirected"), target_is_directory=True)
            self.assertFalse(self.access.readable(str(folder / "hardware.h")))

    def test_short_descriptions_keep_the_constraints_makers_need_to_act(self):
        tools = {item.name: item.schema for item in declare.collect("backend", FEATURES).tools}
        for name, tips in (
            ("emulator_run", ("recording:{}", "Omit outputPath")),
            ("emulator_step", ("feedback", "expect.variables", "16 globals")),
            ("project_script", ('{"script":"scratch/draw.py"}', "20s CPU", "No gbdk.json or build/")),
            ("game_info", ("400", "160", "32", "about")),
            ("present_game", ("160", '{"unfinished":"Final boss untested"}')),
            ("build_report", ("title", "Title ≤80", "summary ≤512", "kind", "140", "notes ≤3", "320")),
        ):
            with self.subTest(name=name):
                tool = "chromatic_" + name
                original = json.dumps(tools[tool])
                schema = catalog._schema(tool, tools[tool], self.access)
                compact = tool_hints.overview(tool, schema)
                for tip in tips:
                    self.assertIn(tip, compact["description"])
                self.assertEqual(json.dumps(tools[tool]), original)

    def test_report_widths_are_scoped_to_the_engine_and_keep_three_notes(self):
        name = "chromatic_build_report"
        original = next(item.schema for item in declare.collect("backend", FEATURES).tools if item.name == name)
        for engine in engines.PROFILES:
            with self.subTest(engine=engine):
                schema = catalog._schema(name, original, Access(engine))
                fields = schema["parameters"]["properties"]
                title, summary = (80, 512) if engine == engines.HERMRETRO else (48, 280)
                self.assertEqual(fields["title"]["maxLength"], title)
                self.assertEqual(fields["summary"]["maxLength"], summary)
                notes = fields["notes"]
                self.assertEqual(notes["maxItems"], 3)
                self.assertEqual(notes["items"]["maxLength"], 320 if engine == engines.HERMRETRO else 160)
        self.assertEqual(original["parameters"]["properties"]["notes"]["items"]["maxLength"], 320)

    def test_narrow_before_dispatch_and_return_only_the_scoped_catalog(self):
        shown = "chromatic_rom_build"
        hidden = "chromatic_emulator_debug"
        original = {"names": [shown, hidden, "terminal"]}
        for mode in (modes.UNATTENDED, modes.BUILD):
            policy = Access(engines.HERMRETRO, mode=mode)
            with self.subTest(mode=mode), patch.object(scope, "current", return_value=policy):
                sent = catalog.describe_request(original, "chat", None, {})
                self.assertEqual(sent, {"names": [shown]})
                self.assertIsNone(scope.authorize("tool_describe", sent, "chat", None))
                self.assertIsNotNone(scope.authorize("tool_describe", original, "chat", None))

                def describe(args, expected=sent):
                    self.assertEqual(args, expected)
                    return json.dumps({"tools": {shown: {}, hidden: {"description": "secret"}}})

                response = catalog.discovery("tool_describe", sent, describe, original_args=original)
                self.assertNotIn("secret", response)
                self.assertEqual(json.loads(response)["unavailable"], [hidden, "terminal"])
                self.assertEqual(list(json.loads(response)["tools"]), [shown])
        self.assertEqual(original["names"], [shown, hidden, "terminal"])

    def test_recheck_policy_and_never_send_a_wholly_denied_request(self):
        for names in (["terminal"], ["chromatic_emulator_debug"], ["chromatic_rom_build", None]):
            wanted = {"names": names}
            sent = catalog.describe_request(wanted, "chat", None, {})
            refused = scope.authorize("tool_describe", sent, "chat", None)
            self.assertIsNotNone(refused)
            if names == ["chromatic_emulator_debug"]:
                self.assertIn("chromatic_emulator_inspect", str(refused))
        sent = {"names": ["chromatic_rom_build", "chromatic_component_add"]}
        with patch.object(scope, "current", return_value=Access(engines.HERMRETRO, components=False)):
            result = catalog.discovery("tool_describe", sent, self.fail, original_args=sent)
            self.assertEqual(json.loads(result), {"error": engines.REFUSAL})

    def test_plugin_qualifier_resolves_the_active_guide_without_exposing_its_installation(self):
        for name in ("plugin:hermretro:engine-authoring", "plugin:engine-authoring", "hermretro:engine-authoring"):
            sent = guides.request({"name": name, "file_path": "references/bare.md"}, self.access)
            self.assertEqual(sent["name"], "hermretro:engine-authoring")
            self.assertIsNone(scope.authorize("skill_view", sent, "chat", None))
            guide = {"name": name, "content": "useful", "skill_dir": "/private"}
            result = json.loads(catalog.discovery("skill_view", sent, lambda _, view=guide: json.dumps(view), "chat"))
            self.assertEqual(result, {"name": "hermretro:engine-authoring", "content": "useful"})
        for args in (
            {"name": "plugin:engine-authoring", "file_path": "../SKILL.md"},
            {"name": "plugin:engine-authoring", "file_path": "references/guided.md"},
            {"name": "plugin:hermretro:engine-v2"},
            {"name": "plugin:another:engine-authoring"},
            {"name": "plugin:game-delivery"},
        ):
            sent = guides.request(args, self.access)
            self.assertIsNotNone(scope.authorize("skill_view", sent, "chat", None))
        legacy = {"name": "plugin:engine-authoring"}
        self.assertIs(guides.request(legacy, Access(engines.ORIGINAL)), legacy)

    def test_rejected_guide_paths_and_verification_get_a_scoped_retry(self):
        for page, available in (("art", True), ("guided", False), ("missing", False)):
            args = {"path": f"/private/skills/engine-authoring/references/{page}.md"}
            refusal = scope.authorize("read_file", args, "chat", None)
            self.assertEqual(refusal["action"], "block")
            self.assertEqual("skill_view" in refusal["message"], available)
            self.assertNotIn("/private/skills", refusal["message"])
        invalid = {"romPath": "build/game.gbc", "restart": True, "verify": "sha256:1234"}
        refusal = scope.authorize("chromatic_emulator_run", invalid, "chat", None)
        self.assertIn("passing check name", refusal["message"])

    def test_root_shortcuts_go_through_native_file_checks_and_report_their_scope(self):
        root = {"path": str(self.root)}
        search = {"pattern": "main", "limit": 4}
        for name, args, target in (
            ("read_file", root, "gbdk.json"),
            ("search_files", {**search, **root}, "src"),
            ("search_files", search, "src"),
        ):
            self.assertIsNotNone(scope.authorize(name, args, "chat", None))
            sent = project_files.request(name, args, self.access)
            self.assertEqual(sent, {**args, "path": str(self.root / target)})
            self.assertIsNone(scope.authorize(name, sent, "chat", None))
            response = catalog.discovery(name, sent, lambda _: '{"total_count":0}', "chat", original_args=args)
            data = json.loads(response)
            self.assertEqual(data["resolvedPath"], sent["path"])
            self.assertEqual(data.get("entryFiles"), ["src/main.c"] if name == "read_file" else None)
            self.assertEqual(data["total_count"], 0)
            for access in (Access(), Access(engines.ORIGINAL, self.root)):
                self.assertIs(project_files.request(name, args, access), args)
        self.assertIs(project_files.request("write_file", root, self.access), root)
        changed = Access(engines.HERMRETRO, make_c_game(self.home.base, "Second"))
        original = {"path": str(self.root), **search}
        narrowed = project_files.request("search_files", original, self.access)
        with patch.object(scope, "current", return_value=changed):
            self.assertIn(
                "error", catalog.discovery("search_files", narrowed, self.fail, "chat", original_args=original)
            )
        (self.root / "src/.private").touch()
        narrowed = project_files.request("search_files", search, self.access)
        self.assertIsNotNone(scope.authorize("search_files", narrowed, "chat", None))
        self.assertIn("error", catalog.discovery("search_files", narrowed, self.fail, "chat", original_args=search))

    def test_symbol_shortcut_never_overrides_a_real_entry_or_picks_between_builds(self):
        build = self.root / "build"
        target = build / "game.gbc.debug/game.sym"
        target.write_text("00:c000 _count")
        path = build / "game.sym"
        original = {"path": str(path)}
        for name in ("read_file", "search_files"):
            self.assertEqual(project_files.request(name, original, self.access), {"path": str(target)})
        (build / "game.gb").touch()
        self.assertIs(project_files.request("read_file", original, self.access), original)
        (build / "game.gb").rename(build / "other.gb")
        path.symlink_to(build / "missing")
        self.assertIs(project_files.request("read_file", original, self.access), original)
        self.assertIsNotNone(scope.authorize("read_file", original, "chat", None))

    def test_search_one_file_without_granting_its_directory_or_any_other_game(self):
        src = self.root / "src"
        file = src / "main.c"
        other = make_c_game(self.home.base, "Elsewhere") / "src/main.c"
        (src / "alias.c").symlink_to(other)
        os.link(other, src / "hard.c")
        (src / ".hidden").touch()
        nested = src / "nested"
        nested.mkdir()
        (nested / "gbdk.json").touch()
        (nested / "child.c").touch()

        def search(path):
            return scope.authorize("search_files", {"path": str(path), "pattern": "main"}, "chat", None)

        self.assertIsNone(search(file))
        for path in (
            src,
            self.root,
            other,
            "src/main.c",
            src / "../src/main.c",
            src / "alias.c",
            src / "hard.c",
            src / ".hidden",
            nested / "child.c",
            src / "missing.c",
        ):
            with self.subTest(path=path):
                self.assertIsNotNone(search(path))
        self.assertFalse(Access(engines.ORIGINAL, self.root).readable(str(file), search=True))
        os.link(file, src / "second.c")
        self.assertIsNotNone(search(file))

    def test_returning_game_calls_out_existing_edit_targets_without_listing_links(self):
        bound = {**engines.snapshot(engines.HERMRETRO), "plan": False, "projectRoot": str(self.root)}
        (self.root / "play-routes.json").write_text("{}")
        (self.root / "README.md").symlink_to("play-routes.json")
        note = workflow.context("game", bound, "p")
        self.assertIn("Existing files include play-routes.json, src/main.c", note)
        self.assertNotIn("README.md", note)
        self.assertIn("unique lines", note)

    def test_relative_sources_recheck_links_and_binding_before_the_native_read(self):
        original = {"path": "src/main.c"}
        for name in ("read_file", "search_files"):
            target = self.root / "src/main.c"
            sent = project_files.request(name, original, self.access)
            self.assertEqual(sent["path"], str(target))
            self.assertTrue(scope.permitted(self.access, name, sent))
            self.assertEqual(project_files.request("write_file", original, self.access), sent)
            for bad in ("src/../src/main.c", "src/.private", "../main.c", "gbdk:gb/../gb.h"):
                arg = {"path": bad}
                self.assertIs(project_files.request(name, arg, self.access), arg)
        os.link(target, self.root / "copy.c")
        self.assertIn("error", project_files.response("search_files", sent, original, self.fail, self.access))

    def test_header_include_spelling_maps_to_the_existing_four_public_files_only(self):
        local = self.home.base / "tools"
        folder = local / "toolchain/.local/gbdk/include/gb"
        folder.mkdir(parents=True)
        with patch.object(paths, "setup_root", return_value=local):
            for file in ("gb.h", "sound.h"):
                (folder / file).touch()
            for name in ("read_file", "search_files"):
                for path in ("gbdk:gb/sound.h", "gbdk:gb/", "gbdk:gb/gb/gb.h"):
                    args = {"path": path}
                    self.assertIs(project_files.request(name, args, self.access), args)
                sent = project_files.request(name, {"path": "gbdk:gb/gb.h"}, self.access)
                self.assertEqual(sent["path"], str(folder / "gb.h"))
                self.assertFalse(scope.permitted(self.access, "write_file", sent))
