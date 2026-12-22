import json
import unittest

from backend.system import engines, paths

CONTRACTS = {tool["name"]: tool for tool in json.loads(paths.PINNED_TOOLS.read_text(encoding="utf-8"))["tools"]}


class Withheld(unittest.TestCase):
    """What the worker hears an agent lacks is what the studio would refuse it."""

    def test_a_tool_is_withheld_when_its_engine_does_not_have_it(self):
        for engine in (*engines.ENGINES, None):
            lacks = {name for name in engines.withheld(engine, CONTRACTS) if "." not in name}
            self.assertEqual(lacks, CONTRACTS.keys() - engines.of(engine).tools, engine)

    def test_modretro_refuses_every_withheld_option(self):
        options = [name.split(".") for name in engines.withheld(engines.MODRETRO, CONTRACTS) if "." in name]
        self.assertTrue(options)
        for tool, option in options:
            with self.subTest(tool=tool, option=option):
                call = {"kind": "sprite"} if tool == "asset_import" else {}
                self.assertTrue(engines.permits(engines.MODRETRO, tool, call))
                self.assertFalse(engines.permits(engines.MODRETRO, tool, {**call, option: None}))

    def test_advice_that_is_asked_about_differs_between_the_engines(self):
        for name in ("event_describe", "asset_import.replace", "emulator_run.testStart", "emulator_replay"):
            self.assertIn(name, engines.withheld(engines.MODRETRO, CONTRACTS))
        self.assertNotIn("emulator_replay", engines.withheld(engines.HERMRETRO, CONTRACTS))


if __name__ == "__main__":
    unittest.main()
