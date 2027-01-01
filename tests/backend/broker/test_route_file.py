"""A route file has the same authority as inline steps in the bound game."""

import json
import os
import unittest

from backend.broker.lane import Denied
from backend.broker.route_file import step_arguments
from backend.library import Access
from backend.system import engines
from tests.support import isolated_home, make_project


class RouteFile(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = make_project(self.base, "Run")
        self.access = Access(engines.HERMRETRO, self.root)
        self.path = self.root / "scratch/run.json"
        self.path.parent.mkdir(exist_ok=True)
        self.steps = [
            {"inputs": "a:2 -:8"},
            {"inputs": "right:60", "until": {"variable": "hp", "equals": 0}, "expect": {"variables": {"hp": 0}}},
        ]
        self.path.write_text(json.dumps(self.steps))

    def expand(self, **options):
        return step_arguments(str(self.root), self.access, {"routePath": "scratch/run.json", **options})

    def test_optional_prefix_edit_and_inline(self):
        inline = {"route": self.steps}
        self.assertIs(step_arguments(None, None, inline), inline)
        self.assertEqual(self.expand(), inline)
        self.assertEqual(self.expand(routeSteps=1, detail="full"), {"route": self.steps[:1], "detail": "full"})
        self.path.write_text('[{"inputs":"b:1"}]')
        self.assertEqual(self.expand(), {"route": [{"inputs": "b:1"}]})
        with self.assertRaises(Denied):
            step_arguments(str(self.root), self.access, {"routeSteps": 1, **inline})

    def test_bound_game_and_engine_required(self):
        for root, access in ((None, self.access), (str(self.base), self.access), (str(self.root), None)):
            with self.assertRaises(Denied):
                step_arguments(root, access, {"routePath": "scratch/run.json"})
        for engine in (engines.SCRATCH, engines.HERMRETRO):
            self.access = Access(engine, self.root)
            for step in (
                {"until": {"scene": "End"}},
                {"expect": {"scene": "End"}},
                {"until": {"variable": "x", "scene": "End"}},
            ):
                self.path.write_text(json.dumps([step]))
                with self.assertRaises(Denied) as denied:
                    self.expand()
                self.assertEqual(denied.exception.code, "ENGINE_MISMATCH")

    def test_reject_links_hidden_nested_and_external_files(self):
        other = self.base / "outside.json"
        other.write_text(self.path.read_text())
        (self.path.parent / "link.json").symlink_to(other)
        os.link(other, self.path.parent / "hard.json")
        (self.path.parent / ".secret.json").write_bytes(self.path.read_bytes())
        nested = make_project(self.path.parent, "Nested")
        (nested / "run.json").write_bytes(self.path.read_bytes())
        for value in (
            str(other),
            "scratch/../../outside.json",
            "scratch/link.json",
            "scratch/hard.json",
            "scratch/.secret.json",
            "scratch/Nested/run.json",
            None,
        ):
            with self.subTest(value=value), self.assertRaises(Denied):
                self.expand(routePath=value)

    def test_invalid_files_and_conflicts(self):
        for args in ({"route": []}, {"inputs": "a:1"}, {"watch": {}}, *({"routeSteps": n} for n in (0, True, 3, "1"))):
            with self.subTest(args=args), self.assertRaises(Denied):
                self.expand(**args)
        for raw in (
            b"[]",
            b"{}",
            b"[1]",
            b"[{]",
            b'[{"x":NaN}]',
            b'\xff',
            b'[{"x":1e999}]',
            json.dumps(self.steps * 5).encode(),
            b" " * 65536 + b"[{}]",
        ):
            self.path.write_bytes(raw)
            with self.assertRaises(Denied):
                self.expand()

    def test_feedback_uses_the_same_scoped_v3_route_and_workspace(self):
        options = {"debug": {"variableNames": ["hp"]}, "sampleCount": 1, "feedback": True}
        with self.assertRaises(Denied):
            self.expand(**options)
        self.access = Access(engines.HERMRETRO_V3, self.root)
        self.assertEqual(self.expand(**options), {"route": self.steps, **options})
        with self.assertRaises(Denied):
            self.expand(**options, watch={"variableNames": ["hp"]})
        self.assertFalse(engines.permits(engines.HERMRETRO_V2, "emulator_step", {"feedback": True}))

    def test_route_files_keep_all_sixteen_v3_steps_and_explicit_prefixes(self):
        steps = [{"inputs": f"right:{i + 1}"} for i in range(16)]
        self.path.write_text(json.dumps(steps))
        with self.assertRaisesRegex(Denied, "1–8"):
            self.expand()
        self.access = Access(engines.HERMRETRO_V3, self.root)
        self.assertEqual(self.expand(), {"route": steps})
        self.assertEqual(self.expand(routeSteps=15), {"route": steps[:15]})
        self.path.write_text(json.dumps(steps + steps[:1]))
        with self.assertRaisesRegex(Denied, "1–16"):
            self.expand(routeSteps=16)

    def test_duplicate_actions_and_expectations_cannot_silently_replace_earlier_fields(self):
        self.access = Access(engines.HERMRETRO_V3, self.root)
        for raw in (
            '[{"inputs":"a:1","inputs":"b:1"}]',
            '[{"inputs":"a:1","expect":{"variables":{"hp":1,"hp":2}}}]',
        ):
            self.path.write_text(raw)
            with self.assertRaisesRegex(Denied, "Duplicate JSON field"):
                self.expand()
