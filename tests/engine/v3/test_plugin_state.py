"""Exercise the same lifetime specification on a standalone copy and its generated C."""

from .fixture import PortableGame


class PluginState(PortableGame):
    def test_setting_sizes_a_buffer_and_only_opted_in_bytes_reach_history_and_battery(self):
        self.plugin(
            "local.delay_line",
            settings={"frames": {"type": "integer", "default": 12, "minimum": 1, "maximum": 120}},
            state={
                "values": {"type": "i16", "count": "frames", "restart": True},
                "total": {"type": "u16", "initial": 60000, "rewind": False},
                "cursor": {"type": "u8", "save": False},
                "a_very_long_but_valid_name": "i8",
            },
        )
        source = """g=Game().use("local.delay_line",frames=40)
g.save.enable()
g.rewind(steps=3)
g.build()"""
        data = self.convert(source)
        report = data["profile"]
        self.assertEqual(report["systems"]["local.delay_line"]["wram"], 84)
        self.assertEqual(report["save"]["recordBytes"], 7 + 3 * 6 + 83)
        blocks = report["rewind"]["blocks"]
        self.assertEqual(blocks["hrp_local__delay_line_values"], 80)
        self.assertNotIn("hrp_local__delay_line_total", blocks)
        self.assertEqual(blocks["hrp_local__delay_line_cursor"], 1)
        self.assertEqual(blocks["hrp_local__delay_line_a_very_long_but_valid_name"], 1)
        self.assertEqual(self.convert(), data)

    def test_typed_scalar_keeps_original_tags_and_changed_shapes_get_fresh_tags(self):
        def table(spec, version=1):
            self.plugin("local.bank", state={"debt": spec}, save_version=version)
            self.convert('g=Game().use("local.bank")\ng.save.enable()\ng.build(upgrade=["local.bank"])')
            return (self.index.parent / "game_save.h").read_text()

        old = table("i16")
        self.assertEqual(old, table({"type": "i16", "restart": True, "rewind": False}))
        self.assertNotEqual(old, table({"type": "i16", "count": 1}))
        self.assertNotEqual(old, table("u16"))
        self.assertNotEqual(old, table("i16", 2))

    def test_invalid_lifetimes_and_buffer_sizes_report_the_plugin_and_field(self):
        for spec in [
            None,
            [],
            "int",
            {"type": "u8", "init": 4},
            {"type": "u8", "rewind": 1},
            {"type": "u16", "save": "no"},
            {"type": "bool", "initial": 2},
            {"type": "i8", "initial": -129},
            {"type": "u8", "initial": 256},
            {"type": "u16", "count": 0},
            {"type": "i16", "count": True},
            {"type": "u8", "count": "missing"},
            {"type": "u8", "count": "toggle"},
            {"type": "u8", "count": 2, "initial": 1},
        ]:
            with self.subTest(spec=spec):
                self.plugin(
                    "local.flow", settings={"toggle": {"type": "boolean", "default": True}}, state={"trail": spec}
                )
                self.convert('Game().use("local.flow").build()', fails="local.flow.trail")
        self.plugin("local.flow", state={"trail": {"type": "u16", "count": 4000}})
        self.convert('Game().use("local.flow").build()', fails="wram")
