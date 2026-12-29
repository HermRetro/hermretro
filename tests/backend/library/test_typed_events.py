"""Typed plugin events are discoverable and checked without executing extension code."""

import ast
import json

from tests.backend.library.plugin_fixture import ComponentCase


class EventStarters(ComponentCase):
    def test_preview_create_complete_and_share_a_plugin_with_two_handlers(self):
        events = {"charge": ["balance:field", "price:u8"], "open": []}
        args = dict(names=["new:local.shop"], events=events)
        plan = self.call("validate", **args)
        self.assertEqual(plan["example"], "g.call('local.shop:charge', balance='balance', price=1)")
        self.assertEqual(plan["edit"], "assets/plugins/local.shop/src/plugin.c")
        source = self.one / plan["edit"]
        self.assertFalse(source.parent.parent.exists())
        added = self.call("add", **args)
        self.assertEqual(added["changed"], plan["files"])
        self.assertEqual(added["example"], plan["example"])
        plugin = self.call("inspect", name="local.shop")
        self.assertEqual(plugin["events"], events)
        self.assertNotIn("hooks", plugin)
        body = source.read_text()
        self.assertIn("void HR(charge)(int16_t * balance, uint8_t price) BANKED", body)
        self.assertIn("void HR(open)(void) BANKED", body)
        self.assertIn("local.shop:charge", self.call("save", name="local.shop", ok=False)["error"])
        body = body.replace("#error Implement local.shop:charge", "if (*balance >= price) *balance -= price;")
        source.write_text(body)
        self.assertIn("local.shop:open", self.call("save", name="local.shop", ok=False)["error"])
        self.call("add", ok=False, **args)
        self.assertEqual(source.read_text(), body)
        source.write_text(body.replace("#error Implement local.shop:open", "return;"))
        self.call("save", name="local.shop")
        self.call("add", "two", names=["local.shop@1.0.0"])
        self.assertEqual(source.read_bytes(), (self.two / plan["edit"]).read_bytes())

    def test_validate_and_add_reject_invalid_names_and_signatures_without_writes(self):
        events = {"go": []}
        args = {"names": ["new:local.shop"]}
        for action in ("validate", "add"):
            for bad in (
                None,
                {},
                [],
                {"../jump": []},
                {"one": ["a){}:u8"]},
                {"stop": ["switch:field"]},
                {"stop": ["a:custom"]},
                {"call": ["x:u8", "x:i16"]},
                {"x": [f"p{index}:u8" for index in range(9)]},
                {f"x{n}": [] for n in range(33)},
            ):
                with self.subTest(action=action, events=bad):
                    self.call(action, ok=False, events=bad, **args)
            for names in (["new:local.shop", "new:local.other"], ["actors"], ["new:local.shop@1.0.0"]):
                self.call(action, ok=False, names=names, events=events)
            self.call(action, ok=False, events=events)
        (self.one / "gbdk.json").write_text('{"hermretro":3,"converterVersion":2}')
        self.call("add", names=["pixel_art"], events=events, ok=False)
        self.assertFalse((self.one / "assets/plugins").exists())

    def test_python_keywords_and_resources_give_a_parseable_call(self):
        result = self.call("add", names=["new:local.stage"], events={"go": ["from:room", "paid:bool"]})
        self.assertIn("**{'from': 'from', 'paid': True}", result["example"])
        ast.parse(result["example"], mode="eval")


class TypedEvents(ComponentCase):
    def test_agents_can_find_typed_calls_by_intent_and_inspect_a_single_signature(self):
        for query in ("custom events", "reusable script", "event parameters", "plugin action", "call by reference"):
            with self.subTest(query=query):
                self.assertEqual(next(iter(self.call("search", query=query)["matches"])), "api:events")
        self.assertIn('g.call("award"', self.call("inspect", name="api:events")["guide"]["example"])
        self.assertEqual(self.call("inspect", name="api:g.call")["guide"]["calls"], ["g.call(name,/,**args)"])

    def setUp(self):
        super().setUp()
        self.call("add", names=["new:local.gate"])
        self.path = self.one / "assets/plugins/local.gate/plugin.json"
        self.source = self.path.parent / "src/plugin.c"
        self.base = json.loads(self.path.read_text())
        self.events = {"barter": ["price:u8", "balance:field"]}
        self.update(self.events)
        self.impl = "void HR(barter)(uint8_t price, int16_t *balance) BANKED { *balance-=price; }"
        self.original = self.source.read_text()
        self.source.write_text(self.original + self.impl)

    def update(self, events):
        self.path.write_text(json.dumps({**self.base, "events": events}))

    def test_search_and_inspection_include_just_the_typed_signature(self):
        self.call("save", name="local.gate")
        self.assertIn("local.gate", self.call("search", "two", query="barter")["matches"])
        self.assertEqual(self.call("inspect", "two", name="local.gate")["events"], self.events)
        self.call("add", "two", names=["local.gate@1.0.0"])
        self.assertEqual((self.two / self.source.relative_to(self.one)).read_bytes(), self.source.read_bytes())

    def test_malformed_metadata_and_mismatched_prototypes_fail_before_install(self):
        for wrong in (
            [],
            {"count": []},
            {"update": []},
            {"x": ["value"]},
            {"x": ["money:void"]},
            {"x": [42]},
            {"x": ["a:u8", "a:i16"]},
            {"x": [f"a{i}:u8" for i in range(9)]},
        ):
            with self.subTest(events=wrong):
                self.update(wrong)
                self.call("save", name="local.gate", ok=False)
        self.update(self.events)
        for wrong in (
            self.impl.replace("price", "fee"),
            self.impl.replace("uint8_t", "int16_t"),
            self.impl.replace("*balance", "balance"),
            self.impl.replace("BANKED", "NONBANKED"),
            "// " + self.impl,
            "/*" + self.impl + "*/",
            self.impl + self.impl,
        ):
            with self.subTest(code=wrong):
                self.source.write_text(self.original + wrong)
                self.assertIn("implement void HR(barter)", self.call("save", name="local.gate", ok=False)["error"])
        self.assertFalse((self.two / "assets/plugins/local.gate").exists())

    def test_a_native_event_cannot_alias_a_second_plugins_state(self):
        self.update({"item_use": []})
        self.source.write_text(self.original + "void HR(item_use)(void) BANKED {}")
        self.call("add", names=["new:local.gate_item"])
        path = self.one / "assets/plugins/local.gate_item/plugin.json"
        meta = json.loads(path.read_text())
        meta["state"]["use"] = "u8"
        path.write_text(json.dumps(meta))
        result = self.call("validate", names=["local.gate", "local.gate_item"], ok=False)
        self.assertIn("hrp_local__gate_item_use", result["error"])
