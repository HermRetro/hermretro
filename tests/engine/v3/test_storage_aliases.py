"""A portable plugin's saved identities are checked before replacing any generated output."""

import json

from .fixture import PortableGame


class StorageAliases(PortableGame):
    def test_only_unambiguous_identities_from_this_plugin_and_earlier_versions_are_accepted(self):
        script = 'g=Game()\ng.use("local.store")\ng.save.enable()\ng.build(upgrade=["local.store"])'
        self.plugin("local.store", state={"coins": "u16"})
        self.convert(script)
        original = self.index.read_bytes()
        for alias, flags, expected in (
            ({"version": 1, "name": "coins"}, {}, "duplicate saved identity"),
            ({"version": 1, "name": "gems"}, {"save": False}, "save_as"),
            ({"version": 1, "name": "gems", "type": "u16"}, {}, "save_as"),
            ({"version": 3, "name": "coins"}, {}, "save_as.version"),
            ({"version": True, "name": "coins"}, {}, "save_as.version"),
            ({"version": 1, "name": "local.store:coins"}, {}, "short C name"),
            (["coins"], {}, "save_as"),
        ):
            with self.subTest(alias=alias):
                self.plugin("local.store", state={"coins": "u16", "money": {"type": "u16", "save_as": alias, **flags}})
                self.convert(script, fails=expected)
                self.assertEqual(self.index.read_bytes(), original)
        self.plugin(
            "local.store",
            save_version=2,
            state={
                "money": {"type": "u16", "save_as": {"version": 1, "name": "coins"}},
                "coins": "u8",
            },
        )
        self.convert(script)
        lock = json.loads((self.game / "assets/plugins.lock.json").read_text())
        self.assertEqual(lock["plugins"]["local.store"]["saveVersion"], 2)
