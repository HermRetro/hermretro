import json
import unittest
from unittest import mock

from backend.system import flags, paths
from tests.support import isolated_home

MANIFEST = """name: hermretro
config_schema:
  hardware_enabled:
    type: bool
    default: false

# a comment between settings
  flag_level_editor:  # a note
    type: bool
    default: false
    label: Level editor
  # another
  flag_tabs:
    type: bool
provides_hooks:
  - flag_not_a_setting:
"""


class Flags(unittest.TestCase):
    def setUp(self):
        self.root = isolated_home(self).base
        self.assertEqual(paths._hermes_root(), self.root)
        self.link = self.root / "profiles/hermretro/plugins/hermretro"
        self.link.parent.mkdir(parents=True)
        self.state = self.root / "hermretro-dev"
        self.state.mkdir()
        self.companion = self.root / "plugins/hermretro-dev"
        self.companion.mkdir(parents=True)
        (self.state / "config.json").write_text(json.dumps({"repository": str(paths.PLUGIN_ROOT)}))

    def test_only_the_linked_checkout_uses_the_private_selection(self):
        source = self.state / "dev.json"
        source.write_text(json.dumps({"engine": "hermretro", "flags": ["benchmark", "retired", "benchmark"]}))
        self.assertEqual(flags.read(), flags.Selection())
        self.link.symlink_to(paths.PLUGIN_ROOT)
        self.assertEqual(flags.read(), flags.Selection(("benchmark",), "hermretro"))
        self.companion.rename(self.root / "removed")
        self.assertEqual(flags.read(), flags.Selection())
        (self.root / "removed").rename(self.companion)
        for invalid in (
            "{",
            "null",
            '{"flags": [], "engine": "wrong"}',
            '{"flags": 1, "engine": "gbdk"}',
            '{"flags": ["benchmark", 1], "engine": "gbdk"}',
        ):
            source.write_text(invalid)
            self.assertEqual(flags.read(), flags.Selection())

    def test_a_retained_gateway_reads_the_current_catalog(self):
        self.link.symlink_to(paths.PLUGIN_ROOT)
        (self.state / "dev.json").write_text('{"engine":"gbdk","flags":["new_flag"]}')
        catalog = self.root / "experiments.json"
        self.enterContext(mock.patch.object(flags, "CATALOG", catalog))
        catalog.write_text('{}')
        self.assertEqual(flags.read(), flags.Selection((), "gbdk"))
        catalog.write_text('{"new_flag":"New flag"}')
        self.assertEqual(flags.read(), flags.Selection(("new_flag",), "gbdk"))

    def test_preview_reads_its_own_workspace_only(self):
        tree = self.state / "snapshots/revision/plugin"
        tree.mkdir(parents=True)
        self.link.symlink_to(tree)
        self.enterContext(mock.patch.object(paths, "PLUGIN_ROOT", tree))
        (self.state / "dev.json").write_text('{"engine":"gbdk","flags":["benchmark"]}')
        for name in ("first", "second"):
            home = self.state / "ws" / name
            home.mkdir(parents=True)
            with mock.patch.object(paths, "hermretro_home", return_value=home):
                self.assertEqual(flags.read(), flags.Selection())
                (home / "dev.json").write_text('{"engine":"gbdk","flags":["discover"]}')
                self.assertEqual(flags.read(), flags.Selection(("discover",), "gbdk"))

    def test_each_setting_reads_with_its_properties(self):
        schema = flags.config_schema(MANIFEST)
        self.assertEqual(schema["flag_level_editor"], {"type": "bool", "default": "false", "label": "Level editor"})
        self.assertEqual(flags.config_schema("name: hermretro\n"), {})
        folded = "config_schema:\n  a:\n    description: >-\n      one\n      two\n    type: bool\n"
        self.assertEqual(flags.config_schema(folded), {"a": {"description": ">-", "type": "bool"}})
        commented = "config_schema:\n  a:  # note\n    type: bool  # note\n    default: false#not-a-comment\n"
        self.assertEqual(flags.config_schema(commented), {"a": {"type": "bool", "default": "false#not-a-comment"}})

    def test_a_schema_in_another_form_is_refused_not_misread(self):
        for schema in (
            'config_schema:\n  "flag_quoted":\n    type: bool\n',
            "config_schema:\n  flag-dashed:\n    type: bool\n",
            "config_schema:\n    flag_deeper:\n      type: bool\n",
            "config_schema: {flag_flow: {type: bool}}\n",
        ):
            with self.subTest(schema=schema), self.assertRaises(ValueError):
                flags.config_schema(schema)
