import json
import unittest

from backend.system import engines, modretro, paths

CONTRACTS = {tool["name"]: tool for tool in json.loads(paths.PINNED_TOOLS.read_text(encoding="utf-8"))["tools"]}
NEEDED = {
    (engines.MODRETRO, "project_create"): {"template": "starter"},
    (engines.HERMRETRO, "project_create"): {"template": "c"},
    (engines.SCRATCH, "project_create"): {"template": "c"},
    (engines.MODRETRO, "asset_import"): {"kind": "sprite"},
}
SAMPLES = {"colors": ["#FFFFFF", "#AAAAAA", "#555555", "#000000"], "sprite": {"profile": "static"}}


def values(option, schema):
    """Some values an option could have."""
    if option in SAMPLES:
        return [SAMPLES[option]]
    return schema.get("enum") or [
        {"object": {}, "array": [], "integer": 1, "string": "x"}.get(schema.get("type"), True)
    ]


class Withheld(unittest.TestCase):
    """What the worker hears an agent lacks is what the studio would refuse it."""

    def test_a_tool_is_withheld_when_its_engine_does_not_have_it(self):
        for engine in (*engines.ENGINES, None):
            lacks = {name for name in engines.withheld(engine, CONTRACTS) if "." not in name}
            self.assertEqual(lacks, CONTRACTS.keys() - engines.of(engine).tools, engine)

    def test_the_studio_refuses_every_withheld_option(self):
        for engine in engines.ENGINES:
            options = [name.split(".") for name in engines.withheld(engine, CONTRACTS) if "." in name]
            self.assertTrue(options, engine)
            for tool, option in options:
                with self.subTest(engine=engine, tool=tool, option=option):
                    call = NEEDED.get((engine, tool), {})
                    self.assertTrue(engines.permits(engine, tool, call))
                    self.assertFalse(engines.permits(engine, tool, {**call, option: None}))

    def test_every_other_option_is_one_the_studio_accepts(self):
        for engine in engines.ENGINES:
            withheld = engines.withheld(engine, CONTRACTS)
            for tool in CONTRACTS.keys() & engines.of(engine).tools:
                for option, schema in CONTRACTS[tool]["inputSchema"]["properties"].items():
                    if f"{tool}.{option}" not in withheld:
                        calls = [{**NEEDED.get((engine, tool), {}), option: value} for value in values(option, schema)]
                        with self.subTest(engine=engine, tool=tool, option=option):
                            self.assertTrue(any(engines.permits(engine, tool, call) for call in calls))

    def test_the_options_the_studio_itself_leaves_out(self):
        scene_start, one_file = "emulator_run.testStart", "rom_build.sourcePath"
        for engine in (engines.HERMRETRO, engines.SCRATCH):
            self.assertEqual(
                {name for name in engines.withheld(engine, CONTRACTS) if "." in name}, {scene_start, one_file}
            )
        published = {name: row["inputSchema"]["properties"].keys() for name, row in modretro.tools().items()}
        self.assertEqual(
            {name: left for name, options in published.items() if (left := modretro.lacks(name, options))},
            {"project_create": {"templateSourcePath"}, "rom_build": {"sourcePath", "colorMode"}},
        )

    def test_modretro_lacks_what_only_the_shared_worker_has(self):
        lacks = engines.withheld(engines.MODRETRO, CONTRACTS)
        for name in ("event_describe", "asset_import.replace", "emulator_run.testStart", "emulator_replay"):
            self.assertIn(name, lacks)
        self.assertNotIn("emulator_replay", engines.withheld(engines.HERMRETRO, CONTRACTS))
