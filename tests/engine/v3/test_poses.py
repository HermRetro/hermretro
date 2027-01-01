from .fixture import PortableGame


class SpriteData(PortableGame):
    def test_single_piece_addresses_and_flipped_reuse_across_the_color_bank_boundary(self):
        info = self.convert("""g=Game()
for i in range(130):
    row=["321.....",f"{i:08b}"]+["1......."]*6
    g.sprite("ship"+str(i),row)
g.sprite("mirrored",[line[::-1] for line in row])
g.art.swap("gold","mirrored","000000 ffc000 ff8800 ffff00")
assert g.art.poses["gold"]==[(0,0,1,41)]
g.build()""")
        self.assertEqual(info["profile"]["estimates"]["sprite_tiles"], 130)
        self.assertEqual(len(info["spritePoses"]), 129)
        single = (self.game / "src/baked/art_single.c").read_text()
        self.assertIn("{127, 0}, {0, 8}, {1, 8}, {1, 40}, {1, 41}", single)
        loader = (self.game / "src/baked/art_tiles.c").read_text()
        self.assertIn("set_sprite_data(0, 2, hr_sprite_tiles + 2048);", loader)

    def test_canvas_fits_ten_columns_and_keeps_the_forty_piece_limit(self):
        self.convert("""from PIL import Image
g=Game()
g.sprite("panel",["1"*80]*32)
g.art.metasprite("strip",(80,8),[dict(pixels="1"*80)])
g.art.sheet("row",Image.new("RGBA",(80,8)),width=80,height=8)
assert len(g.art.poses["panel"])==40 and len(g.art.poses["strip"])==10
g.build()""")
        for art, error in [
            ('["1"*80]*33', "50 sprite pieces"),
            ('["1"*81]', "80 by 64"),
            ('["1"]*65', "80 by 64"),
        ]:
            self.convert(f'g=Game(); g.sprite("wide",{art}); g.build()', fails=error)

    def test_checked_body_offsets_have_a_fixed_charge_per_placement(self):
        init = 'g=Game();g.player(at=(24,32));g.actor("bell",at=(64,24));'

        def size(command):
            return self.convert(init + command + 'g.build()')["profile"]["estimates"]["wram"]

        self.assertEqual(size('g.controls(a=g.resize("player",4,8,offset=(-2,2)));'), size("") + 8)
        for raw, problem in [
            ("0,8", "collision width"),
            ("8,129", "collision height"),
            ("8,8,offset=(0,256)", "body offset"),
            ("1,1,clear=1", "clear=True"),
        ]:
            self.convert(init + f'g.resize("player",{raw})', fails=problem)

    def test_playback_is_optional_and_binds_after_the_actors_are_declared(self):
        recipe = """g=Game()
g.sprite("orb","1")
g.actor("owl",sprite="orb",at=(24,32)).animation("idle","orb")
"""
        base = self.convert(recipe + "g.build()")["profile"]["estimates"]["wram"]
        self.convert(recipe + 'g.controls(a=g.playback("owl",clip="absent"));g.build()', fails="unknown clip")
        for arg, reason in [
            ("speed=-1", "frame delay"),
            ("frame=257", "animation frame"),
            ("loop=1", "loop=True"),
            ("", "Choose clip"),
        ]:
            self.convert(recipe + f'g.playback("owl",{arg})', fails=reason)
        staged = self.convert(
            'g=Game()\ng.controls(a=g.playback("owl",clip="idle",frame=2,speed=0))\n'
            + recipe.split("\n", 1)[1]
            + 'g.build()'
        )
        self.assertEqual(staged["profile"]["estimates"]["wram"], base + 2)

    def test_mixed_sprite_recolors_and_repacking_preserve_layer_order_and_flags(self):
        self.convert("""g=Game()
g.palette("ember","000000 ff0000 aa0000 550000")
g.palette("moss","000000 00ff00 00aa00 005500")
front=dict(x=4,y=0,pixels=["1"*8]*8,colors="ember",behind=True,dmg=1)
back=dict(pixels=["1"*8]*8,colors="moss")
g.art.metasprite("cape",(12,8),[front,back])
g.art.swap("ice","cape","moss")
g.sprite("star","1",behind=True,dmg=1)
g.draw("cape",8,8)
image=g.art.picture("cape")
assert image[0][5]==(255,0,0) and image[0][0]==(0,255,0),image[0]
assert g.art.picture("ice")[0][5]==(0,255,0)
assert {x[2] for x in g.art.poses["cape"]} == {0}
assert set(g.review("sprite:cape")["uses"]) >= {"palette:ember","palette:moss"}
h=g.revise({"sprite:star":{"pixels":"2"}})
assert h.art.picture("cape")==image
assert h.art.poses["star"][0][3]&144==144
assert h.art.poses["ice"][0][3]&144==144
new=g.revise({"sprite:cape":{"pieces":[back,front]}})
assert new.art.picture("cape")[0][5]==(0,255,0)
assert g.art.picture("cape")==image
new.build()""")

    def test_metasprite_attribute_and_bounds_errors_are_actionable(self):
        for code, reason in [
            ('g.sprite("bug","1",dmg=2)', "DMG object palette"),
            ('g.sprite("bug","1",behind=1)', "behind=True"),
            ('g.art.metasprite("bug",(16,8),[])', "1 to 40"),
            ('g.art.metasprite("bug",(8,8),[dict(pixels="111",x=6)])', "exceeds"),
            ('g.art.metasprite("bug",(8,8),[dict(pixels="1",flags=3)])', "layer 0"),
            (
                'g.art.metasprite("bug",(8,8),[dict(pixels="1")]*2);g.revise({"sprite:bug":{"pixels":"2"}})',
                "edit pieces",
            ),
        ]:
            with self.subTest(code):
                self.convert("g=Game(); " + code + "; g.build()", fails=reason)

    def test_reference_errors_are_tied_to_source_names(self):
        for code, expected in (
            ('g.draw("ghost",0,0)', "ghost"),
            ('g.sprite("fly","1");g.sprite("fly","2")', "Sprite fly already exists"),
            ('g.art.sheet("a",im,frames=[2])', "sheet frame needs an integer from 0 to 1"),
            ('g.art.sheet("a",im,frames=[0,False])', "sheet frame needs an integer"),
            ('g.art.sheet("a",im,frames=[0,0])', "repeat the pose"),
            ('g.art.sheet("a",im,frames=[])', "selected sheet frames"),
            ('g.art.sheet("a",im,frames="0")', "zero-based"),
            ('g.art.sheet("a",im.resize((160,160)))', "400 sheet frames"),
            ('g.art.sheet("a",im,lazy=True,frames=[0])', "lazy=True"),
            ('g.art.sheet("a",im,lazy=True)[True]', "integer frame"),
            ('g.art.sheet("a",im,lazy=True)[-3]', "0 to 1"),
            ('g.art.sheet("a",im,lazy=True)[2]', "0 to 1"),
            ('g.art.sheet("a",im.resize((160,160)),lazy=True)[:]', "at most 255"),
        ):
            with self.subTest(code=code):
                self.convert(
                    f'from PIL import Image\nim=Image.new("RGB",(16,8))\ng=Game()\n{code}\ng.build()',
                    fails=expected,
                )

    def test_large_lazy_sheet_packs_only_the_selected_frames_in_first_use_order(self):
        source = """from PIL import Image
g=Game()
im=Image.new("RGBA",(512,512))
im.putpixel((511,511),(255,255,255,255))
im.putpixel((16,0),(255,255,255,255))
im.putpixel((24,0),(255,255,255,255))
g.palette("ink","000000 ffffff")
"""
        lazy = self.convert(
            source
            + """
frames=g.art.sheet("sign",im,colors="ink",lazy=True)
assert len(frames)==4096
assert g.inspect()["game"]["poses"]==[]
im.putpixel((511,511),(0,0,0,0))
assert frames[-1]==frames[4095]=="sign_4095"
assert frames[2:4]==["sign_2","sign_3"]
assert frames[3:1:-1]==["sign_3","sign_2"]
g.build()"""
        )
        eager = self.convert(
            source
            + """
g.art.sheet("sign",im,colors="ink",frames=[4095,2,3])
g.build()"""
        )
        self.assertEqual(lazy["game"]["poses"], ["sign_4095", "sign_2", "sign_3"])
        self.assertEqual(lazy["outputs"], eager["outputs"])
        self.assertEqual(lazy["profile"]["estimates"]["sprite_tiles"], 1)

    def test_choose_only_needed_poses_while_retaining_source_indices(self):
        info = self.convert("""from PIL import Image
g=Game()
im=Image.new("RGB",(160,160),"#ffffff")
g.draw("m_399",0,0)
names=g.art.sheet("m",im,frames=[399,27])
assert names==["m_399","m_27"]
g.build()
""")
        self.assertEqual(info["game"]["poses"], ["m_399", "m_27"])
        self.assertEqual(info["profile"]["estimates"]["sprite_tiles"], 1)
        data = (self.index.parent / "art_tiles.c").read_text()
        self.assertNotIn("parts_", data)
        self.assertIn("hr_single[pose]", data)

    def test_consecutive_facing_clips_select_directly_and_irregular_tables_keep_their_order(self):
        self.convert("""g=Game()
g.sprite("orb","1")
for i,name in enumerate(("lantern","bat","guard","mirror","costume")):
    actor=g.actor(name,sprite="orb",at=(16+i*24,24))
    for k in range(8):
        actor.animation("frame"+str(k),"orb")
    labels=["frame"+str(k) for k in range(8)]
    rows=[
        [["frame1"]*8],
        [labels[:4]*2],
        [labels],
        [list(reversed(labels))],
        [labels,labels[:4]*2],
    ]
    g.actors.track_maps[name]=rows[i]
g.build()
""")
        directory = self.index.parent
        header = (directory / "game_runtime.h").read_text()
        for index, name in enumerate(("lantern", "bat", "guard")):
            self.assertIn(f"#define hr_tracks_{name}(", header)
            self.assertFalse((directory / f"game_tracks_{index}.c").exists())
        mirror = (directory / "game_tracks_3.c").read_text()
        self.assertLess(mirror.index("CLIP_mirror_frame7"), mirror.index("CLIP_mirror_frame0"))
        self.assertIn("set>=2", (directory / "game_tracks_4.c").read_text())

    def test_only_masked_multiframe_tracks_allocate_a_rewindable_scene_clock(self):
        setup = """from hermretro.actors.clips import FrameMask
g=Game()
g.sprite("off","1")
g.sprite("lit","2")
g.actor("torch",sprite="off",at=(8,16)).animation("idle","off lit",speed=3)
p=g.actor("lamp",sprite="lit",at=(32,16))
g.rewind(steps=4)
"""

        def build(frames):
            return self.convert(setup + f'p.animation("idle","{frames}",speed=FrameMask(5))\ng.build()')["profile"]

        masks = self.index.parent / "game_clip_masks.h"
        self.assertNotIn("hr_clip_tick", build("lit")["rewind"]["blocks"])
        self.assertFalse(masks.exists())
        self.assertEqual(build("lit off")["rewind"]["blocks"]["hr_clip_tick"], 1)
        self.assertIn("HR_LOCAL_CLOCK, 5", masks.read_text())
        self.convert(setup + 'p.animation("idle","lit off",speed=FrameMask(256))', fails="animation speed")

    def test_single_frame_loops_share_lookups_without_optimizing_away_events_or_playback(self):
        source = """g=Game(hits=0)
g.sprite("off","1")
g.sprite("lit","2")
p=g.actor("light",sprite="off",at=(24,24))
p.animation("idle","off",speed=3)
"""

        def compiled(extra):
            self.convert(source + extra + "\ng.build()")
            return (self.index.parent / "game_clips.c").read_text()

        table = compiled('p.animation("signal","lit",speed=3)')
        self.assertIn("hr_still_pose[slot]", table)
        self.assertIn("a->clock = 3;", table)
        self.assertNotIn("switch", table)
        for extra in (
            'p.animation("signal","lit",events={0:"++hits"})',
            'p.animation("signal","lit",loop=False)',
            'p.animation("signal","lit",loop=False,then="idle")',
            'g.controls(a=g.playback(p,speed=0))',
        ):
            with self.subTest(extra=extra):
                self.assertIn("case CLIP_light_idle:", compiled(extra))

    def test_pose_budget_counts_only_one_copy_of_a_shared_record(self):
        def cost(sprites):
            source = "\n".join(f'g.sprite("{name}",["1"*{width}]*8)' for name, width in sprites)
            return self.convert(f"g=Game()\n{source}\ng.build()")["profile"]["systems"]["art"]["rom"]

        single = cost([("still", 8)])
        wide = cost([("run", 16)])
        # One tile in both cases. Uniform poses replace a two-byte
        # direct lookup with a pointer, two pieces and the terminator.
        self.assertEqual(wide, single + 9)
        # Varying shapes also store the five bounds bytes per record.
        self.assertEqual(cost([("run", 16), ("charge", 24)]), wide + 10 + 2 + 12 + 1)
        self.assertEqual(cost([("run", 16), ("rest", 16)]), wide + 2)

    def test_large_pose_sets_get_a_separate_bank_without_duplicating_actor_data(self):
        # Five cells plus a terminator and pointer per pose, 23 bytes.
        for count, separate in ((178, False), (179, True)):
            self.convert(f"""g=Game(sprite_height=8)
for i in range({count}):
    g.sprite(f"pose{{i}}",["".join(str(1+i//(3**j)%3)*8 for j in range(5))]*8)
g.actor("guard",sprite="pose0",at=(24,32))
g.build()
""")
            directory = self.index.parent
            header = (directory / "game_runtime.h").read_text()
            self.assertEqual("#define HR_ACTOR_GROUPS" in header, not separate)
            self.assertEqual((directory / "art_groups.c").exists(), separate)
            parts = (directory / "game_groups.h").read_text()
            self.assertEqual(parts.count("static const uint8_t parts_"), count)
            self.assertNotIn("parts_pose0", (directory / "art_tiles.c").read_text())

    def test_repeated_multipart_records_and_sequences_share_data(self):
        self.convert("""g=Game()
for name in ("jump", "fly"):
    g.sprite(name, ["1"*16]*8)
hero=g.player(sprite="jump",at=(24,24))
hero.animation("idle","jump fly jump",speed=4)
hero.animation("attack","jump fly jump",speed=[2,3,4])
hero.animation("down","jump jump jump",speed=[2,3,4])
g.build()
""")
        directory = self.index.parent
        self.assertIn("#define HR_ACTOR_GROUPS", (directory / "game_runtime.h").read_text())
        self.assertNotIn("parts_jump", (directory / "art_tiles.c").read_text())
        tables = (directory / "game_groups.h").read_text()
        self.assertIn("parts_jump, parts_jump", tables)
        self.assertNotIn("parts_fly", tables)
        clips = (directory / "game_clips.c").read_text()
        self.assertEqual(clips.count("static const uint8_t"), 2)
        self.assertIn("a->clock = 4;", clips)
        self.assertIn("a->pose = 0;", clips)
