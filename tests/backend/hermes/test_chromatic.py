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
from tests.support import isolated_home


class Chromatic(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.direct = Access(engines.MODRETRO, mode=modes.BUILD)
        self.guided = Access(engines.MODRETRO, mode=modes.GUIDED)

    def test_published_tools_match_live_and_deferred_schemas(self):
        source = paths.PLUGIN_ROOT / "backend/system/chromatic-1.0.35.json"
        self.assertEqual(
            hashlib.sha256(source.read_bytes()).hexdigest(),
            "8643c94a39c5d5125774aa644c932a492caef7269c5785eb9c81579ba8fe6b15",
        )
        native = modretro.tools()
        self.assertEqual(len(native), 79)
        raw = [contracts.hermes_schema(tool) for tool in contracts.agent_tools()]
        registry = {item["name"]: item for item in raw}
        with patch.object(catalog, "_policy", return_value=self.direct):
            live = catalog.request({"tools": raw})["request"]["tools"]
            self.assertEqual({s["name"] for s in live}, {contracts.hermes_name(n) for n in native})
            deferred = catalog.discovery("tool_describe", {}, lambda _: json.dumps({"tools": registry}))
            self.assertEqual(json.loads(deferred)["tools"], {item["name"]: item for item in live})
        for item in live:
            name = item["name"].removeprefix("chromatic_")
            schema = native[name]["inputSchema"]
            fields = item["parameters"]["properties"]
            if name in contracts.CREATORS:
                self.assertNotIn("destinationPath", fields)
                if name == "project_create":
                    self.assertEqual(fields["template"]["enum"], ["starter"])
                    self.assertNotIn("templateSourcePath", fields)
            elif name == "rom_build":
                self.assertEqual(set(fields), {"timeoutMs", "captureDebugArtifacts"})
            elif name == "asset_import":
                self.assertEqual(fields["id"]["format"], "uuid")
            elif name == "toolchain_doctor":
                self.assertNotIn("cBuild", fields["tasks"]["items"]["enum"])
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
                for field, length in (("expectedRevision", 64), ("expectedSha256", 64), ("sessionId", 32)):
                    if re.fullmatch(r"<[^>]+>", str(values.get(field))):
                        values[field] = "a" * length
                with self.subTest(page=page.name, name=name, values=values):
                    parameters = {**schema["parameters"], "additionalProperties": False}
                    self.assertIsNone(schema_problem(parameters, values, name))
                    self.assertTrue(engines.permits(engines.MODRETRO, name.removeprefix("chromatic_"), values))
                    seen.add(name)
        self.assertTrue({"chromatic_rom_build", "chromatic_emulator_step", "chromatic_project_create"} <= seen)

    def test_modes_do_not_change_the_native_engine(self):
        for policy in (self.direct, self.guided):
            self.assertTrue(scope.permitted(policy, "chromatic_emulator_step", {"buttons": [], "frames": 8}))
            for tool, args in (
                ("emulator_step", {"route": []}),
                ("emulator_run", {"testStart": {}}),
                ("rom_build", {"replayChecks": True}),
                ("project_inspect", {"summary": True}),
                ("scene_apply", {"operations": [{"target": {"eventId": "x"}}]}),
                ("asset_import", {"kind": "sprite", "sprite": {"paletteIndex": 1}}),
                ("settings_update", {"settings": {"startMoveSpeed": 1}}),
                ("toolchain_doctor", {"tasks": ["cBuild"]}),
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

    def test_every_mode_is_told_how_to_repeat_a_hold(self):
        published = modretro.tools()["emulator_step"]["description"]
        for policy in (self.direct, self.guided, Access(engines.MODRETRO, mode=modes.UNATTENDED)):
            step = catalog._schema("chromatic_emulator_step", {}, policy)["description"]
            self.assertTrue(step.startswith(published))
            self.assertIn("different sampleCount", step.removeprefix(published))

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
        read = {"revision": "r", "projectRevision": "p", "resourceRevision": "r"}
        self.assertEqual(encode("script_inspect", read)["structuredContent"], {"revision": "r"})
        self.assertEqual(encode("script_inspect", read, native=False)["structuredContent"]["projectRevision"], "p")
        failed = {"code": "SOURCE_DEBUG_DISABLED", "error": "worker default", "nextStep": "worker tip"}
        reply = encode("emulator_debug", failed, error=True)
        self.assertIn("captureDebugArtifacts:true", reply["error"])
        self.assertIn("debugMode:'source'", reply["error"])
        self.assertNotIn("nextStep", reply["structuredContent"])
        self.assertEqual(encode("emulator_debug", failed, error=True, native=False)["structuredContent"], failed)
