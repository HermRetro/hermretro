"""Plan against the last compiled plugin graph and its actual saved field layouts."""

import json
import shutil

from backend.system import paths
from tests.backend.library.plugin_fixture import ComponentCase


class PluginUpgrades(ComponentCase):
    def setUp(self):
        super().setUp()
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", self.one, dirs_exist_ok=True)
        self.make = self.one / "assets/art/make.py"
        self.manifest = self.one / "assets/plugins/local.wind/plugin.json"
        self.published = self.two / "assets/plugins/local.wind/plugin.json"
        self.call("add", "two", names=["new:local.wind"])
        self.base = json.loads(self.published.read_text())

    def publish(self, version="2.0.0", **attributes):
        self.published.write_text(json.dumps({**self.base, "version": version, **attributes}))
        self.call("save", "two", name="local.wind")
        return ["local.wind@" + version]

    def install(self, **attributes):
        self.call("add", names=self.publish("1.0.0", **attributes))
        self.make.write_text("from hermretro import Game\ng=Game()\ng.use('local.wind')\ng.build()\n")
        self.assertTrue(self.convert()["ok"])

    def test_preview_reports_the_actual_layout_before_applying_an_upgrade(self):
        alias = {"name": "count", "version": 1}
        self.install(
            state={
                "count": "u8",
                "bonus": "u16",
                "grid": {"type": "u8", "count": 4},
                "hint": {"type": "i8", "save": False},
            }
        )
        original = self.manifest.read_bytes()
        spec = self.publish(
            state={
                "gusts": {"type": "u8", "save_as": alias},
                "bonus": "u16",
                "grid": {"type": "u8", "count": 5},
                "count": {"type": "u8", "save": False},
            }
        )
        preview = self.call("validate", names=spec)
        self.assertEqual(
            preview["saveChanges"],
            {
                "local.wind": {
                    "kept": ["bonus"],
                    "renamed": {"count": "gusts"},
                    "initial": ["grid"],
                    "removed": ["grid"],
                }
            },
        )
        self.assertEqual(self.manifest.read_bytes(), original)
        self.assertEqual(self.call("add", names=spec)["saveChanges"], preview["saveChanges"])
        self.assertEqual(preview["afterReview"], ["accept", "local.wind"])
        self.assertIn("accept", self.convert()["error"])
        result = self.convert(*preview["afterReview"])
        self.assertTrue(result["ok"], result)
        self.call("validate")
        rollback = self.call("add", names=["local.wind@1.0.0"])
        self.assertEqual(rollback["saveChanges"]["local.wind"]["renamed"], {"gusts": "count"})
        self.assertEqual(self.manifest.read_bytes(), original)

    def test_incompatible_active_upgrade_cannot_displace_the_last_playable_game(self):
        self.install()
        original = self.manifest.read_bytes()
        for n, attr in enumerate((dict(targets=["compatible"]), dict(cost={"wram": 7168}))):
            issue = self.publish(f"2.{n}.0", **attr)
            for action in ("validate", "add"):
                self.call(action, names=issue, ok=False)
            self.assertEqual(self.manifest.read_bytes(), original)
        self.call("validate")

    def test_claims_and_costs_include_unrelated_active_plugins(self):
        self.call("add", names=["new:local.fog"])
        fog = self.manifest.parent.parent / "local.fog/plugin.json"
        fog.write_text(json.dumps({**json.loads(fog.read_text()), "exclusive": ["wind"], "cost": {"wram": 4000}}))
        self.call("add", names=self.publish("1.0.0"))
        self.make.write_text("from hermretro import Game\ng=Game()\ng.use('local.fog').use('local.wind')\ng.build()\n")
        self.assertTrue(self.convert()["ok"])
        for n, attr in enumerate((dict(exclusive=["wind"]), dict(cost={"wram": 3500}))):
            issue = self.publish(f"2.{n}.0", **attr)
            self.call("add", names=issue, ok=False)
        safe = self.publish("3.0.0", cost={"wram": 200})
        self.assertEqual(self.call("validate", names=safe)["combinedDeclared"]["wram"], 4202)
        self.call("add", "two", names=["new:local.sun"])
        sun = self.published.parent.parent / "local.sun/plugin.json"
        sun.write_text(json.dumps({**json.loads(sun.read_text()), "exclusive": ["wind"]}))
        self.call("save", "two", name="local.sun")
        for action in ("validate", "add"):
            self.assertIn("both own wind", self.call(action, names=["local.sun"])["activationIssue"])
        self.call("validate")

    def test_a_failed_conversion_can_restore_the_previous_pinned_plugin(self):
        self.install()
        original = self.manifest.read_bytes()
        lock = self.one / "assets/plugins.lock.json"
        before = lock.read_bytes()
        issue = self.publish(settings={"rate": {"type": "integer", "default": 3}})
        self.assertEqual(self.call("add", names=issue)["reviewSettings"], ["local.wind"])
        self.make.write_text("from hermretro import Game\ng=Game()\ng.use('local.wind',rate='broken')\ng.build()\n")
        self.assertFalse(self.convert()["ok"])
        self.assertEqual(lock.read_bytes(), before)
        rollback = self.call("add", names=["local.wind@1.0.0"])
        self.assertEqual(rollback["restored"], ["local.wind"])
        self.assertNotIn("afterReview", rollback)
        self.assertNotIn("saveChanges", rollback)
        self.assertEqual(self.manifest.read_bytes(), original)
        self.call("validate")

    def test_invalid_ambiguous_and_future_aliases_never_enter_the_library(self):
        previous = {"version": 1, "name": "count"}
        for spec in (
            {"save_as": previous},
            {"save_as": previous, "save": False},
            {"save_as": dict(previous, version=2)},
            {"save_as": dict(previous, name="not a field")},
            {"save_as": []},
        ):
            with self.subTest(spec=spec):
                data = {**self.base, "state": {"count": "u8", "also": {"type": "u8", **spec}}}
                self.published.write_text(json.dumps(data))
                self.call("save", "two", name="local.wind", ok=False)

    def test_unrelated_setting_preserves_configured_array_size_and_save_identity(self):
        settings = {"capacity": {"default": 4, "minimum": 1, "maximum": 32}}
        state = {"count": "u8", "items": {"type": "u16", "count": "capacity"}}
        self.call("add", names=self.publish("1.0.0", state=state, settings=settings))
        self.make.write_text('from hermretro import Game\nGame().use("local.wind",capacity=8).build()\n')
        result = self.convert()
        self.assertTrue(result["ok"], result)
        new = self.publish(state=state, settings={**settings, "rate": {"default": 1}})
        preview = self.call("validate", names=new)
        self.assertEqual(preview["saveChanges"]["local.wind"], {"kept": ["count", "items"]})
        self.assertEqual(preview["combinedDeclared"]["wram"], 17)
        changed = self.publish("3.0.0", state=state, settings={"capacity": {"default": 5}})
        review = self.call("validate", names=changed)
        self.assertEqual(review["saveChanges"]["local.wind"], {"kept": ["count"], "review": ["items"]})
        self.call("add", names=new)
        result = self.convert(*preview["afterReview"])
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.call("validate")["declared"]["wram"], 17)

    def test_gbc_plugins_can_use_both_sprite_banks_individually_or_together(self):
        self.install(cost={"sprite_tiles": 160}, targets=["gbc"])
        self.assertEqual(self.call("validate")["declared"]["sprite_tiles"], 160)
        self.call("add", "two", names=["new:local.sun"])
        sun = self.published.parent.parent / "local.sun/plugin.json"
        sun.write_text(json.dumps({**json.loads(sun.read_text()), "cost": {"sprite_tiles": 80}}))
        self.call("save", "two", name="local.sun")
        self.assertEqual(self.call("validate", names=["local.sun"])["combinedDeclared"]["sprite_tiles"], 240)
        heavy = self.publish(cost={"sprite_tiles": 180})
        self.call("validate", names=[*heavy, "local.sun"], ok=False)

    def test_active_replacement_respects_both_single_bank_targets(self):
        self.install()
        spec = self.publish(cost={"sprite_tiles": 160})
        for target in ("compatible", "dmg"):
            with self.subTest(target=target):
                self.make.write_text(f'from hermretro import Game\nGame(target="{target}").use("local.wind").build()\n')
                result = self.convert()
                self.assertTrue(result["ok"], result)
                self.call("validate", names=spec, ok=False)
                self.call("validate")

    def test_only_gbc_scenery_unlocks_the_second_background_bank(self):
        self.install()
        spec = self.publish(cost={"tiles": 300})
        self.call("validate", names=spec, ok=False)
        self.make.write_text(
            'from hermretro import Game\ng=Game().use("local.wind")\n'
            'g.background("bay",g.canvas(),local=True)\ng.build()\n'
        )
        result = self.convert()
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.call("validate", names=spec)["combinedDeclared"]["tiles"], 300)

    def test_changed_capacity_only_needs_review_when_the_saved_array_could_match(self):
        self.install(
            settings={"capacity": {"default": 4}},
            state={
                "count": "u8",
                "items": {"type": "u8", "count": "capacity"},
                "coins": "u16",
                "bag": {"type": "u16", "count": 10},
                "gems": {"type": "u16", "count": 4},
            },
        )
        array = {"type": "u16", "count": "capacity"}
        spec = self.publish(
            settings={"capacity": {"default": 5, "minimum": 1, "maximum": 8}},
            state={
                "count": "u8",
                "items": array,
                "coins": array,
                "bag": array,
                "jewels": {**array, "save_as": {"name": "gems", "version": 1}},
                "keys": array,
            },
        )
        change = self.call("validate", names=spec)["saveChanges"]["local.wind"]
        self.assertEqual(
            change,
            {
                "kept": ["count"],
                "removed": ["bag", "coins", "items"],
                "initial": ["bag", "coins", "items", "keys"],
                "review": ["jewels"],
            },
        )
