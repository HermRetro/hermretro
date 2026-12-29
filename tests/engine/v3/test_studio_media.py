"""Verify Studio image, palette, sample and tracker resources."""

import shutil

from .effect_fixture import TRIGGER, hammer, vgm
from .studio_fixture import IMPORT, SCENE, StudioFixture
from .tracker_fixture import uge


class StudioMedia(StudioFixture):
    def test_slot_order_covers_the_eight_sheet_types_and_optional_mirroring(self):
        self.convert(
            """
from hermretro.compat.studio.sprite_slots import slot, STATES
# Studio engine order is down, right, up, left, followed by the moving set.
expected={
    "fixed":                ("00000000","00000000"),
    "fixed_movement":       ("00004444","00004444"),
    "horizontal":           ("10011001","R00RR00R"),
    "horizontal_movement":  ("10015445","R00RW44W"),
    "multi":                ("30213021","302R302R"),
    "multi_movement":       ("30217465","302R746W"),
    "platform_player":      ("30217465","J02R746W"),
    "cursor":               ("01000000","01000000"),
}
assert set(expected)==STATES
for kind, variants in expected.items():
    for flip, order in enumerate(variants):
        keys=[]
        for moving in (False,True):
            for face in ("down","right","up","left"):
                index,mirror=slot(kind,bool(flip),face,moving)
                keys.append({0:"R",2:"J",4:"W"}[index] if mirror else str(index))
        assert "".join(keys)==order,(kind,flip,keys)
Game().build()
"""
        )

    def test_studio_extra_flags_keep_native_bit_order_and_legacy_frames_follow_the_sheet(self):
        flags = (["solid"], ["platform"], ["1", "4"], ["2", "3"], ["1", "2", "3", "4"], [])
        for i, extra in enumerate(flags):
            path = f"project/scenes/start/actors/f{i}.gbsres"
            self.change(path, _resourceType="actor", id=str(i), x=2 + i, y=2, collisionExtraFlags=extra, frame=3)
        self.convert(
            IMPORT
            + """
p=StudioProject("source")
report=p.report()
assert report["ready"] and "legacy actor.frame" in str(report["changes"]),report
g=p.game()
g.actors.prepare()
assert sorted(a.surface for a in g.actors.records[0] if not a.player)==[0,4,6,8,9,15]
g.build()"""
        )
        for bad in (["5"], "solid", [{}]):
            self.change(path, collisionExtraFlags=bad)
            self.convert(
                IMPORT
                + """
p=StudioProject("source")
assert "collisionExtraFlags" in str(p.report()["unsupported"]), p.report()
Game().build()"""
            )

    def test_pinned_and_persistent_actor_flags_have_separate_effects(self):
        for i, key in enumerate(["isPinned", "persistent"]):
            path = f"project/scenes/start/actors/a{i}.gbsres"
            self.change(path, _resourceType="actor", id=str(i), x=2, y=2, **{key: True})
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
g.actors.prepare()
player, first, second=g.actors.records[0]
assert not (first.persistent or second.persistent)
assert len({player.flags,first.flags,second.flags})==3
g.build()"""
        )
        self.change(path, persistent="no")
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert "persistent needs a boolean" in str(p.report()["unsupported"]),p.report()
Game().build()"""
        )

    def test_scene_player_sheets_reuse_matching_outfits_and_allow_a_transparent_title_scene(self):
        start = self.change(SCENE)
        path = self.root / "assets/sprites"
        original = self.change("assets/sprites/marker.png.gbsres")
        shutil.copyfile(path / "marker.png", path / "pilot.png")
        original.update(id="pilot", name="Pilot", filename="pilot.png", boundsX=3, boundsWidth=10)
        original["states"][0]["animations"][0]["frames"][0]["tiles"][0]["x"] = 2
        self.change("assets/sprites/pilot.png.gbsres", **original)
        for i, name in enumerate(("dock", "deck"), 1):
            scene = dict(start, id=name, name=name, _index=i, playerSpriteSheetId="pilot")
            self.change(f"project/scenes/{name}/scene.gbsres", **scene)
        for kind in ("TOPDOWN", "LOGO"):
            self.change(SCENE, type=kind)
            self.convert(
                IMPORT
                + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
player=g.actors.player
assert len(player.variants["idle"])==1,player.variants
for room in ["dock","deck"]:
    assert player.room_offsets[p.name("scene",room)]==(-3,0)
g.build()"""
            )

    def test_origin_checks_room_names_before_building(self):
        for rule in ['room="absent"', 'room="absent",when="outfit"']:
            self.convert(
                f'g=Game(outfit=0); g.room("home"); g.player().origin(0,0,{rule}); g.build()',
                fails="unknown room absent",
            )
        for condition in ('" "', '1'):
            self.convert(
                f'g=Game(); g.player().origin(1,1,when={condition})',
                fails="give a condition for the artwork origin",
            )

    def test_inline_font_references_are_registered_and_variable_indices_are_visible_in_preflight(self):
        path = self.root / "assets/fonts"
        shutil.copyfile(path / "mono.png", path / "signs.png")
        self.change("assets/fonts/signs.png.gbsres", _resourceType="font", id="signs")
        args = dict(text="A!F:signs!B$00$%f$01$C")
        self.change(SCENE, script=[dict(command="EVENT_TEXT", args=args)])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"] and "font indices" in str(p.report()),p.report()
g=p.game()
assert p.name("font","signs") in g.ui.faces
g.build()"""
        )
        self.change(SCENE, script=[dict(command="EVENT_TEXT", args={"text": "!F:absent!Test"})])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert "absent" in str(p.report()["unsupported"]),p.report()
