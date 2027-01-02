"""Advice in the plugin must only refer to tools exposed to that engine's agent."""

import re
import unittest

from backend.hermes import authoring, workflow
from backend.system import engines


class EngineAdvice(unittest.TestCase):
    def test_every_profile_names_only_available_tools_and_its_own_guide(self):
        for engine, profile in engines.PROFILES.items():
            with self.subTest(engine=engine):
                advice = authoring.of(engine)
                text = " ".join([workflow.rules(engine), profile.new_project, *advice.hints.values()])
                named = set(re.findall(r"\bchromatic_([a-z_]+)\b", text))
                self.assertTrue(named)
                self.assertFalse(named - profile.tools, named - profile.tools)
                self.assertIn("hermretro:" + profile.guide, text)
                for other in engines.ENGINES.values():
                    if profile.guide != other.guide:
                        self.assertNotIn("hermretro:" + other.guide, text)

    def test_new_chat_only_offers_the_selected_creation_path(self):
        native = workflow.rules(engines.ORIGINAL)
        runtime = workflow.rules(engines.HERMRETRO)
        self.assertIn("sourcePath", native)
        self.assertNotIn("sourcePath", runtime)
        self.assertIn("hr_run()", runtime)
        self.assertNotIn("hr_run()", native)
        self.assertNotIn('template "c"', native)
