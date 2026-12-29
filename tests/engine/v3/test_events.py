"""The same checked event graph must work after exporting a game away from the studio."""

from .fixture import PortableGame


class Events(PortableGame):
    def test_forward_references_and_typed_arguments_survive_review_and_revision(self):
        result = self.convert("""
g=Game(gold=0,tip=3,paid=0)
g.controls(a=g.call("tipJar",purse="gold",amount="tip"))
g.event("tipJar",("call","award",{"dest":"$purse","gain":"$amount"}),params={"purse":"field","amount":"i16"})
g.event("award",("add","$dest","$gain"),("if",("$dest",">=",3),[("set","paid",1)]),params={"dest":"field","gain":"i16"})
assert "event:award" in g.review("field:paid")["usedBy"]
g=g.revise({"field:tip":{"initial":5}})
g.build()""")
        rows = result["resources"]["items"]
        self.assertEqual(rows["event:award"]["uses"], ["field:paid"])
        self.assertEqual(rows["event:tipJar"]["uses"], ["event:award"])
        self.assertEqual(rows["phase:events"]["uses"], ["event:tipJar", "field:gold", "field:tip"])
        self.assertEqual(rows["field:tip"]["initial"], 5)
        self.assertEqual(len(list(self.index.parent.glob("game_event_*.c"))), 2)
        self.convert("Game().build()")
        self.assertFalse(list(self.index.parent.glob("game_event_*.c")))

    def test_invalid_references_types_cycles_and_unbounded_arguments_fail_before_publish(self):
        self.convert('Game().build()')
        before = self.index.read_bytes()
        source = """
g=Game(gold=0)
g.event("award",("add","$target","$n"),params={"target":"field","n":"i16"})
"""
        for edit, error in [
            ('g.call("award",target="gold")', "award expects"),
            ('g.call("award",target="gold",n=32768)', "integer"),
            ('g.call("award",target="missing",n=1)', "unknown field"),
            ('g.call("award",target="gold",n="gold;other()")', "unknown field"),
            ('g.call("award",target=2,n=0)', "unknown field"),
            ('g.call("award",target="gold",n=True)', "integer"),
            ('g.call("missing")', "unknown event"),
            ('g.event("foo",("toggle","gold"),params={"ptr":"native"})', "choose from"),
            ('g.event("fee",("add","$cost",1),params={"cost":"i16"})', "expected field"),
            ('g.event("fail",("start","patrol"))', "unknown task"),
            ('g.event("box",("say","missing"))', "unknown dialogue"),
            ('g.event("go",("go","gone",0,0))', "unknown room"),
            ('g.event("odd",("wait",5))', "tasks for waits"),
            ('g.event("fee",("call","tax"))\ng.event("tax",("call","fee"))', "fee -> tax -> fee"),
            ('g.event("old",("if",("gold",">",0),[("call","old")]))', "Event cycle"),
            ('g.event("huge",*[("add","gold",1)]*129)', "128 actions"),
            (
                'g.event("end",("toggle","gold"))\nfor n in range(8): g.event(f"r{n}",("call",f"r{n-1}" if n else "end"))',
                "8 deep",
            ),
        ]:
            with self.subTest(edit=edit):
                self.convert(source + edit + "\ng.build()", fails=error)
                self.assertEqual(self.index.read_bytes(), before)

    def test_event_signatures_must_match_native_functions_even_in_portable_games(self):
        self.plugin("local.shop", events={"trade": ["cash:field", "price:u8"]})
        source = self.game / "assets/plugins/local.shop/src"
        source.mkdir()
        path = source / "plugin.c"
        path.write_text("/* void HR(trade)(int16_t *cash,uint8_t price) BANKED {} */")
        script = 'g=Game(coins=5)\ng.controls(a=g.call("local.shop:trade",price=2,cash="coins"))\ng.build()'
        self.convert(script, fails="implement void HR(trade)")
        path.write_text(
            "void HR(trade)(int16_t *cash,uint8_t price) BANKED {\n    #error Implement local.shop:trade\n}"
        )
        self.convert(script, fails="replace the #error")
        path.write_text("void HR(trade)(int16_t *cash,uint8_t price) BANKED { *cash-=price; }")
        result = self.convert(script)
        self.assertEqual(result["resources"]["items"]["phase:events"]["uses"], ["field:coins", "plugin:local.shop"])
        self.convert(script.replace("price=2", "price=256"), fails="local.shop:trade.price")
        self.plugin("local.shop", events={"trade": ["cash:field", "cash:i16"]})
        self.convert(script, fails="distinct name:type")
        self.plugin("local.shop", events={"trade": ["switch:i16"]})
        self.convert(script, fails="rename reserved C argument switch")
        self.plugin("local.shop", events={"trade": []}, state={"trade": "u8"})
        self.convert(script, fails="distinct event name")
