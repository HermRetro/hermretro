"""Guided GB Studio events can reuse a local script without relaxing project boundaries."""

import unittest

from backend import library
from backend.broker import script_inputs
from backend.broker.lane import Denied
from backend.build import modes
from backend.system import engines
from tests.support import isolated_home, make_project


def event(script):
    return {"command": "EVENT_GBVM_SCRIPT", "args": {"script": script}}


class ScriptInputs(unittest.TestCase):
    def setUp(self):
        self.root = make_project(isolated_home(self).base)
        self.access = library.Access(engine=engines.MODRETRO, root=self.root, mode=modes.GUIDED)
        self.art = self.root / "art"
        self.art.mkdir(exist_ok=True)

    def test_file_in_nested_events_expands_once(self):
        code = "; lantern toggle\nVM_IDLE 1\n"
        (self.art / "toggle.gbvm").write_text(code)
        child = event("@art/toggle.gbvm")
        script_inputs.prepare(self.access, {"operations": [{"events": [{"children": {"true": [child]}}]}]})
        self.assertEqual(child, event(code))
        plugin = {"command": "CUSTOM_DIALOGUE", "args": {"script": "@art/missing.gbvm"}}
        script_inputs.prepare(self.access, plugin)
        self.assertEqual(plugin["args"]["script"], "@art/missing.gbvm")

    def test_reject_escaped_line_breaks_empty_and_commented_out_updates(self):
        for value in ["", "  ", "; disabled\n; VM_IDLE 1", r"; title\nVM_IDLE 1", r"VM_IDLE 1\nVM_IDLE 2"]:
            with self.subTest(value=value), self.assertRaisesRegex(Denied, "GBVM"):
                script_inputs.prepare(self.access, event(value))
        with self.assertRaisesRegex(Denied, "GBVM"):
            script_inputs.prepare(self.access, {"patch": {"args": {"script": r"; title\nVM_IDLE 1"}}})
        script_inputs.prepare(self.access, event("; title\nVM_IDLE 1"))

    def test_local_file_scope_and_total(self):
        file = self.art / "toggle.gbvm"
        file.write_text("VM_IDLE 1\n" * 4000)
        (self.art / "link.gbvm").symlink_to(file)
        (self.art / "bad.gbvm").write_bytes(b"\xff")
        for value in [
            "@art/link.gbvm",
            "@art/bad.gbvm",
            "@art/../art/toggle.gbvm",
            "@art/missing.gbvm",
            "@/toggle.gbvm",
        ]:
            with self.subTest(value=value), self.assertRaises(Denied):
                script_inputs.prepare(self.access, event(value))
        with self.assertRaisesRegex(Denied, "64 KiB"):
            script_inputs.prepare(self.access, [event("@art/toggle.gbvm"), event("@art/toggle.gbvm")])

    def test_typed_argument_error_includes_the_fix(self):
        setter = {"command": "EVENT_SET_VALUE", "args": {"value": 1}}
        with self.assertRaisesRegex(Denied, "typed value"):
            script_inputs.prepare(self.access, setter)
        setter["args"]["value"] = {"type": "number", "value": 1}
        script_inputs.prepare(self.access, setter)
