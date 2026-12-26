"""The optional rule and drawing modules travel with each HermRetro V2 game."""

import hashlib
import importlib.util
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
TEMPLATE = ROOT / "engine/examples/v2"
GUIDE = ROOT / "skills/engine-v2"
PILLOW = importlib.util.find_spec("PIL") is not None


@unittest.skipUnless(PILLOW, "The game converter needs Pillow")
class V2Studio(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        shutil.copytree(TEMPLATE, self.root, dirs_exist_ok=True)
        self.art = self.root / "assets/art"
        self.baked = self.root / "src/baked"
        self.enterContext(patch.object(sys, "path", [str(self.art), *sys.path]))
        self.enterContext(patch.dict(sys.modules))
        for module in self.art.glob("*.py"):
            sys.modules.pop(module.stem, None)
        import studio

        self.studio = studio

    def convert(self, source, *, success=True):
        (self.art / "make.py").write_text(source)
        result = subprocess.run(
            [sys.executable, "-B", "assets/art/make.py"], cwd=self.root, capture_output=True, text=True, timeout=30
        )
        if not success:
            self.assertNotEqual(result.returncode, 0)
            return result.stderr
        self.assertEqual(result.returncode, 0, result.stderr)
        index = json.loads((self.baked / "index.json").read_text())
        for name, digest in index["outputs"].items():
            self.assertEqual(hashlib.sha256((self.baked / name).read_bytes()).hexdigest(), digest)
        return index

    def test_press_motion_first_contact_spawn_room_end_and_restart(self):
        g = self.studio.Game(x=10, y=80, score=0, count=0, bonus=0)
        g.pool("guards", 2, "x y")
        g.room("balcony")
        g.room("balcony", x=50, lights=[(58, 80)])
        g.keep("score")
        g.walk(2)
        g.triggers("lights", [(18, 80), (26, 80)], radius=2, hit="score+=1;spawn(guards,it.x,it.y+18)")
        g.on(1, "it.x-=1;count+=1", each="guards")
        g.on("tapB", "lose()")
        g.on("not lights_left and A", "next()")
        g.on(1, "bonus+=1")
        self.studio.scene("balcony", self.studio.Paint(160, 144, "436626").image)
        self.assertEqual(g.play("-:60")["age"], 0)
        s = g.play("right:4 -:1")
        self.assertEqual((s["count"], s["score"], s["lights_left"]), (2, 1, 1))
        self.assertEqual(s["guards"][0], {"x": 16, "y": 98, "active": 1})
        next_room = "right:4 right+a:4"
        s = g.play(next_room)
        self.assertEqual((s["stage"], s["age"], s["lights_left"], s["bonus"]), (1, 0, 1, 0))
        self.assertEqual(s["guards"][0]["active"], 0)
        s = g.play(next_room + " b:2 start:1 -:5")
        self.assertEqual((s["lost"], s["won"], s["x"], s["score"], s["stage"], s["age"]), (0, 0, 50, 2, 1, 0))
        won = next_room + " right+a:4"
        s = g.play(won + " a:12")
        self.assertEqual((s["won"], s["score"], s["bonus"]), (1, 3, 3))
        self.assertEqual(g.play(won + " -:2 a:1"), g.play("-:1"))

    def test_autonomous_world_without_art_or_terminal_behavior(self):
        g = self.studio.Game(start=0, restart=0, loop=0).loop(start="immediate", restart="manual")
        g.on(1, "start+=1")
        g.on("age==5", "win()")
        g.on("won and tapStart", "restart=1")
        g.on("released(Start) and B", "loop+=1")
        g.on("released(A)", "restart()")
        s = g.play("-:9 start+b:3 b:6")
        self.assertEqual((s["start"], s["restart"], s["loop"], s["won"]), (18, 1, 1, 1))
        self.assertEqual(g.play("a:6 -:3"), g.play("-:2"))
        for invalid in ("released(dx)", "released(tapA)", "released(A,B)", "released()"):
            with self.assertRaisesRegex(ValueError, "button"):
                g.on(invalid, "loop=1")
        for kwargs in [dict(start="skip"), dict(restart=True)]:
            with self.assertRaises(ValueError):
                g.loop(**kwargs)
        with self.assertRaises(ValueError):
            g.write(own_loop=True, detached=True)

    def test_preview_does_not_add_a_room_or_shift_later_layouts(self):
        code = """from studio import Game, Paint, scene
g=Game(mark=1).loop(start="immediate")
g.on("tapA","next()")
assert g.play("a:1")["won"] == 1
scene("night", Paint(160, 144, "000000").image)
assert g.play("-:1")["mark"] == 1
g.room(None,mark=2)
g.room("night",mark=3)
g.room(None,mark=4)
assert g.play("-:1")["mark"] == 2
assert g.play("a:1")["mark"] == 3
assert g.play("a:1 -:2 a:1")["mark"] == 4
g.write()
"""
        index = self.convert(code)
        self.assertEqual(index["game"]["rooms"], [None, "night", None])

    def test_custom_clock_keeps_generated_parts_without_guessing_rom_timing(self):
        source = """from studio import Game
g=Game(pulse=0).loop(start="immediate")
g.on(1,"pulse+=1")
g.goal("observe",["-:5"],dict(pulse=3))
g.write(own_loop=True)
"""
        index = self.convert(source)
        self.assertEqual(index["game"]["rooms"], [])
        self.assertEqual(index["game"]["loop"], "custom")
        self.assertNotIn("inputs", index["checks"]["observe"])
        self.assertIn("hr_step(void) BANKED;", (self.baked / "art_hr.h").read_text())
        self.assertNotIn("void game(", (self.baked / "art_hr_rules.c").read_text())
        auto = self.convert(source.replace("own_loop=True", ""))
        self.assertEqual(auto["game"]["loop"], "immediate")
        self.assertIn("inputs", auto["checks"]["observe"])

    def test_signed_math_boolean_results_and_fixed_actor_slots(self):
        g = self.studio.Game(x=32767, y=-32768, t=0, value=0, side=0, edge=0, r=0, ratio=0)
        g.pool("rain", 1, "v")
        self.studio.scene("night", self.studio.Paint(160, 144, "000000").image)
        g.on("tapA", "t+=1;spawn(rain,-7);spawn(rain,20)")
        g.on(1, "x+=1;y-=1;value=abs(y) if dx<0 else sign(dy); side=Left and A; edge=near(x,1,y,1,5)")
        g.on("rain[0].active", "r=rain[0].v%3;ratio=rain[0].v//3")
        g.on("tapB", "it.active=0", each="rain")
        s = g.play("left+a:1")
        self.assertEqual((s["x"], s["y"], s["value"], s["side"], s["edge"]), (-32768, 32767, 32767, 1, 0))
        self.assertEqual((s["r"], s["ratio"], s["rain"][0]["v"]), (2, -3, -7))
        self.assertEqual(g.play("a:4 b:1")["rain"][0]["active"], 0)
        self.assertEqual(g.play("a:8 -:1 a:2")["t"], 2)

    def test_unknown_names_overflow_and_unbounded_inputs_fail_before_publishing(self):
        g = self.studio.Game(x=10)
        g.pool("rain", 2, "strength")
        for action in (
            "stage=1",
            "x=rain[-1].strength",
            "x=rain[2].strength",
            "x=rain[1].secret",
            "x=it.strength",
            "x=32768",
            "x=-32769",
            "x=x//x",
            "x=x%0",
            "x=f()",
            "x=3<4<5",
            "x=A.upper()",
            "win();x=1",
            "spawn(rain)",
            "x=__import__('pathlib')",
            "x=other.x",
            "x=next()",
        ):
            with self.subTest(action=action), self.assertRaises(ValueError):
                g.on(1, action)
        for key in (
            "age",
            "x",
            "tapA",
            "hr_i",
            "not a name",
            "float",
            "rain",
            "scene_map",
            "rows",
            "save_load",
            "save_store",
            "SAVE_CAPACITY",
        ):
            with self.assertRaises(ValueError):
                g.state(**{key: 2})
        for macro in ("SAVE_CAPACITY", "HIT_DOWN", "WIN", "HR_ROOMS", "CORE_H"):
            with self.subTest(macro=macro), self.assertRaises(ValueError):
                g.pool("slots", 2, macro)
        g.pool("slots", 2, "x rows")
        self.studio.scene("night", self.studio.Paint(160, 144, "000000").image)
        for seq in (
            "",
            "A:2",
            "up+up:1",
            "left+a+right:2",
            "down+up:1",
            "a:3600 -:1",
            "a:0",
            "a:1 " * 65,
            "down:99999",
            "z:1",
        ):
            with self.assertRaises(ValueError):
                g.play(seq)
        with self.assertRaises(ValueError):
            g.route("empty")
        with self.assertRaises(ValueError):
            g.check("bad", "a:2", unknown=1)
        for n in range(4):
            g.check("case" + str(n), "a:1", x=10)
        with self.assertRaises(ValueError):
            g.check("extra", "a:1", x=10)

    def test_pose_recoloring_preserves_unmatched_rgb_and_alpha_across_swaps(self):
        from PIL import Image

        image = Image.new("RGBA", (4, 1))
        image.putdata([(249, 2, 7, 128), (251, 1, 4, 255), (249, 2, 7, 128), (7, 9, 11, 63)])
        poses = self.studio.poses(image, [{"recolor": {"ff0000": c}} for c in ("00ff00", "0000ff")])
        for pose, color in zip(poses, [(0, 248, 0), (0, 0, 248)], strict=True):
            self.assertEqual(
                [pose.getpixel((i, 0)) for i in range(4)], [(*color, 128), (*color, 255), (*color, 128), (7, 9, 11, 63)]
            )
        self.assertEqual(image.getpixel((0, 0)), (249, 2, 7, 128))

    def test_host_preview_is_a_suggestion_and_never_guesses_at_native_rules(self):
        from preview_rules import prepare

        g = self.studio.Game(x=12, y=60)
        self.studio.scene("night", self.studio.Paint(160, 144, "000000").image)
        g.walk(2)
        g.goal("door", ["right:4", "left:8"], {"x": 22}, depth=2)
        g.goal("miss", ["right:3"], {"x": 5}, depth=1)
        g.check("exact", "left:1", x=12)
        g.play("-:1")
        guesses = prepare(g, False)
        self.assertEqual(g.play(guesses["door"]["inputs"])["x"], 22)
        self.assertNotIn("inputs", guesses["miss"])
        self.assertEqual(guesses["exact"]["steps"], [{"inputs": "left:1", "expect": {"x": 12}}])
        self.assertNotIn("inputs", prepare(g, True)["door"])
        g.native("x = 4;")
        self.assertNotIn("inputs", prepare(g, False)["door"])
        with self.assertRaisesRegex(ValueError, "native"):
            g.play("left:1")

    def test_search_after_a_controller_prefix_respects_the_shared_frame_limit(self):
        from preview_rules import prepare

        g = self.studio.Game(x=8, y=40, gate=0)
        self.studio.scene("garden", self.studio.Paint(160, 144, "081040").image)
        g.on("tapStart", "gate=1")
        g.on("gate", "x+=dx")
        g.goal("garden", ["right:4"], {"x": 11}, setup="start:2 -:2")
        g.play("-:1")
        search = prepare(g, False)["garden"]
        self.assertEqual(search["inputs"], "right:3")
        self.assertEqual(g.play(search["setup"] + " " + search["inputs"])["x"], 11)
        self.assertEqual(g.play(search["inputs"])["x"], 8)
        g.goal("wrong", ["left:2"], {"x": 3}, setup="up+down:1")
        with self.assertRaisesRegex(ValueError, "opposite"):
            prepare(g, True)
        g.checks.pop("wrong")
        g.route("budget", *(("-:3600", {"x": 8}),) * 3)
        with self.assertRaisesRegex(ValueError, "14400"):
            prepare(g, True)

    def test_preview_preserves_promising_runs_and_stops_on_transient_values(self):
        from preview_rules import prepare

        g = self.studio.Game(x=4, y=4, light=0)
        self.studio.scene("night", self.studio.Paint(160, 144, "000000").image)
        g.walk()
        g.on("tapB", "light=1")
        g.on("x>=66", "win()")
        g.goal("switchOn", ["b:6"], {"light": 1})
        g.goal("passing", ["right:8"], {"x": 7})
        g.goal("across", ["-:1", "left:1", "up:2", "right:8"], {"won": 1})
        g.play("-:1")
        tests = prepare(g, False)
        self.assertEqual(tests["switchOn"]["inputs"], "b:2")
        self.assertEqual(tests["passing"]["inputs"], "right:3")
        self.assertEqual(g.play(tests["across"]["inputs"])["won"], 1)
        self.assertEqual(len(tests["across"]["inputs"].split()), 1)

    def test_an_implicit_room_or_combined_pose_cannot_shadow_a_runtime_macro(self):
        for symbol, artwork in (
            ("WIN", 'scene("WIN", Paint(160, 144, "000000").image)'),
            ("HIT_DOWN", 'sprite_flat("HIT", DOWN=Paint(8, 8, "112233").image)'),
        ):
            with self.subTest(symbol=symbol):
                source = f"from studio import Game, Paint, scene, sprite_flat\n{artwork}\nGame().write()\n"
                self.assertIn(f"distinct C names: {symbol}", self.convert(source, success=False))

    def test_actor_axes_do_not_capture_input_and_scene_clashes_fail_before_compile(self):
        g = self.studio.Game(x=0)
        g.pool("motes", 1, "x dx dy", [(5, -1, 1)])
        self.studio.scene("motes", self.studio.Paint(160, 144, "000000").image)
        g.on(1, "it.x+=it.dx; x+=dx", each="motes")
        state = g.play("right:3")
        self.assertEqual((state["x"], state["motes"][0]["x"]), (3, 2))
        with self.assertRaisesRegex(ValueError, "distinct C names: motes"):
            g.write()
        for key in ("yield", "inline", "music_stop", "kinds", "dx", "it", "i"):
            with self.assertRaises(ValueError):
                g.state(**{key: 1})

    def test_guide_examples_convert_and_can_be_taken_over(self):
        def first(path):
            return re.search(r"[\x60]{3}python\n(.*?)[\x60]{3}", (GUIDE / path).read_text(), re.S)[1]

        source = first("references/studio.md")
        original = self.convert(source)
        self.assertEqual(original["game"]["fields"], ["x", "y", "wind"])
        self.assertEqual(original["checks"]["turn"]["steps"][0]["expect"], {"wind": -1})
        self.assertEqual(self.convert(source), original)
        for p in self.baked.glob("art_hr*"):
            shutil.copy(p, self.root / "src" / p.name)
        edited = self.baked / "art_hr_rules.c"
        copied = edited.parent.parent / edited.name
        before = edited.read_text()
        edited.write_text(before + "// my change\n")
        detached = source.replace("g.write()", "g.write(detached=True)")
        self.assertIn("Preserve changes", self.convert(detached, success=False))
        self.assertEqual(edited.read_text(), before + "// my change\n")
        edited.write_text(before)
        index = self.convert(detached)
        self.assertTrue(index["game"]["detached"])
        self.assertNotIn(edited.name, index["outputs"])
        self.assertFalse(edited.exists())
        self.assertEqual(copied.read_text(), before)
        picture = self.convert(first("references/art.md") + "\nfrom kit import write\nwrite()\n")
        self.assertIn("art_quay.c", picture["outputs"])

    def test_art_ripple_glow_masks_layers_and_hardware_priority(self):
        from PIL import Image

        art = self.studio
        picture = art.Paint(160, 144, "000000 ff0000 00ff00 0000ff", fill=None)
        picture.box(0, 0, 159, 71, 1).light(10, 60, 6, {1: 2}, solid=3).reflect(72, {2: 3})
        self.assertEqual(picture.image.getpixel((10, 60)), (0, 248, 0, 255))
        self.assertEqual(picture.image.getpixel((10, 83)), (0, 0, 248, 255))
        leaf = art.motif("1. 11", "00ff00", True, scale=2, edge="ff0000")
        self.assertEqual(leaf.size, (10, 6))
        frames = art.poses(leaf, [{}, dict(x=1, flip=True, layers=[(leaf, 0, 0)])], size=(12, 10))
        picture.place(frames[0], 0, 0, mask=Image.new("L", (12, 10)))
        self.assertEqual(picture.image.getpixel((5, 5)), (248, 0, 0, 255))
        art.scene("night", picture.image)
        g = art.Game(x=40, y=80, hp=1, score=3)
        g.triggers("leaves", [(20, 30)], "leaf_still")
        g.draw("player_walk")
        g.draw("sun_shine", priority=-1)
        g.status(hp=1, score=3)
        g.strips((0, 0, 0), (64, "age%4", 1))
        g.play("-:2")
        from emit_game import generate

        draw = generate(g)["art_hr_draw.c"]
        self.assertLess(draw.index("sun_shine"), draw.index("player_walk"))
        self.assertLess(draw.index("player_walk"), draw.index("leaf_still"))
        self.assertIn("strips[1].line = 64;", draw)
        self.assertIn("hr_label", draw)
        with self.assertRaises(ValueError):
            g.strips((1, 0, 0))
        with self.assertRaises(ValueError):
            g.status(hp=8)
        with self.assertRaisesRegex(ValueError, "Missing pose"):
            g.write()
