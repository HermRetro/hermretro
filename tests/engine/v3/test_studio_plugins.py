"""A data-only import needs explicit replacements for executable extensions."""

from .studio_fixture import IMPORT, SCENE, StudioFixture

BIND = """path="assets/source.zip"
command="EVENT_STORM"
binding=("local.weather:storm",{"power":"strength","raised":"bool:alarm"})
ports={"west/weather":{command:binding}}
"""


class StudioPluginPorts(StudioFixture):
    def setUp(self):
        super().setUp()
        self.files = {
            "Voyage/plugins/west/weather/events/rain.js": "throw new Error('source executed')",
            "Voyage/plugins/west/weather/compile.js": "throw new Error('hook executed')",
            "Voyage/plugins/west/weather/engine/src/storm.c": "#error compiled source",
            "Voyage/plugins/west/weather/engine/include/splash.h": "#error included source",
        }
        self.change(SCENE, script=[dict(command="EVENT_STORM", args=dict(strength=12, alarm=True))])
        self.pack(extra=self.files)
        self.plugin("local.weather", events={"storm": ["power:u8", "raised:bool"]})
        source = self.game / "assets/plugins/local.weather/src"
        source.mkdir()
        (source / "plugin.c").write_text("void HR(storm)(uint8_t power,uint8_t raised) BANKED {}")

    def test_report_one_blocker_per_folder_and_the_unmapped_argument_names(self):
        before = self.zip.read_bytes()
        self.convert(
            IMPORT
            + BIND
            + """
p=StudioProject(path)
r=p.report(limit=2)
assert not r["ready"] and len(r["unsupported"])==2,r
assert r["plugins"]["unmapped"]=={command:["alarm","strength"]},r
assert r["plugins"]["native"]=={"west/weather":3},r
assert len(p.report()["extensions"])==4
r["plugins"]["unmapped"][command].clear()
assert p.report()["plugins"]["unmapped"][command]==["alarm","strength"]
assert not StudioProject(path,extensions={command:binding}).report()["ready"]
fixed=StudioProject(path,ports=ports)
r=fixed.report(limit=1)
assert r["ready"] and r["plugins"]["bound"]=={command:"local.weather:storm"},r
assert any(command in message for message in fixed.report()["changes"])
fixed.game().build()"""
        )
        self.assertEqual(before, self.zip.read_bytes())

    def test_require_exact_folders_complete_unique_arguments_and_an_active_typed_call(self):
        self.convert(
            IMPORT
            + BIND
            + """
for options,problem in [
    (dict(ports=True),"Map executable"),
    (dict(ports={"weather":{command:binding}}),"under plugins/weather"),
    (dict(ports={"west/weather":{}}),"at least one"),
    (dict(ports=ports,extensions={command:binding}),"once"),
    (dict(ports={"west/weather":{"EVENT_UNUSED":binding}}),"No active"),
    (dict(ports={"west/weather":{"EVENT_TEXT":binding}}),"No active"),
    (dict(ports={"west/weather":{command:("local.weather:storm",{"power":"strength"})}}),"alarm"),
    (dict(ports={"west/weather":{command:("local.weather:storm",{"x":"strength","y":"bool:alarm"})}}),"expects"),
    (dict(ports={"west/weather":{command:("local.weather:storm",{"power":"bool:strength","raised":"bool:alarm"})}}),"true or false"),
    (dict(ports={"west/weather":{command:("local.weather:typo",binding[1])}}),"unknown event"),
]:
    r=StudioProject(path,**options).report()
    assert not r["ready"] and problem in str(r["unsupported"]),(options,r)
Game().build()"""
        )

    def test_long_argument_names_cannot_expand_a_short_report(self):
        self.change(SCENE, script=[dict(command="EVENT_STORM", args={"x" * 30000: 1})])
        self.convert(
            IMPORT
            + """r=StudioProject("source").report(limit=1)
assert len(str(r))<500 and "event argument" in str(r),str(r)[:500]
Game().build()"""
        )

    def test_one_port_cannot_cover_a_sibling_package_or_engine_only_changes(self):
        self.pack(extra={**self.files, "Voyage/plugins/east/weather/engine/src/core/custom.c": "#error linked"})
        self.convert(
            IMPORT
            + BIND
            + """
r=StudioProject(path,ports=ports).report()
assert not r["ready"] and len(r["unsupported"])==1,r
assert r["unsupported"][0]["at"].startswith("plugins/east/weather/"),r
ports["east/weather"]={"EVENT_UNUSED":binding}
assert "event definitions" in str(StudioProject(path,ports=ports).report()["unsupported"])
Game().build()"""
        )
