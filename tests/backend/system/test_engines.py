import json
import unittest

from backend.system import engines, modretro, paths

CONTRACTS = {tool["name"]: tool for tool in json.loads(paths.PINNED_TOOLS.read_text(encoding="utf-8"))["tools"]}
NEEDED = {
    (engines.ORIGINAL, "project_create"): {"template": "starter"},
    (engines.ORIGINAL, "asset_import"): {"kind": "sprite"},
    (engines.MODRETRO_C, "project_create"): {"template": "c"},
    (engines.MODRETRO, "project_create"): {"template": "starter"},
    (engines.HERMRETRO, "project_create"): {"template": "c"},
    (engines.HERMRETRO_V3, "project_create"): {"template": "c"},
    (engines.HERMRETRO_V2, "project_create"): {"template": "c"},
    (engines.SCRATCH, "project_create"): {"template": "c"},
    (engines.MODRETRO, "asset_import"): {"kind": "sprite"},
}
SAMPLES = {"colors": ["#FFFFFF", "#AAAAAA", "#555555", "#000000"], "sprite": {"profile": "static"}}


def example(engine, tool, option):
    if engine in (engines.MODRETRO_C, engines.ORIGINAL_C) and (tool, option) == ("rom_build", "colorMode"):
        return {"sourcePath": "src/test.c"}  # The selected game already has a target in gbdk.json.
    return NEEDED.get((engine, tool), {})


def values(option, schema):
    """Some values an option could have."""
    if option in SAMPLES:
        return [SAMPLES[option]]
    return schema.get("enum") or [
        {"object": {}, "array": [], "integer": 1, "string": "x"}.get(schema.get("type"), True)
    ]


def refused(engine):
    """The options on an engine's list that it does not merely hide."""
    return {name for name in engines.withheld(engine, CONTRACTS) if "." in name} - engines.of(engine).hidden


class Withheld(unittest.TestCase):
    """What the worker hears an agent lacks, and what the studio does with a call that has it anyway."""

    def test_a_tool_is_withheld_when_its_engine_does_not_have_it(self):
        for engine in (*engines.PROFILES, None):
            lacks = {name for name in engines.withheld(engine, CONTRACTS) if "." not in name}
            self.assertEqual(lacks, CONTRACTS.keys() - engines.of(engine).tools, engine)

    def test_the_studio_refuses_the_withheld_options_and_no_other(self):
        for engine in engines.PROFILES:
            for tool in CONTRACTS.keys() & engines.of(engine).tools:
                for option, schema in CONTRACTS[tool]["inputSchema"]["properties"].items():
                    calls = [{**example(engine, tool, option), option: value} for value in values(option, schema)]
                    with self.subTest(engine=engine, tool=tool, option=option):
                        permitted = any(engines.permits(engine, tool, call) for call in calls)
                        self.assertEqual(permitted, f"{tool}.{option}" not in refused(engine))

    def test_an_option_is_refused_for_being_there_whatever_its_value(self):
        for engine in engines.PROFILES:
            for tool, option in (name.split(".") for name in refused(engine)):
                with self.subTest(engine=engine, tool=tool, option=option):
                    call = NEEDED.get((engine, tool), {})
                    self.assertTrue(engines.permits(engine, tool, call))
                    self.assertFalse(engines.permits(engine, tool, {**call, option: None}))

    def test_the_options_the_studio_itself_leaves_out(self):
        v3 = {"emulator_run.testStart", "rom_build.sourcePath"}
        shared = v3 | {
            "rom_build.pocket",
            "emulator_inspect.rect",
            "emulator_step.feedback",
            "emulator_run.includeImages",
            "emulator_run.scale",
        }
        self.assertEqual(refused(engines.HERMRETRO), shared)
        self.assertEqual(refused(engines.HERMRETRO_V2), shared)
        self.assertEqual(refused(engines.HERMRETRO_V3), v3)
        self.assertEqual(
            refused(engines.SCRATCH),
            shared
            | {"rom_build.quickCheck", "emulator_step.find", "emulator_step.savedRoute", "emulator_step.trialPath"},
        )
        published = {name: row["inputSchema"]["properties"].keys() for name, row in modretro.tools().items()}
        self.assertEqual(
            {name: left for name, options in published.items() if (left := modretro.lacks(name, options))},
            {"project_create": {"templateSourcePath"}},
        )

    def test_modretro_lacks_what_only_the_shared_worker_has(self):
        lacks = engines.withheld(engines.MODRETRO, CONTRACTS)
        for name in ("event_describe", "asset_import.replace", "emulator_run.testStart", "emulator_replay"):
            self.assertIn(name, lacks)
        self.assertNotIn("emulator_replay", engines.withheld(engines.HERMRETRO, CONTRACTS))