Game().build()"""
        )

    def test_auto_color_reports_overflow_and_conflicting_monochrome_shades(self):
        from PIL import Image

        folder = self.root / "assets/backgrounds"
        png = Image.new("RGB", (160, 144), "white")
        self.change("assets/backgrounds/blank.png.gbsres", autoColor=True)
        for x, color in enumerate(["red", "blue", "green", "black"]):
            png.paste(color, (x + 8, 16, x + 9, 17))
        png.save(folder / "blank.png")
        self.convert(
            IMPORT + 'StudioProject("source").game()',
            fails="at tile (1, 2): More than four colors",
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
choices=p.report(limit=3)["suggestions"]
assert choices=={"repairs":["quantize"]},choices
fixed=StudioProject("source",**choices)
assert fixed.report()["ready"] and any("lost" in note for note in fixed.report()["changes"]),fixed.report()
fixed.game().build()"""
        )
        self.change("assets/backgrounds/blank.png.gbsres", monoOverrideId="hint")
        Image.new("RGB", (160, 144), "white").save(folder / "blank.mono.png")
        self.convert(
            IMPORT + 'StudioProject("source",repairs=["quantize"]).game()',
            fails="More than one color at DMG shade",
        )
        Image.new("RGB", (8, 8), "white").save(folder / "blank.mono.png")
        self.convert(IMPORT + 'StudioProject("source").game()', fails="must be the same size")

    def test_auto_colors_use_per_tile_slots_and_the_optional_hint_in_source_order(self):
        from PIL import Image

        folder = self.root / "assets/backgrounds"
        self.change("assets/backgrounds/blank.png.gbsres", autoColor=True, monoOverrideId="hint")
        self.change("project/settings.gbsres", colorCorrection="none")
        png = Image.new("RGB", (160, 144), "white")
        hint = Image.new("RGB", (160, 144), "white")
        for x, color in enumerate(["red", "blue", "green"]):
            png.paste(color, (x * 8, 0, x * 8 + 8, 8))
            hint.paste("black", (x * 8, 0, x * 8 + 8, 8))
        png.save(folder / "blank.png")
        hint.save(folder / "blank.mono.png")
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
cells=g.world.scenery[p.name("scene",p.report()["start"])].cells
assert all(c.pixels==bytes([3])*64 for c in cells[:3])
assert [c.colors[3] for c in cells[:3]]==[(255,0,0),(0,0,255),(0,128,0)]
assert cells[4].pixels==bytes(64)
g.build()"""
        )

    def test_tile_flags_and_shared_patterns_are_checked_before_conversion(self):
        self.convert(
            IMPORT
            + """p=StudioProject("source")
scene="scene:"+p.report()["start"]
bg="background:"+next(iter(p.ids("background")))
for key,patch,reason in [
    (scene,{"tilesetId":"absent"},"Missing tileset"),
    (bg,{"tileColors":"08!"},"VRAM"),
    (bg,{"autoTileFlipOverride":"false"},"automatic tile flips"),
]:
    r=StudioProject("source",overrides={key:patch}).report()
    assert not r["ready"] and reason in str(r["unsupported"]),r
Game().build()"""
        )

    def test_font_switches_use_png_sidecars_and_report_unknown_references(self):
        self.change(SCENE, script=[dict(command="EVENT_SET_FONT", args=dict(fontId="missing"))])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=str(p.report()["unsupported"])
assert "missing" in bad,bad
Game().build()"""
        )
        path = self.root / "assets/fonts"
        shutil.copyfile(path / "mono.png", path / "wide.png")
        self.change("assets/fonts/wide.png.gbsres", _resourceType="font", id="wide")
        self.change("assets/fonts/wide.json", mapping={"spark": [65, 66]})
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_SET_FONT", args=dict(fontId="wide")),
                dict(command="EVENT_TEXT", args=dict(text="spark")),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
