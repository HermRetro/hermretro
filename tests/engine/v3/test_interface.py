"""Reject ambiguous controls and invalid screen layouts before invoking the C compiler."""

from .fixture import PortableGame


class Screens(PortableGame):
    def test_screen_errors_preserve_the_last_generated_game(self):
        before = self.index.read_bytes()
        for body, reason in [
            ('g.pause(); g.ui.pause({"OK":""})', "both use START"),
            ('g.pause(step="a"); g.menu("a",{"one":""},button="A")', "both use A"),
            ('g.menu("setup",{"Yes":""},marks={"No":"1"})', "existing option"),
            ('g.menu("setup",{"Yes":""},marker="ok")', "one character"),
            ('g.ui.settings("setup",{"Yes":"lives"})', "from 0 to 1"),
            ('g.travel.map("map",["P--P"],{"P":"port"})', "exactly once"),
            ('g.travel.map("map",["P"+20*"-"],{"P":"port"})', "20 characters"),
            ('g.room("port"); g.travel.map("map",["P"]+[" "]*17,{"P":"port"},title="Port")', "heading rows"),
            ('g.save.menu()', "g.save.enable"),
            ('g.save.enable(slots=2).menu(labels=["A","A"])', "distinct label"),
            ('g.save.enable(slots=2).menu(); g.save.enable(slots=1)', "final slot count"),
            ('g.save.enable().menu(action="store",confirm=("OK","OK"))', "two distinct"),
            ('g.inventory.add("tea"); g.inventory.menu(action="equip",items=["tea"])', "equipment slot"),
        ]:
            with self.subTest(body=body):
                self.convert(f"g=Game(lives=2); {body}; g.build()", fails=reason)
                self.assertEqual(self.index.read_bytes(), before)

    def test_a_read_only_slot_menu_allocates_no_confirmation_state(self):
        info = self.convert('g=Game(coins=3); g.save.enable(slots=8).menu(); g.build()')
        self.assertNotIn("game_slot.c", info["outputs"])
        self.assertEqual(info["profile"]["systems"]["interface"]["wram"], 340)
