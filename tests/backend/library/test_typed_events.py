"""Typed plugin events are discoverable and checked without executing extension code."""

import json

from tests.backend.library.plugin_fixture import ComponentCase


class TypedEvents(ComponentCase):
    def test_agents_can_find_typed_calls_by_intent_and_inspect_a_single_signature(self):
        for query in ("custom events", "reusable script", "event parameters", "plugin action", "call by reference"):
            with self.subTest(query=query):
                self.assertEqual(next(iter(self.call("search", query=query)["matches"])), "api:events")
        self.assertIn('g.call("award"', self.call("inspect", name="api:events")["guide"]["example"])
        self.assertEqual(self.call("inspect", name="api:g.call")["guide"]["calls"], ["g.call(name, /, **args)"])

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
