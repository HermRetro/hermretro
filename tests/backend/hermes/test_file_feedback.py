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
    def test_v3_mechanics_follow_the_current_request_once_and_never_echo_its_text(self):
        project = {"format": "c", "projectRoot": "/game", "settings": {"runtimeVersion": 3}}
        create = pair("chromatic_project_create", json.dumps({"structuredContent": project}))
        args = {"template": "c", "select": True, "foundation": "runtime"}
        create[0]["tool_calls"][0]["function"]["arguments"] = args
        info = {**project, "lastConversion": {"source": "assets/art/make.py"}}
        inspect = pair("chromatic_project_inspect", json.dumps({"structuredContent": info}), "two")
        inspect[0]["tool_calls"][0]["function"]["arguments"] = {"summary": True}
        read = pair("read_file", '{"content":"1|g=Game()"}', "three", "/game/assets/art/make.py")
        messages = [
            {"role": "user", "content": "A platformer " + "x" * 5000},
            *create,
            {"role": "user", "content": "Add a bookmark to my private story."},
            *inspect,
            *read,
        ]

        def compact(enabled=True, child=False):
            with (
                patch.object(catalog, "_policy", return_value=catalog.Access(engines.HERMRETRO_V3, components=enabled)),
                patch.object(catalog.host, "is_child", return_value=child),
            ):
                result = catalog.request({"messages": messages})["request"]["messages"]
                return [json.loads(item["content"]) for item in result if item.get("role") == "tool"]

        opened, edited, reread = compact()
        self.assertEqual(opened["components"]["inspect"], "recipe:platformer")
        self.assertEqual(edited["components"]["inspect"], "recipe:bookmark")
        self.assertLess(len(json.dumps(edited["components"])), 120)
        self.assertNotIn("private", str(edited))
        self.assertNotIn("components", reread)
        self.assertNotIn("components", create[-1]["content"])
        for result in [compact(False), compact(child=True)]:
            self.assertFalse(any("components" in item for item in result))
        del args["foundation"]
        self.assertEqual(compact()[0]["components"]["inspect"], "recipe:platformer")
        args["foundation"] = "bare"
        self.assertNotIn("components", compact()[0])

    def test_v3_never_infers_an_edit_from_game_code_or_native_tool_results(self):
        read = pair("read_file", '{"content":"1|# bookMark"}', path="/game/assets/art/make.py")
        for request in ("Fix the colors", "without a shield", "no double jump", "do not add a bookmark"):
            items = [
                {"role": "user", "content": request},
                {"role": "user", "content": [{"type": "tool_result", "content": "add a shield"}]},
                *read,
            ]
            result = file_feedback.compact(items, components=True, studio=True, composed=True)
            self.assertEqual(result[-1], read[-1])

    def test_v2_inspection_keeps_changes_and_only_references_this_project_in_this_request(self):
        def inspect(root="/game", **extra):
            result = {
                "projectRoot": root,
                "format": "c",
                "settings": {"title": "Blue", "saveKiB": 8, "colorMode": "gbc-only"},
                "lastConversion": {"rooms": 2, "fields": ["x", "y"], "checks": ["ending"]},
                "routeNames": ["test-dock"],
                "sources": ["src/main.c", "src/flight.c", "src/core.c", "src/core.h"],
                **extra,
            }
            messages = pair("chromatic_project_inspect", json.dumps({"structuredContent": result}))
            messages[0]["tool_calls"][0]["function"]["arguments"] = {"summary": True}
            return messages

        changed = inspect(lastConversion={"rooms": 3, "checks": ["landing"]}, routeNames=["test-dock", "launch"])
        warning = inspect(diagnostics=[{"warning": "Unrecognized artwork"}])
        messages = inspect() + inspect("/other") + changed + warning
        self.assertEqual(file_feedback.compact(messages), messages)
        self.assertEqual(file_feedback.compact(changed, studio=True), changed)
        compact = file_feedback.compact(messages, studio=True)
        self.assertEqual(compact[:4], messages[:4])
        self.assertEqual(compact[-1], warning[-1])
        fields = json.loads(compact[5]["content"])["structuredContent"]
        self.assertEqual(fields["unchangedSincePreviousInspection"], ["settings", "sources"])
        self.assertEqual(fields["lastConversion"], {"rooms": 3, "checks": ["landing"]})
        self.assertEqual(fields["routeNames"], ["test-dock", "launch"])
        self.assertIn("sources", json.loads(messages[5]["content"])["structuredContent"])

    def test_v2_reports_only_known_repetitions_in_this_request(self):
        check = {"name": "arrival", "status": "passed", "frame": 144, "source": "replay"}
        problem = {"name": "spare", "status": "failed", "problem": "expected 3", "frame": 200, "observed": {"x": 2}}
        data = {
            "builder": "gbdk",
            "success": True,
            "outputPath": "build/game.gbc",
            "budget": {
                "bankBytes": 16384,
                "fixedRemaining": 597,
                "tightestSwitchable": {"bank": 3, "used": 7219, "remaining": 9165},
            },
            "routeChecks": {"results": [check, problem]},
        }

        def build(**changes):
            value = {"structuredContent": {**data, **changes}}
            return pair("chromatic_rom_build", json.dumps(value))

        messages = build() + build() + build(outputPath="elsewhere/game.gbc") + build()
        shortened = file_feedback.compact(messages, studio=True)
        before, second, different, last = [json.loads(m["content"])["structuredContent"] for m in shortened[1::2]]
        self.assertEqual(before, data)
        self.assertEqual(second["routeChecks"], {"passedAgain": ["arrival"], "results": [problem]})
        self.assertEqual(different["budget"], data["budget"])
        self.assertIn("Unchanged", second["budget"])
        self.assertEqual(last, second)
        self.assertEqual(
            json.loads(file_feedback.compact(build(), studio=True)[1]["content"])["structuredContent"], data
        )
        self.assertEqual(json.loads(file_feedback.compact(messages)[3]["content"])["structuredContent"], data)
        self.assertEqual(json.loads(messages[3]["content"])["structuredContent"], data)
        full = build()
        full[0]["tool_calls"][0]["function"]["arguments"] = {"detail": "full"}
        self.assertEqual(file_feedback.compact(build() + full, studio=True)[3], full[1])

    def test_v2_keeps_conversion_changes_palette_notices_and_user_output(self):
        scene = "roof: 10x9 blocks, 24 tiles of 416, 8 different blocks of 254, 4 palettes"
        warning = scene + " (from 19 colour sets), 1 of 360 tiles changed colour"

        def bake(text):
            result = pair(
                "chromatic_project_script", json.dumps({"ok": True, "output": text, "changed": ["src/baked/art.c"]})
            )
            result[0]["tool_calls"][0]["function"]["arguments"] = {"script": "assets/art/make.py"}
            return result

        output = scene + "\n" + warning + "\nMOVES 3"
        messages = bake(output) + bake(output) + bake(scene.replace("24", "33"))
        changes = file_feedback.compact(messages, studio=True)
        self.assertIn("make.py", changes[1]["content"])
        repeated = json.loads(changes[3]["content"])
        self.assertEqual(repeated["output"], warning + "\nMOVES 3")
        self.assertEqual(repeated["changed"], ["src/baked/art.c"])
        self.assertIn("33 tiles", changes[-1]["content"])

    def test_project_opening_suggests_editable_helpers_before_a_brief_only_for_parent_with_components(self):
        raw = json.dumps({"structuredContent": {"format": "c", "projectRoot": "/game"}, "notice": "first build"})
        args = {"template": "c", "select": True}
        request = "My secret idea uses pixel art, music and scrolling rooms"
        messages = [{"role": "user", "content": request}, *pair("chromatic_project_create", raw)]
        messages[1]["tool_calls"][0]["function"]["arguments"] = args

        def outgoing(engine, enabled, child=False):
            with (
                patch.object(catalog, "_policy", return_value=catalog.Access(engine, components=enabled)),
                patch.object(catalog.host, "is_child", return_value=child),
            ):
                return catalog.request({"messages": messages})["request"]["messages"][-1]["content"]

        result = json.loads(outgoing(engines.HERMRETRO, True))
        self.assertEqual(result["notice"], "first build")
        self.assertEqual(result["components"]["optional"][:3], ["pixel_art", "kit:tilemaps", "kit:composer"])
        self.assertLessEqual(len(result["components"]["optional"]), 4)
        self.assertNotIn("secret", str(result))
        self.assertEqual(messages[-1]["content"], raw)
        for engine, enabled, child in [
            (engines.MODRETRO, True, False),
            (engines.SCRATCH, True, False),
            (engines.HERMRETRO, False, False),
            (engines.HERMRETRO, True, True),
            (engines.HERMRETRO_V2, True, False),
        ]:
            self.assertEqual(outgoing(engine, enabled, child), raw)
        self.assertTrue(engines.permits(engines.HERMRETRO_V2, "component_search", {"query": "tilemaps"}))
        native = [
            {"role": "user", "content": [{"type": "text", "text": request}]},
            {
                "role": "assistant",
                "content": [{"type": "tool_use", "id": "create", "name": "chromatic_project_create", "input": args}],
            },
            {"role": "user", "content": [{"type": "tool_result", "tool_use_id": "create", "content": raw}]},
        ]
        self.assertEqual(
            json.loads(file_feedback.compact(native, components=True)[-1]["content"][0]["content"]), result
        )
        args["select"] = False
        self.assertEqual(outgoing(engines.HERMRETRO, True), raw)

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
        self.assertIn("quickCheck", result[3]["content"])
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

    def test_the_v3_prototype_hint_follows_the_installed_converter(self):
        script = self.write("g.build()")
        path = "/game/assets/art/make.py"
        script[0]["tool_calls"][0]["function"]["arguments"]["path"] = path
        script[1]["content"] = json.dumps({"verified": True, "files_modified": [path]})
        v2 = file_feedback.compact(script, studio=True)
        v3 = file_feedback.compact(script, studio=True, composed=True)
        self.assertIn("chromatic_project_script", v2[1]["content"])
        self.assertNotIn("convert", v2[1]["content"])
        self.assertIn('chromatic_rom_build {"convert":true}', json.loads(v3[1]["content"])["notice"])
        self.assertIn("Bare C", json.loads(v3[1]["content"])["notice"])

    def test_v3_art_and_scratch_helpers_do_not_trigger_runtime_conversion_advice(self):
        for path in ("/game/art/make.py", "/game/scratch/probe.py"):
            with self.subTest(path=path):
                script = self.write("print(1)")
                script[0]["tool_calls"][0]["function"]["arguments"]["path"] = path
                script[1]["content"] = json.dumps({"verified": True, "files_modified": [path]})
                rows = file_feedback.compact(script + script, studio=True, composed=True)
                notice = json.loads(rows[1]["content"])["notice"]
                self.assertIn("chromatic_project_script", notice)
                self.assertNotIn("convert", notice)
                self.assertNotIn("notice", rows[3]["content"])

    def test_prompt_before_bulk_scripts_and_after_generated_loop_only_once(self):
        script = self.write("print(1)")
        script[0]["tool_calls"][0]["function"]["arguments"]["path"] = "/game/art/gen.py"
        script[1]["content"] = '{"verified":true,"files_modified":["/game/art/gen.py"]}'
        generated = pair("chromatic_project_script", '{"ok":true,"changed":["src/main.c"]}')
        bad = pair("chromatic_project_script", '{"ok":false,"changed":["src/main.c"]}')
        self.assertEqual(file_feedback.compact(bad), bad)
        rows = file_feedback.compact(script + script + generated + generated)
        self.assertIn("play-routes.json", rows[1]["content"])
        self.assertNotIn("notice", rows[3]["content"])
        self.assertIn("chromatic_rom_build", rows[5]["content"])
        self.assertEqual(rows[7], generated[1])
        self.assertNotIn("notice", file_feedback.compact(pair("chromatic_rom_build", "{}") + script)[-1]["content"])
        self.assertNotIn("notice", file_feedback.compact(generated + script)[-1]["content"])

    def test_bulk_generation_advice_is_bounded_and_only_on_success(self):
        large = self.write("x" * 8200)
        small = self.write("void foo() {}")
        failed = self.write("x" * 8200, verified=False)
        result = file_feedback.compact(small + failed + large + large)
        self.assertIn("chromatic_project_script", result[5]["content"])
        for i in (1, 3, 7):
            self.assertNotIn("notice", result[i]["content"])

    def test_substantial_edits_accumulate_across_failed_builds_and_reset_on_success(self):
        part = self.write("x" * 4200)
        failed = pair("chromatic_rom_build", '{"structuredContent":{"success":false,"stderr":"bad"}}')
        good = pair("chromatic_rom_build", '{"structuredContent":{"success":true}}')
        messages = file_feedback.compact(part + failed + part + part + good + part + part)
        self.assertIn("Substantial", messages[5]["content"])
        self.assertNotIn("Substantial", messages[7]["content"])
        self.assertNotIn("Substantial", messages[11]["content"])
        self.assertIn("Substantial", messages[13]["content"])
        self.assertEqual(messages[3], failed[1])

    def test_v3_logged_failure_omits_only_the_command_and_keeps_pending_edits(self):
        failure = {
            "success": False,
            "builder": "gbdk",
            "logPath": "build/log",
            "stdout": "Compiling: game.c\n",
            "stderr": "",
            "diagnostics": [{"code": "COMPILER_ERROR", "message": "Undefined symbol"}],
            "budget": {"remaining": 20},
            "objectBytes": {"game.c": 81},
            "exitCode": 1,
            "outputTruncated": True,
        }
        data = {"structuredContent": failure, "notice": "Check the symbols"}
        full = {**failure, "command": "lcc", "args": ["game.o"] * 50}
        raw = json.dumps({**data, "structuredContent": full})
        messages = pair("chromatic_rom_build", raw)
        part = self.write("x" * 4200)
        answer = file_feedback.compact(part + messages + part, studio=True, composed=True)
        self.assertEqual(json.loads(answer[3]["content"]), data)
        self.assertIn("Substantial", answer[5]["content"])
        self.assertEqual(messages[1]["content"], raw)
        self.assertEqual(file_feedback.compact(messages, studio=True), messages)
        messages[0]["tool_calls"][0]["function"]["arguments"] = {"detail": "full"}
        self.assertEqual(file_feedback.compact(messages, studio=True, composed=True), messages)
        for fields in (
            {"builder": "studio"},
            {"success": None},
            {"logPath": ""},
            {"logPath": None},
            {"logPath": True},
            {"logError": "could not write log"},
        ):
            messages = pair("chromatic_rom_build", json.dumps({"structuredContent": {**full, **fields}}))
            self.assertEqual(file_feedback.compact(messages, studio=True, composed=True), messages)

    def test_rejecting_a_copy_is_foreshadowed_once_only_for_v3_asset_cover_candidates(self):
        generated = pair("chromatic_project_script", '{"ok":true,"changed":["assets/card/level_cover.PNG"]}')
        shown = file_feedback.compact(generated + generated, studio=True, composed=True)
        self.assertIn("art/cover.png", shown[1]["content"])
        self.assertNotIn("art/cover.png", shown[3]["content"])
        self.assertNotIn("art/cover.png", file_feedback.compact(generated, studio=True)[1]["content"])
        generated[1]["content"] = '{"ok":false,"changed":["assets/cover.png"]}'
        self.assertEqual(file_feedback.compact(generated, studio=True, composed=True), generated)

    def test_v3_warns_once_before_a_helper_writes_a_managed_cover(self):
        self.path = "/game/art/cover.py"
        for code in ('png("cover.png", pic, rgb)', "im.save('./cover.png')", "out = Path('cover.png')"):
            edit = self.write(code)
            rows = file_feedback.compact(edit + edit, studio=True, composed=True)
            self.assertIn("art/cover.png", rows[1]["content"])
            self.assertNotIn("art/cover.png", rows[3]["content"])
            self.assertNotIn("art/cover.png", file_feedback.compact(edit, studio=True)[1]["content"])
        for code in (
            'print("cover.png")',
            'im.save("art/cover.png")',
            'png("scratch/cover.png", pic, rgb)',
            'png("cover.png" if False else "art/cover.png", pic, rgb)',
        ):
            rows = file_feedback.compact(self.write(code), studio=True, composed=True)
            self.assertNotIn("studio manages", rows[1]["content"])

    def test_v3_warns_before_a_helper_tries_to_access_routes(self):
        self.path = "/game/scratch/update.py"
        edit = self.write('from pathlib import Path\nPath("./play-routes.json").read_text()')
        warning = "helper cannot access"
        rows = file_feedback.compact(edit + edit, studio=True, composed=True)
        self.assertIn(warning, rows[1]["content"])
        self.assertNotIn(warning, rows[3]["content"])
        for messages in (
            file_feedback.compact(edit, studio=True),
            file_feedback.compact(edit, composed=True, files=False),
            file_feedback.compact(self.write('open("scratch/play-routes.json")'), composed=True),
            file_feedback.compact(self.write('open("play-routes.json")', verified=False), composed=True),
        ):
            self.assertNotIn(warning, messages[-1]["content"])

    def test_v3_flags_the_gbdk_reset_conflict_before_building(self):
        self.path = "/game/src/main.c"
        edit = self.write("static void reset(void) { score = 0; }")
        rows = file_feedback.compact(edit + edit, studio=True, composed=True)
        warning = "GBDK declares reset()"
        self.assertIn(warning, rows[1]["content"])
        self.assertNotIn(warning, rows[3]["content"])
        self.assertNotIn(warning, file_feedback.compact(edit, studio=True)[1]["content"])
        for code in ("reset();", "static void reset_game(void);", "// static void reset(void)"):
            rows = file_feedback.compact(self.write(code), studio=True, composed=True)
            self.assertNotIn(warning, rows[1]["content"])

    def test_hardware_hints_appear_on_relevant_verified_edits_only(self):
        for call, hint in (
            ("move_sprite(", "scanline"),
            ("set_bkg_data(", "visible tiles"),
            ("ENABLE_RAM", "power cycling"),
        ):
            edit = self.write(call)
            answered = file_feedback.compact(self.write("int x;") + edit + edit)
            self.assertNotIn(hint, answered[1]["content"])
            self.assertIn(hint, answered[3]["content"])
            self.assertNotIn(hint, answered[5]["content"])

    def test_compact_build_keeps_diagnostics_and_replay_failures_with_full_opt_out(self):
        details = {
            "builder": "gbdk",
            "success": True,
            "command": "lcc",
            "args": ["src/game.c"] * 64,
            "budget": {"remaining": 20},
            "warnings": ["overlap"],
            "logPath": "build/log",
            "stderr": "warn",
        }
        data = {"structuredContent": details, "buildRef": "my-build", "playtest": {"ok": False, "error": "failed"}}
        messages = pair("chromatic_rom_build", json.dumps(data))
        result = json.loads(file_feedback.compact(messages)[-1]["content"])
        self.assertEqual(
            result, {**data, "structuredContent": {k: v for k, v in details.items() if k not in ("command", "args")}}
        )
        messages[0]["tool_calls"][0]["function"]["arguments"] = {"detail": "full"}
        self.assertEqual(file_feedback.compact(messages), messages)

    def test_reuse_only_visible_identical_docs_and_successful_component_lookups(self):
        for name, key in (
            ("skill_view", "content"),
            ("tool_describe", "tools"),
            ("tool_search", "tools"),
            ("chromatic_component_search", "matches"),
            ("chromatic_component_inspect", "use"),
        ):
            raw = {"ok": True, key: "a" * 900}
            first = pair(name, json.dumps(raw))
            second = pair(name, json.dumps(raw), "two")
            changed = pair(name, json.dumps({**raw, key: "b" * 900}), "three")
            self.assertIn("unchanged", file_feedback.compact(first + second)[-1]["content"])
            self.assertEqual(file_feedback.compact(second), second)
            self.assertEqual(file_feedback.compact(first + changed + second), first + changed + second)
            for issue in ({"warning": "old"}, {"error": "failed"}, {"truncated": True}):
                bad = pair(name, json.dumps({**raw, **issue}))
                self.assertEqual(file_feedback.compact(bad + bad), bad + bad)

    def test_shared_recordings_keep_branch_changes_failures_and_evidence(self):
        path = "/game/artifacts/playtests/" + "a" * 90
        rows = [
            {
                "id": f"C{i}",
                "sessionId": "session",
                "recordingPath": path,
                "branchId": f"b{i}",
                "result": "failed",
                "problems": ["lost HP"],
                "evidence": {"actual": "frame.png"},
            }
            for i in range(3)
        ]
        raw = {"ok": True, "checks": rows}
        for name in ("chromatic_playtest", "chromatic_rom_build"):
            nested = name == "chromatic_rom_build"
            data = {"structuredContent": {"builder": "gbdk", "success": True}, "playtest": raw} if nested else raw
            pair1 = pair(name, json.dumps(data))
            result = json.loads(file_feedback.compact(pair1)[-1]["content"])
            reduced = result["playtest"] if nested else result
            common = reduced["recordingsBySession"]["session"]
            self.assertEqual(common, {"recordingPath": path})
            self.assertEqual([{**row, **common} for row in reduced["checks"]], rows)
            self.assertEqual(json.loads(pair1[-1]["content"]), data)
            pair1[0]["tool_calls"][0]["function"]["arguments"] = {"detail": "full" if nested else True}
            self.assertEqual(file_feedback.compact(pair1), pair1)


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
                if engines.of(engine).native_chat:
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
