"""Keep ModRetro's published contract independent of extensions to the shared worker."""

import hashlib
import json
import re
import unittest
from unittest.mock import patch

from backend.build import modes
from backend.hermes import catalog, chromatic, contracts, guides, results, scope, workflow
from backend.library import Access
from backend.system import engines, modretro, paths
from tests.acceptance.studio import schema_problem
from tests.support import isolated_home, make_project


class Chromatic(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.direct = Access(engines.MODRETRO, mode=modes.BUILD)
        self.guided = Access(engines.MODRETRO, mode=modes.GUIDED)

    def test_published_tools_match_live_and_deferred_schemas(self):
        source = paths.PLUGIN_ROOT / "backend/system/chromatic-1.0.35.json"
        self.assertEqual(
            hashlib.sha256(source.read_bytes()).hexdigest(),
            "8643c94a39c5d5125774aa644c932a492caef7269c5785eb9c81579ba8fe6b15",
        )
        native = modretro.tools()
        self.assertEqual(len(native), 80)
        raw = [contracts.hermes_schema(tool) for tool in contracts.agent_tools()]
        registry = {item["name"]: item for item in raw}
        with patch.object(catalog, "_policy", return_value=self.direct):
            live = catalog.request({"tools": raw})["request"]["tools"]
            self.assertEqual(
                {s["name"] for s in live},
                {contracts.hermes_name(n) for n in (*native, "project_resource", "graphics_grid")},
            )
            deferred = catalog.discovery("tool_describe", {}, lambda _: json.dumps({"tools": registry}))
            self.assertEqual(json.loads(deferred)["tools"], {item["name"]: item for item in live})
        for item in live:
            name = item["name"].removeprefix("chromatic_")
            if name in ("project_resource", "graphics_grid"):
                self.assertEqual(item, registry[item["name"]])
                if name == "graphics_grid":
                    self.assertNotIn("sourcePng", item["parameters"]["properties"])
                continue
            schema = native[name]["inputSchema"]
            fields = item["parameters"]["properties"]
            if name in contracts.CREATORS:
                self.assertIn("destinationPath", fields)
                self.assertNotIn("destinationPath", item["parameters"]["required"])
                if name == "project_create":
                    self.assertEqual(fields["template"]["enum"], ["starter", "c"])
                    self.assertNotIn("templateSourcePath", fields)
            elif name == "rom_build":
                expected = contracts._resolve(schema, schema)
                self.assertIn("Omit for a project build", fields["outputPath"]["description"])
                expected["properties"]["outputPath"]["description"] = fields["outputPath"]["description"]
                self.assertEqual(item["parameters"], expected)
            elif name == "web_preview":
                expected = contracts._resolve(schema, schema)
                self.assertIn("Open or recover", fields["outputPath"]["description"])
                expected["properties"]["outputPath"]["description"] = fields["outputPath"]["description"]
                self.assertEqual(item["parameters"], expected)
                self.assertNotIn("built-in browser", item["description"])
            else:
                self.assertEqual(item["parameters"], contracts._resolve(schema, schema), name)
        self.assertIn("route", registry["chromatic_emulator_step"]["parameters"]["properties"])

    def test_examples_in_native_skills_use_the_advertised_parameters(self):
        root = paths.PLUGIN_ROOT / "skills"
        seen = set()
        for page in root.rglob("*.md"):
            skill, *path = page.relative_to(root).parts
            args = {"name": f"hermretro:{skill}", "file_path": "/".join(path)}
            if not guides.allowed(engines.MODRETRO, args, mode=modes.BUILD):
                continue
            view = guides.filter_view({"content": page.read_text()}, args, engines.MODRETRO, True, modes.BUILD)
            text = view["content"]
            for match in re.finditer(r"\b(chromatic_\w+) (\{)", text):
                name = match[1]
                schema = chromatic.schema(name, {}, None)
                if not schema:
                    continue  # Studio-owned tools are tested against their own schemas.
                try:
                    values, _ = json.JSONDecoder().raw_decode(text[match.start(2) :])
                except json.JSONDecodeError:
                    continue  # Some examples use ellipses or a partial object.
                for field, length in (
                    ("expectedRevision", 64),
                    ("expectedSha256", 64),
                    ("sessionId", 32),
                    ("stateId", 64),
                ):
                    if re.fullmatch(r"<[^>]+>", str(values.get(field))):
                        values[field] = "a" * length
                with self.subTest(page=page.name, name=name, values=values):
                    parameters = {**schema["parameters"], "additionalProperties": False}
                    self.assertIsNone(schema_problem(parameters, values, name))
                    self.assertTrue(engines.permits(engines.MODRETRO, name.removeprefix("chromatic_"), values))
                    seen.add(name)
        self.assertTrue({"chromatic_rom_build", "chromatic_emulator_step", "chromatic_project_create"} <= seen)

    def test_sdk_image_results_reach_modretro_as_pixels_and_text_only_routes_keep_their_files(self):
        tool = "chromatic_emulator_step"
        raw = {"content": [{"type": "image", "mimeType": "image/png", "data": "aW1hZ2U="}]}
        response = {"ok": True, "result": raw, "engine": engines.MODRETRO}
        frames = self.home.base / "frames"
        envelope = results.encode(response, tool, frames, True)
        text = results.encode(response, tool, frames, False)

        def send(value, name=tool):
            return catalog.discovery(name, {}, lambda _: value)

        encoded = json.dumps(envelope)
        with patch.object(catalog, "_policy", return_value=self.direct):
            self.assertEqual(send(encoded), envelope)
            self.assertIs(send(envelope), envelope)
            self.assertIs(send(text), text)
            self.assertIn("MEDIA:", text)
            self.assertIs(send(encoded, "chromatic_emulator_run"), encoded)
            self.assertIs(send(encoded, "another_tool"), encoded)
            for bad in (
                encoded[:-2],
                json.dumps({**envelope, "content": []}),
                encoded.replace("data:image", "https://example.com"),
            ):
                self.assertIs(send(bad), bad)
        with patch.object(catalog, "_policy", return_value=Access(engines.SCRATCH)):
            self.assertIs(send(encoded), encoded)

    def test_modes_do_not_change_the_native_engine(self):
        for policy in (self.direct, self.guided):
            self.assertTrue(scope.permitted(policy, "chromatic_emulator_step", {"buttons": [], "frames": 8}))
            for tool, args in (
                ("emulator_step", {"route": []}),
                ("emulator_step", {"buttons": [], "frames": 0}),
                ("emulator_step", {"buttons": [], "frames": 4, "sampleCount": 0}),
                ("emulator_run", {"testStart": {}}),
                ("rom_build", {"replayChecks": True}),
                ("project_inspect", {"summary": True}),
                ("scene_apply", {"operations": [{"target": {"eventId": "x"}}]}),
                ("asset_import", {"kind": "sprite", "sprite": {"paletteIndex": 1}}),
                ("settings_update", {"settings": {"startMoveSpeed": 1}}),
                ("project_create", {"template": "wrecklight"}),
                *((name, {}) for name in modretro.EXTENSIONS),
            ):
                name = contracts.hermes_name(tool)
                self.assertFalse(scope.permitted(policy, name, args), name)
                wrapped = {"calls": [{"name": name, "arguments": args}]}
                self.assertFalse(scope.permitted(policy, "tool_call", wrapped), name)
            for name in ("chromatic_playtest", "chromatic_build_report"):
                self.assertEqual(policy.visible(name), policy == self.guided)
            system = catalog._system(workflow.SYSTEM_PROMPT_SECTION, policy)
            self.assertEqual("hermretro:game-delivery" in system, policy == self.guided)
            self.assertIn("hardware", system)
        for engine in (engines.SCRATCH, engines.HERMRETRO):
            self.assertTrue(engines.permits(engine, "emulator_step", {"route": []}))

    def test_discovery_and_separate_rom_paths_are_scoped_to_this_game(self):
        root = make_project(self.home.base, "Garden")
        other = make_project(self.home.base, "Other")
        policy = Access(engines.MODRETRO, root, mode=modes.BUILD)
        (root / "probe.c").write_text("void main(void) {}")
        (root / "link").symlink_to(other, target_is_directory=True)
        for allowed, tool, args in (
            (True, "project_discover", {}),
            (True, "project_discover", {"projectPath": str(root)}),
            (True, "project_discover", {"projectPath": "garden.gbsproj"}),
            (False, "project_discover", {"projectPath": str(other)}),
            (False, "project_discover", {"projectPath": "link"}),
            (True, "rom_build", {"sourcePath": "probe.c", "colorMode": "gbc"}),
            (True, "rom_build", {"sourcePath": "probe.c", "outputPath": "build/test.gb"}),
            (False, "rom_build", {"sourcePath": "probe.c", "outputPath": ".hermretro/test.gb"}),
            (False, "rom_build", {"sourcePath": "probe.c", "outputPath": "link/test.gb"}),
            (False, "rom_build", {"sourcePath": "probe.c", "outputPath": str(other / "test.gb")}),
            (False, "rom_build", {"sourcePath": "probe.c", "outputPath": "build/web/game.gb"}),
            (False, "rom_build", {"sourcePath": "/outside.c"}),
            (False, "rom_build", {"sourcePath": 42}),
        ):
            name = contracts.hermes_name(tool)
            with self.subTest(tool=tool, args=args):
                self.assertEqual(scope.permitted(policy, name, args), allowed)
                wrapped = {"calls": [{"name": name, "arguments": args}]}
                self.assertEqual(scope.permitted(policy, "tool_call", wrapped), allowed)

    def test_standalone_profile_preserves_chromatic_tools_and_defaults(self):
        policy = Access(engines.MODRETRO_C, mode=modes.BUILD)
        grid = contracts.hermes_schema(next(t for t in contracts.agent_tools() if t["name"] == "graphics_grid"))
        standalone = catalog._schema(grid["name"], grid, policy)
        self.assertNotIn("spritePalette", standalone["parameters"]["properties"])
        self.assertIn("spritePalette", grid["parameters"]["properties"])
        self.assertTrue(policy.visible(grid["name"]))
        self.assertFalse(engines.permits(policy.engine, "graphics_grid", {"spritePalette": ["#071821"]}))
        self.assertTrue(scope.permitted(self.direct, "chromatic_project_create", {"template": "c"}))
        self.assertTrue(scope.permitted(self.direct, "chromatic_toolchain_doctor", {"tasks": ["cBuild"]}))
        for name in ("graphics_to_c", "component_add", "scene_apply", "project_resource", "playtest", "c_check"):
            self.assertFalse(policy.visible(contracts.hermes_name(name)), name)
        for name, hidden in (("rom_build", "captureDebugArtifacts"), ("emulator_run", "debugMode")):
            schema = catalog._schema(contracts.hermes_name(name), {"input_schema": {}}, policy)
            self.assertEqual(
                schema["input_schema"]["properties"].keys(),
                modretro.tools()[name]["inputSchema"]["properties"].keys() - {hidden},
            )
            self.assertFalse(engines.permits(policy.engine, name, {hidden: True}))
        chosen = engines.of(policy.engine)
        self.assertEqual(chosen.worker_arguments("project_inspect", {}), {"summary": True})
        self.assertEqual(chosen.worker_arguments("rom_build", {}), {"detail": "full"})
        self.assertEqual(chosen.worker_arguments("emulator_step", {}), {"detail": "full", "sampleCount": 4})

    def test_direct_and_unattended_keep_the_published_hold_contract(self):
        published = modretro.tools()["emulator_step"]["description"]
        for policy in (self.direct, Access(engines.MODRETRO, mode=modes.UNATTENDED)):
            step = catalog._schema("chromatic_emulator_step", {}, policy)["description"]
            self.assertTrue(step.startswith(published))
            self.assertIn("different sampleCount", step.removeprefix(published))
            self.assertFalse(scope.permitted(policy, "chromatic_emulator_step", {"inputs": "a:4 -:8 a:4"}))

    def test_guided_modretro_advertises_one_compact_sequence_without_other_worker_features(self):
        name = "chromatic_emulator_step"
        raw = contracts.hermes_schema(
            next(tool for tool in contracts.pinned_tools() if tool["name"] == "emulator_step")
        )
        args = {"inputs": "select:4 -:120 a:4 left:4 a:4 down:4 a:4 right:4 a:4 -:420", "includeImages": False}
        self.assertIsNone(schema_problem(raw["parameters"], args, name))
        for engine in (engines.MODRETRO, engines.MODRETRO_C):
            policy = Access(engine, mode=modes.GUIDED)
            guided = catalog._schema(name, raw, policy)
            params = guided["parameters"]
            self.assertIn("a:4 -:8 a:4", guided["description"])
            self.assertIsNone(schema_problem(params, args, name))
            self.assertIsNone(schema_problem(params, {"buttons": [], "frames": 6}, name))
            self.assertEqual(params["properties"]["inputs"]["type"], "string")
            self.assertFalse(params["properties"].keys() & {"debug", "route", "watch", "find"})
            self.assertFalse(engines.permits(engine, "emulator_step", args))
            with patch.object(catalog, "_policy", return_value=policy):
                deferred = catalog.discovery(
                    "tool_describe", {"names": [name]}, lambda _: json.dumps({"tools": {name: raw}})
                )
                self.assertEqual(json.loads(deferred)["tools"][name], guided)
            for change in (
                {},
                {"inputs": []},
                {"inputs": " "},
                {"inputs": "a" * 4097},
                {"route": []},
                {"frames": 20},
                {"buttons": []},
                {"sampleCount": 1},
                {"detail": "full"},
                {"find": {}},
            ):
                fields = {**args, **change}
                self.assertEqual(scope.permitted(policy, name, fields), not change, fields)
                wrapped = {"calls": [{"name": name, "arguments": fields}]}
                self.assertEqual(scope.permitted(policy, "tool_call", wrapped), not change, fields)
        self.assertNotIn("inputs", modretro.tools()["emulator_step"]["inputSchema"]["properties"])
        self.assertIn("route", raw["parameters"]["properties"])

    def test_native_defaults_allow_explicit_overrides(self):
        for tool, key, default, override in (
            ("rom_build", "captureDebugArtifacts", False, True),
            ("emulator_run", "debugMode", "rom", "source"),
            ("emulator_step", "sampleCount", 4, 1),
        ):
            self.assertEqual(modretro.worker_arguments(tool, {})[key], default)
            self.assertEqual(modretro.worker_arguments(tool, {key: override})[key], override)
        for tool in ("asset_import", "rom_build", "emulator_observe", "emulator_step", "emulator_debug"):
            self.assertEqual(modretro.worker_arguments(tool, {})["detail"], "full")

    def test_results_preserve_native_details_and_source_debug_instructions(self):
        def encode(name, data, *, error=False, native=True):
            result = {
                "structuredContent": data,
                "content": [{"type": "text", "text": "Completed (frame: 8)."}],
                "isError": error,
            }
            response = {"ok": True, "result": result, "engine": "gbstudio" if native else "hermretro"}
            return json.loads(results.encode(response, contracts.hermes_name(name), None, False))

        step = {"frame": 8, "samples": [1, 2, 3, 4]}
        self.assertEqual(encode("emulator_step", step)["result"], "Completed (frame: 8).")
        self.assertNotIn("result", encode("emulator_step", step, native=False))
        operations = {"operationResults": [{"resourceType": "actor", "resourceId": "x", "eventId": "y"}]}
        public = encode("scene_apply", operations)["structuredContent"]
        self.assertEqual(public, {"operationResults": [{"resourceId": "x", "eventId": "y"}]})
        self.assertEqual(operations["operationResults"][0]["resourceType"], "actor")
        read = {"revision": "r", "projectRevision": "p", "resourceRevision": "r"}
        self.assertEqual(encode("script_inspect", read)["structuredContent"], {"revision": "r"})
        self.assertEqual(encode("script_inspect", read, native=False)["structuredContent"]["projectRevision"], "p")
        failed = {"code": "SOURCE_DEBUG_DISABLED", "error": "worker default", "nextStep": "worker tip"}
        reply = encode("emulator_debug", failed, error=True)
        self.assertIn("captureDebugArtifacts:true", reply["error"])
        self.assertIn("debugMode:'source'", reply["error"])
        self.assertNotIn("nextStep", reply["structuredContent"])
        self.assertEqual(encode("emulator_debug", failed, error=True, native=False)["structuredContent"], failed)
