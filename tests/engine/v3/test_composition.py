import json

from .fixture import PortableGame


class Composition(PortableGame):
    def test_rebake_committed_example_and_remove_all_plugins(self):
        info = json.loads(self.index.read_text())
        rebuilt = self.convert()
        for field in ("game", "inputs", "outputs", "checks", "manual", "callOptions", "studioEvents"):
            self.assertEqual(info[field], rebuilt[field])
        self.assertEqual(rebuilt["game"]["plugins"], ["drift"])
        result = self.convert("Game().build()")
        self.assertEqual(result["game"]["plugins"], [])
        self.assertFalse(any(self.index.parent.glob("plugin*.c")))

    def test_preflight_diagnoses_dependencies_settings_and_resource_conflicts(self):
        self.plugin("weather", requires=["drift@^2.0.0"])
        use = "Game().use('weather').build()"
        original = self.index.read_bytes()
        self.convert(use, fails="cannot satisfy")
        self.plugin("weather", requires=["rain"])
        self.plugin("rain", requires=["weather"])
        self.convert(use, fails="weather -> rain -> weather")
        self.plugin("rain", exclusive=["lcd"])
        self.plugin("weather", requires=["rain"], exclusive=["lcd"])
        self.convert(use, fails="both own lcd")
        self.plugin("rain", cost={"sprites": 24})
        self.plugin("weather", requires=["rain"], cost={"sprites": 17})
        self.convert(use, fails="above 40")
        self.convert("Game().use('drift', speed=17).build()", fails="from 1 to 8")
        self.convert("Game().use('drift', speeed=1).build()", fails="unknown settings")
        self.convert("Game().use('../../other').build()", fails="lowercase plugin id")
        self.assertEqual(self.index.read_bytes(), original)

    def test_metadata_and_paths_are_portable_between_the_studio_and_a_standalone_game(self):
        for fields, reason in [
            ({"example": ["wrong"]}, "short example"),
            ({"checks": [123]}, "example checks"),
            ({"type": "x" * 65}, "short type"),
            ({"conflicts": ["bad@1.2.3"]}, "lowercase plugin id"),
            ({"requires": ["bad@*"]}, "use name"),
        ]:
            with self.subTest(fields=fields):
                self.plugin("mist", **fields)
                self.convert('Game().use("mist").build()', fails=reason)
        self.plugin("mist")
        (self.game / "assets/plugins/mist/example.py").write_text("metadata only")
        self.convert('Game().use("mist").build()', fails="Unsupported game plugin file")

    def test_lock_damage_does_not_deactivate_an_installed_package(self):
        lock = self.game / "assets/plugins.lock.json"
        original = self.index.read_bytes()
        lock.write_text('{"api":1,"plugins":{}}')
        self.convert("Game().build()", fails="Restore the plugin lock")
        lock.rename(self.game / "missing.json")
        self.convert(fails="Restore the plugin lock")
        self.assertEqual(self.index.read_bytes(), original)
        self.index.rename(self.game / "old.json")
        lock.write_text('{"api":1,"plugins":{"drift":{}}}')
        self.convert(fails="Unsupported plugin lock")

    def test_refuse_hand_edited_generated_c_and_keep_stable_source_hashes(self):
        source = self.index.parent / "art.c"
        edited = source.read_bytes() + b"// user edit"
        source.write_bytes(edited)
        self.convert("Game().build()", fails="Preserve edits")
        self.assertEqual(source.read_bytes(), edited)

    def test_deterministic_order_and_transitive_dependencies(self):
        self.plugin("wind", requires=["cloud"], order=-10)
        self.plugin("cloud", order=10)
        self.plugin("bird", order=-5)
        first = self.convert("Game().use('wind').use('bird').build()")
        self.assertEqual(first["game"]["plugins"], ["cloud", "wind", "bird"])
        second = self.convert("Game().use('bird').use('wind').build()")
        self.assertEqual(first["outputs"], second["outputs"])
        self.assertEqual(first["inputs"]["assets/plugins.lock.json"], second["inputs"]["assets/plugins.lock.json"])

    def test_cartridge_options_and_game_state_can_have_the_same_name(self):
        self.convert("Game(target=0)", fails="g.state(target=0)")
        self.convert("Game(sprite_height=12)", fails="sprite_height=8 or 16")
        info = self.convert("""g=Game(target="compatible")
g.state(target=0)
g.check("opening","-:8",target=0)
g.build()""")
        self.assertEqual(info["profile"]["target"], "compatible")
        self.assertIn("target", info["game"]["fields"])

    def test_detects_native_name_collisions_before_compilation(self):
        for expr, name in [
            ("Game(held=0)", "held"),
            ("Game(delay=0)", "delay"),
            ("Game(mode=1)", "mode"),
            ("Game(hr_frame=1)", "hr_frame"),
            ("Game(**{'while':1})", "while"),
            ("Game(won=1); g.player()", "won"),
            ("Game(choice=1); g.hud('Pick')", "choice"),
        ]:
            with self.subTest(name=name):
                self.convert(f"g={expr}; g.build()", fails=f"{name} is reserved")
        self.convert("Game(won=1,choice=0).build()")  # inactive systems reserve no fields

    def test_a_build_does_not_feed_generated_state_back_into_the_next_conversion(self):
        for plugin in ("battle", "rewind", "push_history"):
            with self.subTest(plugin=plugin):
                example = json.loads((self.game / "assets/plugins" / plugin / "plugin.json").read_text())["example"]
                self.convert(f"""from pathlib import Path
g=Game()
{example}
report=g.inspect()
assert g.build()==report["profile"]
index=Path("src/baked/index.json")
before=index.read_bytes()
assert g.inspect()==report
assert g.build()==report["profile"]
assert index.read_bytes()==before
g.state(extra=7)
g.build()
assert "extra" in g.inspect()["game"]["fields"]
""")

    def test_dry_conversion_breaks_down_costs_without_publishing_or_mutating_the_game(self):
        info = self.convert("""from pathlib import Path
g=Game()
g.room("city",["E"*11 + "."*39 + "E"*7])
g.actor("bat",at="E")
before=Path("src/baked/index.json").read_bytes()
report=g.inspect()
assert g.actors.records==[] and not g.art.poses
assert report==g.inspect()
assert Path("src/baked/index.json").read_bytes()==before
assert report["profile"]==g.build()""")
        profile = info["profile"]
        self.assertEqual(profile["rooms"]["city"]["linePeak"], 11)
        self.assertEqual(profile["rooms"]["city"]["pieces"], 18)
        self.assertIn("11 bat", profile["warnings"][0])
        self.assertEqual(sum(cost.get("wram", 0) for cost in profile["systems"].values()), profile["estimates"]["wram"])

    def test_debug_view_preflight_checks_room_actor_and_point_selectors(self):
        for code, reason in [
            ('g.debug("route",actors=[0])', "placement"),
            ('g.room("a"); g.room("b"); g.debug("route")', "expected room"),
            ('g.debug("route",read="score")', "list of selectors"),
            ('g.debug("route",tiles=[(160,12)])', "screen x"),
            ('g.player(at=(8,8)); g.debug("route",actors=["player",0])', "only once"),
            ('g.player(at=(8,8)); g.debug("route",actors=[99])', "actor slot"),
            ('g.idle("score"); g.debug("idle")', "fixed route"),
        ]:
            with self.subTest(code=code):
                self.convert(f'g = Game(score=0)\ng.check("route","-:10",score=0)\n{code}\ng.build()', fails=reason)

    def test_conflicting_core_declarations_stop_at_the_source(self):
        self.convert(
            'g=Game()\ng.headers.append("void hr_step_allowed(uint8_t hours) BANKED;")\ng.build()',
            fails="hr_step_allowed is already defined by the runtime core",
        )

    def test_public_header_namespaces_and_missing_exports(self):
        for key in ("one", "two"):
            self.plugin(key, exports="api.h")
            folder = self.game / "assets/plugins" / key / "src"
            folder.mkdir()
            (folder / "api.h").write_text("void HR(spark)(void) BANKED;\n")
        script = 'g=Game().use("one").use("two")\ng.build()'
        self.convert(script)
        for key in ("one", "two"):
            (self.game / "assets/plugins" / key / "src/api.h").write_text("void spark(void) BANKED;\n")
        self.convert(script, fails="both export spark")
        self.plugin("three", exports="../api.h")
        self.convert('Game().use("three").build()', fails="exports must name")

    def test_component_function_collisions_are_reported_before_writing_sources(self):
        self.convert(
            """from hermretro.compiler.plugin_sources import public_api
public_api([], {}, ["uint8_t hr_launch(uint8_t group) BANKED;", "void hr_launch(void) BANKED;"])""",
            fails="Two runtime components declare hr_launch",
        )

    def test_exported_functions_use_package_names_alongside_the_runtime(self):
        self.plugin("other", exports="api.h")
        folder = self.game / "assets/plugins/other/src"
        folder.mkdir()
        api = folder / "api.h"
        script = """g=Game().use("other")
g.player(at=(8,8))
g.shots.define("ball",speed=4)
g.controls(a=g.shots.fire("ball",aim="right"))
g.build()"""
        before = self.index.read_bytes()
        api.write_text("void hr_launch(void) BANKED;\n")
        self.convert(script, fails="other exports runtime function hr_launch. Use HR(launch)")
        self.assertEqual(before, self.index.read_bytes())
        api.write_text("void HR(launch)(void) BANKED;\n")
        self.convert(script)

    def test_exported_macros_cannot_change_generated_controller_constants(self):
        self.plugin("other", exports="api.h")
        folder = self.game / "assets/plugins/other/src"
        folder.mkdir()
        (folder / "api.h").write_text("#define HR_POINT_KEY_CANCEL 4\n")
        self.convert(
            'g=Game().use("other"); g.pointer(); g.hotspot("a","",at=(0,0)); g.build()',
            fails="other redefines generated macro HR_POINT_KEY_CANCEL",
        )
