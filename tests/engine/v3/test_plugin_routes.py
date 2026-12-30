"""Plugin tests use the receiving game's configuration and normal ROM-check budget."""

import json

from .fixture import PortableGame


class PluginRoutes(PortableGame):
    def setUp(self):
        super().setUp()
        self.plugin(
            "local.wind",
            state={"power": "i8", "trail": {"type": "u16", "count": "size"}},
            settings={"size": {"type": "integer", "default": 5, "minimum": 1, "maximum": 32}},
        )
        self.file = self.game / "assets/plugins/local.wind/play-routes.json"
        self.write({"left": [["left:2", {"power": -1}]], "gust": [["a:4", {"trail[4]": 65535}]]})

    def write(self, data):
        self.file.write_text(json.dumps(data))

    def test_checks_are_opt_in_and_translate_only_package_state_names(self):
        self.assertEqual(self.convert('Game().use("local.wind").build()')["checks"], {})
        data = self.convert("""g=Game().use("local.wind")
assert g.describe("local.wind")["replay"] == "g.plugin_checks('local.wind')"
g.plugin_checks("local.wind",prefix="wind_")
g.build()""")
        self.assertEqual(list(data["game"]["checks"]), ["wind_left", "wind_gust"])
        self.assertEqual(data["checks"]["wind_left"]["covers"], ["local.wind"])
        self.assertEqual(data["checks"]["wind_left"]["steps"][0]["expect"], {"hrp_local__wind_power": -1})
        self.assertEqual(data["checks"]["wind_gust"]["steps"][0]["expect"], {"hrp_local__wind_trail[4]": 65535})

    def test_select_and_validate_against_real_buffer_lengths(self):
        game = 'Game().use("local.wind",size=3)'
        data = self.convert(game + '.plugin_checks("local.wind","left").build()')
        self.assertEqual(list(data["checks"]), ["left"])
        self.convert(game + '.plugin_checks("local.wind").build()', fails="trail[2]")
        self.convert(game + '.plugin_checks("local.wind","missing").build()', fails="no route")
        self.convert('Game().plugin_checks("local.wind").build()', fails="Activate local.wind")
        self.convert(game + '.check("left","-:2",ticks=1).plugin_checks("local.wind","left").build()', fails="prefix=")

    def test_malformed_checks_cannot_silently_pass_or_target_another_plugin(self):
        game = 'Game().use("local.wind").plugin_checks("local.wind").build()'
        for case, reason in [
            ([], "steps"),
            ([["a:4"]], "expected state"),
            ([["a:4", {}]], "1 to 16"),
            ([["a:4", {f"flag{i}": 0 for i in range(17)}]], "1 to 16"),
            ([["a:4", {"power": 128}]], "power"),
            ([["a:4", {"power": True}]], "power"),
            ([["a:4", {"trail": 0}]], "trail[0]"),
            ([["a:4", {"power[0]": 1}]], "configuration"),
            ([["a:4", {"hrp_drift_x": 1}]], "unknown state"),
            ([["left+right:1", {"power": 0}]], "opposite"),
            ([["-:3600", {"power": 0}]] * 5, "14400"),
        ]:
            with self.subTest(case=case):
                self.write({"tap": case})
                self.convert(game, fails=reason)
        self.write({f"idleWin{i}": [["-:4", {"power": 0}]] for i in range(33)})
        self.convert(game, fails="32 checks including plugin")
        self.file.write_text("{")
        self.convert(game, fails="invalid JSON")
        self.file.write_text(" " * 32769)
        self.convert(game, fails="32768")
