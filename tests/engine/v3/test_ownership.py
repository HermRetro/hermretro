"""Ownership is explicit for each native unit. Unrelated edits remain protected."""

from .fixture import PortableGame


class NativeOwnership(PortableGame):
    def test_preserve_hand_edits_across_check_changes_and_reject_generator_conflicts(self):
        game = """g = Game(count=2)
g.check("check","-:6",count=2)
g.build(own=["art.c"])"""
        index = self.convert(game)
        unit = self.index.parent / "art.c"
        baseline = unit.read_bytes()
        self.assertEqual(index["nativeUnits"], {"art.c": index["outputs"]["art.c"]})
        self.assertFalse(index["game"]["detached"])
        edited = baseline.replace(b"count = 2", b"count = 3")
        self.assertNotEqual(edited, baseline)
        unit.write_bytes(edited)
        updated = self.convert(game.replace('"-:6",count=2', '"-:6",count=3'))
        self.assertEqual(unit.read_bytes(), edited)
        self.assertEqual(index["nativeUnits"], updated["nativeUnits"])
        self.assertNotEqual(index["outputs"]["art.c"], updated["outputs"]["art.c"])
        previous = self.index.read_bytes()
        self.convert(game.replace("Game(count=2)", "Game(count=9)"), fails="Native edits")
        self.convert(game.replace('own=["art.c"]', ''), fails="Native edits")
        self.assertEqual(unit.read_bytes(), edited)
        self.assertEqual(self.index.read_bytes(), previous)
        unit.write_bytes(baseline)
        self.assertNotIn("nativeUnits", self.convert(game.replace('own=["art.c"]', '')))

    def test_full_ownership_never_silently_discards_an_edited_retired_unit(self):
        index = self.convert('Game().use("drift").build(own=True)')
        self.assertTrue(index["game"]["detached"])
        self.assertEqual(index["outputs"], index["nativeUnits"])
        name = "plugin_hrp_drift_impl.c"
        file = self.index.parent / name
        file.write_text("A hand-written replacement")
        self.convert('Game().build(own=True)', fails="Native edits")
        self.assertEqual(file.read_text(), "A hand-written replacement")

    def test_invalid_selection_or_an_accidental_edit_cannot_authorize_itself(self):
        for own in ["'art.c'", "[None]", "['../main.c']", "['index.json']"]:
            self.convert(f"Game().build(own={own})", fails="generated")
        unit = self.index.parent / "art.c"
        unit.write_text("custom work")
        self.convert('Game().build(own=True)', fails="Preserve edits")
        self.assertEqual(unit.read_text(), "custom work")
