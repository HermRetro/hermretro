"""Temporary room storage uses the busiest room's budget only."""

from .fixture import PortableGame


class RoomBuffers(PortableGame):
    def test_storage_costs_and_rewind_follow_the_peak_room(self):
        blank = self.convert('g=Game();g.room("mill");g.room("bridge");g.build()')
        self.assertNotIn("game_buffers.c", blank["outputs"])
        game = """g=Game()
mill=g.room("mill")
bridge=g.room("bridge")
mill.buffer("bars",51,"i16")
mill.buffer("dots",33)
bridge.buffer("queue",57,"u16")
g.rewind(steps=3)
g.build()"""
        profile = self.convert(game)["profile"]
        self.assertEqual(profile["systems"]["room buffers"], {"wram": 135})
        self.assertEqual(profile["rooms"]["mill"]["bufferBytes"], 135)
        self.assertEqual(profile["rooms"]["bridge"]["bufferBytes"], 114)
        self.assertEqual(profile["rewind"]["blocks"]["hr_room_buffers"], 135)
        self.assertEqual(
            profile["estimates"]["wram"] - profile["systems"]["rewind"]["wram"],
            blank["profile"]["estimates"]["wram"] + 135,
        )

    def test_reject_invalid_names_sizes_types_and_overcommit(self):
        for code, problem in (
            ('r.buffer("fruit", 0)', "fruit count"),
            ('r.buffer("fruit", 3585, "i16")', "fruit count"),
            ('r.buffer("fruit", False)', "fruit count"),
            ('r.buffer("fruit", 8, "u32")', "buffer type"),
            ('r.buffer("!", 8)', "short C name"),
            ('r.buffer("fruit", 4);g.room("other").buffer("fruit", 8)', "already belongs to"),
            ('r.buffer("fruit", 8);g.state(BUF_fruit=2)', "reserved"),
            ('r.buffer("fruit", 3500, "u16");r.buffer("cart", 170)', "room buffers.wram"),
        ):
            with self.subTest(code=code):
                self.convert(f'g=Game();r=g.room("grove");{code};g.build()', fails=problem)