assert len(g.ui.faces)==2
assert "".join(list(g.ui.faces.values())[1].encode("spark"))=="AB"
g.build()"""
        )

    def test_sgb_area_and_partial_palette_writes_keep_their_event_arguments(self):
        self.change("project/settings.gbsres", sgbEnabled=True, colorMode="mixed")
        self.change(
            SCENE,
            script=[
                dict(
                    command="EVENT_SET_SGB_COLOR_AREA",
                    args=dict(x=2, y=3, width=4, height=6, fill="2", border="none", outside="3"),
                ),
                dict(
                    command="EVENT_PALETTE_SET_SGB",
                    args=dict(palette1="keep", palette2="default-bg-1", palette3="keep", palette4="default-bg-2"),
                ),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
assert g.sgb.live
g.build()"""
        )
        folder = self.game / "src/baked"
        scripts = " ".join(p.read_text() for p in folder.glob("*.c"))
        self.assertIn("hr_sgb_region(2,3,4,6,5,50)", scripts)
        self.assertIn("hr_recolor(17,1,", scripts)
        self.assertIn("hr_recolor(19,1,", scripts)

    def test_invalid_palette_ids_and_sgb_coordinates_identify_the_source_script(self):
        self.change("project/settings.gbsres", sgbEnabled=True, colorMode="mixed")
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_PALETTE_SET_EMOTE", args=dict(palette="absent")),
                dict(command="EVENT_SET_SGB_COLOR_AREA", args=dict(x=19, width=2, fill="1")),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=str(p.report()["unsupported"])
assert "absent" in bad and "SGB area width" in bad,bad
Game().build()"""
        )

    def test_tile_swap_preflight_reports_missing_sheet_and_an_overhanging_target(self):
        shutil.copyfile(self.root / "assets/backgrounds/blank.png", self.root / "assets/tilesets/wave.png")
        self.change("assets/tilesets/wave.png.gbsres", _resourceType="tileset", id="wave")
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_REPLACE_TILE_XY", args=dict(tilesetId=uid, x=19, y=0, tileIndex=0, tileSize="16px"))
                for uid in ("absent", "wave")
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=str(p.report()["unsupported"])
assert "absent" in bad and "Tile swap outside" in bad,bad
Game().build()"""
        )

    def test_music_reads_only_referenced_tracks_and_rejects_missing_data(self):
        asset = "assets/music/timing.uge"
        self.change(asset + ".gbsres", _resourceType="music", id="test", type="uge")
        self.change("assets/music/unused.uge.gbsres", _resourceType="music", id="other", type="uge")
        play = dict(command="EVENT_MUSIC_PLAY", args={"musicId": "test"})
        cue = dict(
            command="EVENT_SET_MUSIC_ROUTINE",
            args={"routine": 1},
            children={"true": [dict(command="EVENT_INC_VALUE", args={"variable": "1"})]},
        )
        self.change(
            SCENE,
            script=[
                cue,
                play,
                dict(command="EVENT_MUTE_CHANNEL", args={"channels": [0, 2]}),
                dict(command="EVENT_MUSIC_STOP", args={}),
                play,
            ],
        )
        self.pack()
        self.convert(
            IMPORT
            + 'p=StudioProject("assets/source.zip")\nassert "timing.uge" in str(p.report()["unsupported"])\nGame().build()'
        )
        (self.root / asset).write_bytes(uge())
        self.pack()
        info = self.convert(
            IMPORT + 'p=StudioProject("assets/source.zip")\nassert p.report()["ready"],p.report()\np.game().build()'
        )
        self.assertEqual(len(info["profile"]["audio"]), 1)
        self.assertIn("game_routines.c", info["outputs"])

    def test_sound_events_resolve_local_files_and_only_compile_each_variant_once(self):
        for name, data in (("splash.sav", hammer()), ("gate.vgm", vgm(TRIGGER + bytes([0x62, 0x66])))):
            self.change(f"assets/sounds/{name}.gbsres", _resourceType="sound", id=name, name=name)
            (self.root / "assets/sounds" / name).write_bytes(data)

        def node(kind, **args):
            return {"command": "EVENT_SOUND_PLAY_EFFECT", "args": {"type": kind, **args}}

        self.change(
            SCENE,
            script=[
                node("beep", wait=True, duration=0.1),
                node("tone"),
                node("crash"),
                node("splash.sav", effect=59),
                node("gate.vgm", priority="high"),
                node("gate.vgm", priority="high"),
                {"command": "EVENT_TEXT_SET_SOUND_EFFECT", "args": {"type": "splash.sav", "effect": 59}},
                {"command": "EVENT_TEXT_SET_SOUND_EFFECT", "args": {"type": "none"}},
            ],
        )
        self.pack()
        info = self.convert(
            IMPORT
            + """p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
assert len(p.ids("sound"))==2
p.game().build()"""
        )
        sounds = info["profile"]["audio"]
        self.assertEqual(len(sounds), 5)
        self.assertEqual({s["source"] for s in sounds.values()}, {"beep", "crash", "tone", "vgm", "fxhammer"})
        previous = self.index.read_bytes()
        self.change(SCENE, script=[node("splash.sav", effect=8)])
        self.pack()
        self.convert(
            IMPORT
            + """p=StudioProject("assets/source.zip")
assert "Empty FX Hammer slot" in str(p.report()),p.report()
p.game().build()""",
            fails="Empty FX Hammer slot",
        )
        self.assertEqual(self.index.read_bytes(), previous)
