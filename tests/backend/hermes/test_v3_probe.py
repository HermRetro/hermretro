"""Hermes may validate the deferred target before the SDK can narrow it for a chat."""

import json
import unittest
from copy import deepcopy

from backend.features import FEATURES
from backend.hermes import catalog, declare, deferred, deferred_forms
from backend.library import Access
from backend.system import engines


class DeferredForms(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.schemas = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}

    def test_probe_keeps_the_canonical_model_and_all_advertised_schemas_unchanged(self):
        changed = set()
        for name, source in self.schemas.items():
            original = deepcopy(source)
            sent = deferred_forms.probe(name, source["parameters"])
            if sent == source["parameters"]:
                continue
            changed.add(name)
            for key in ("parameters", "input_schema"):
                wrapper = {"name": name, "description": source["description"], key: sent}
                before = deepcopy(wrapper)
                normal = {**wrapper, key: source["parameters"]}
                for engine in engines.PROFILES:
                    policy = Access(engine)
                    if policy.visible(name):
                        with self.subTest(tool=name, engine=engine, field=key):
                            self.assertEqual(
                                catalog._schema(name, wrapper, policy), catalog._schema(name, normal, policy)
                            )
                self.assertEqual(wrapper, before)
            self.assertEqual(source, original)
        self.assertEqual(
            changed,
            {
                "chromatic_graphics_analyze",
                "chromatic_project_script",
                "chromatic_emulator_inspect",
                "chromatic_emulator_step",
            },
        )

    def test_wrong_aliases_get_concise_guidance_without_altering_the_refusal(self):
        for name, field in (
            ("chromatic_graphics_analyze", "assetPath"),
            ("chromatic_project_script", "script"),
            ("chromatic_emulator_inspect", "view:oam"),
        ):
            params = deferred_forms.probe(name, self.schemas[name]["parameters"])
            problem = f"tool_call to '{name}' failed argument validation at arguments (oneOf): invalid"
            raw = json.dumps({"error": problem, "parameters": params})
            result = deferred.validation(raw, Access(engines.HERMRETRO_V3), catalog._schema)
            message = json.loads(result)
            self.assertIn("did not run", message["error"])
            self.assertIn(field, message["error"])
            self.assertNotIn("parameters", message)

    def test_invalid_reduce_never_selects_an_output_or_substitutes_another_tool(self):
        name = "chromatic_graphics_reduce"
        problem = f"tool_call to '{name}' is missing required argument(s): sourcePath, outputPath."
        raw = json.dumps({"error": problem, "parameters": self.schemas[name]["parameters"]})
        message = json.loads(deferred.validation(raw, Access(engines.HERMRETRO_V3), catalog._schema))
        for field in ("sourcePath", "outputPath", "assetPath", "did not run"):
            self.assertIn(field, message["error"])
