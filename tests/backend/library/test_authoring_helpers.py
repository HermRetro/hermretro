"""HermRetro project inventory, contextual discovery and independent editable generators."""

import os


from tests.support import make_c_game, make_library_game


from tests.backend.library.plugin_fixture import ComponentCase


class Helpers(ComponentCase):
    def setUp(self):
        super().setUp()
        self.root = self.one

    def test_inventory_is_scoped_bounded_and_refuses_stale_pages(self):
        src = self.root / "src"
        for i in range(34):
            (src / f"story{i}.c").write_text('#include "doors.h"\nint go_gate;')
        self.call("add", names=["kit:lettering"])
        first = self.call("list", inventory={"query": "GATE", "references": True})
        self.assertEqual(first["total"], 34)
        self.assertEqual(
            first["resources"][0], {"path": "src/story0.c", "bytes": 31, "line": 2, "includes": ["doors.h"]}
        )
        more = dict(query="GATE", references=True, offset=first["next"], revision=first["revision"])
        second = self.call("list", inventory=more)
        self.assertEqual(second["next"], 32)
        (src / "story0.c").write_text("int opened;")
        self.call("list", inventory=more, ok=False)
        result = self.call("list", inventory={"folder": "art"})
        self.assertTrue(any(row.get("component") == "kit:lettering" for row in result["resources"]))
        self.call("list", inventory={"folder": "../"}, ok=False)

    def test_inventory_omits_links_private_directories_and_nested_games(self):
        src = self.root / "src"
        private = self.home.base / "secret.c"
        private.write_text("private_marker")
        (src / "soft.c").symlink_to(private)
        os.link(private, src / "hard.c")
        (src / "outside").symlink_to(self.home.base)
        (src / ".private.c").write_text("private_marker")
        nested = make_c_game(src, "nested")
        (nested / "src/main.c").write_text("private_marker")
        self.assertEqual(self.call("list", inventory={"query": "private_marker"})["total"], 0)
        make_library_game(self.home, "Scratch", c=True, chat="scratch")
        make_library_game(self.home, "Studio", chat="studio")
        for chat in ("scratch", "studio"):
            self.call("list", chat=chat, inventory={}, ok=False)
            self.call("add", chat=chat, names=["kit:tilemaps"], ok=False)
