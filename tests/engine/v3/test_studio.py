"""Import distributed projects through only the API shipped with an exported game."""

import json
import shutil
import stat
import zipfile

from .effect_fixture import TRIGGER, hammer, vgm
from .fixture import TEMPLATE, PortableGame
from .tracker_fixture import uge

IMPORT = 'from hermretro import StudioProject\n'
SCENE = "project/scenes/start/scene.gbsres"


class StudioProjects(PortableGame):
    def setUp(self):
        super().setUp()
        self.root = self.game / "source"
        shutil.copytree(TEMPLATE.parent / "starter", self.root)
        self.zip = self.game / "assets/source.zip"

    def change(self, relative, **fields):
        path = self.root / relative
        path.parent.mkdir(exist_ok=True, parents=True)
        row = json.loads(path.read_text()) if path.exists() else {}
        row.update(fields)
        path.write_text(json.dumps(row))
        return row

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

    def test_field_preflight_identifies_unknown_and_build_only_keys_in_the_script(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ENGINE_FIELD_SET", args=dict(engineFieldKey=key, value=8))
                for key in ("plat_walk_vel", "FEAT_PLATFORM_DASH", "foo")
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=str(p.report()["unsupported"])
assert "FEAT_PLATFORM_DASH" in bad and "foo" in bad and "plat_walk_vel" not in bad,bad
Game().build()"""
        )

    def test_studio_controller_features_use_room_specific_buttons_and_masks(self):
        self.change(SCENE, type="PLATFORM")
        fields = {
            "plat_camera_block": "PLATFORM_CAMERA_LOCK_SCREEN_BOTH",
            "FEAT_PLATFORM_DASH": 1,
            "plat_dash_mask": 239,
            "INPUT_PLATFORM_RUN": "INPUT_A",
            "FEAT_PLATFORM_FLOAT": 1,
        }
        self.change(
            "project/engine_field_values.gbsres", engineFieldValues=[dict(id=k, value=v) for k, v in fields.items()]
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
p.game().build()"""
        )
        tuning = (self.game / "src/baked/game_tuning.c").read_text()
        self.assertIn("gs_plat_camera_block=3", tuning)
        self.assertIn("gs_plat_dash_mask=239", tuning)
        header = (self.game / "src/baked/game_motion.h").read_text()
        self.assertIn("HR_HAS_DASH_TAP 1", header)
        self.assertIn("CONTROL_PLATFORMER ? (J_A)", header)

    def test_controller_callbacks_check_the_scene_kind_and_event_name(self):
        self.change(
            SCENE,
            type="ADVENTURE",
            script=[
                dict(command="EVENT_SET_ADVENTURE_CALLBACK_SCRIPT", args=dict(event="jumpStart")),
                dict(command="EVENT_PLATFORMER_STATE_SET", args=dict(state="dash")),
                dict(command="EVENT_ADVENTURE_STATE_SET", args=dict(state="warp")),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=str(p.report()["unsupported"])
for part in ["Unknown ADVENTURE callback","needs a PLATFORM scene","ADVENTURE states"]:
    assert part in bad,bad
Game().build()"""
        )

    def test_projectile_preflight_flags_empty_slots_invalid_masks_and_missing_groups(self):
        marker = self.change("assets/sprites/marker.png.gbsres")
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_LAUNCH_PROJECTILE_SLOT", args=dict(actorId="player", slot=2)),
                dict(
                    command="EVENT_LAUNCH_PROJECTILE",
                    args=dict(actorId="player", spriteSheetId=marker["id"], collisionMask=["4"]),
                ),
            ],
        )
        self.change(
            "project/scenes/start/actors/mob.gbsres",
            _resourceType="actor",
            name="Shell",
            id="shell",
            x=4,
            y=8,
            spriteSheetId=marker["id"],
            hit1Script=[dict(command="EVENT_SET_TRUE", args=dict(variable="0"))],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
report=p.report()
assert not report["ready"],report
for hint in ["Load projectile slot 2","Unknown collision group","Set an actor collision group"]:
    assert hint in str(report["unsupported"]),report
Game().build()"""
        )

    def test_an_invalid_studio_collision_box_reports_the_bad_extent(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ACTOR_SET_COLLISION_BOX", args=dict(actorId="player", x=0, y=0, width=0, height=8))
            ],
        )
        self.convert(IMPORT + 'StudioProject("source").game().build()', fails="collision size")

    def test_unknown_animation_states_and_bad_frame_speeds_are_located(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ACTOR_SET_STATE", args=dict(actorId="player", spriteStateId="Absent")),
                dict(command="EVENT_ACTOR_SET_ANIMATION_SPEED", args=dict(actorId="player", speed=256)),
                dict(command="EVENT_ACTOR_SET_SPRITE", args=dict(actorId="player", spriteSheetId="missing")),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=p.report()["unsupported"]
assert sorted(row["at"].split(".script")[-1] for row in bad)==["[0]","[1]","[2]"],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_invalid_motion_and_effects_identify_each_source_node_before_build(self):
        events = [
            ("ACTOR_MOVE_TO", {"actorId": "player", "moveType": "wavy"}),
            ("ACTOR_MOVE_RELATIVE", {"actorId": "player", "lockDirection": ["z"]}),
            ("CAMERA_SET_LOCK", {"axis": ["w"]}),
            ("CAMERA_PROPERTY_SET", {"property": "camera_offset_z"}),
            ("OVERLAY_MOVE_TO", {"speed": 9}),
            ("OVERLAY_SHOW", {"color": "blue"}),
            ("OVERLAY_SET_SCANLINE_CUTOFF", {"units": "meters"}),
            ("FADE_OUT", {"speed": -1}),
            ("ACTOR_EMOTE", {"actorId": "player", "emoteId": "absent"}),
            ("ACTOR_EFFECTS", {"actorId": "player", "effect": "flicker", "timeUnits": "minutes"}),
            ("ACTOR_EFFECTS", {"actorId": "player", "effect": "splitOut", "speed": 0}),
        ]
        self.change(SCENE, script=[dict(command="EVENT_" + key, args=args) for key, args in events])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=p.report()["unsupported"]
assert [row["at"].split(".script")[-1] for row in bad]==[f"[{i}]" for i in range(11)],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_dialogue_reports_invalid_assets_layout_and_control_codes_by_event(self):
        events = [
            ("MENU", dict(variable="0", layout="circle")),
            ("MENU", dict(variable="0", items=9)),
            ("CHOICE", dict(variable="0", trueText="Same", falseText="Same")),
            ("TEXT", dict(text=["One", "Two"], closeWhen="notModal")),
            ("TEXT", dict(position="left")),
            ("TEXT", dict(text="!BAD!")),
            ("TEXT", dict(closeWhen="text", closeDelayFrames=-2, closeDelayUnits="frames")),
            ("TEXT", dict(avatarId="missing")),
            ("SET_DIALOGUE_FRAME", dict(tilesetId="missing")),
            ("TEXT", dict(clearPrevious=False)),
        ]
        self.change(SCENE, script=[dict(command="EVENT_" + key, args=args) for key, args in events])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=p.report()["unsupported"]
assert [row["at"].split(".script")[-1] for row in bad]==[f"[{i}]" for i in range(10)],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_invalid_numeric_expressions_and_tables_stay_out_of_generated_code(self):
        cases = ["1; harm()", "not_a_field", "min(2)", "8++4", "1+(", "abs(2,3)", "3**4", "(1)" * 200, "$0$)"]
        events = [
            dict(command="EVENT_VARIABLE_MATH_EVALUATE", args=dict(variable="0", expression=source)) for source in cases
        ]
        events.append(
            dict(
                command="EVENT_DATA_TABLE",
                args=dict(
                    indexVariable="0",
                    data=dict(variables=["1"], rows=[dict(values=[dict(type="variable", value="1")])]),
                ),
            )
        )
        self.change(SCENE, script=events)
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=p.report()["unsupported"]
assert [row["at"].split(".script")[-1] for row in bad]==[f"[{i}]" for i in range(10)],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_address_one_nested_event_and_guard_the_original_source(self):
        node = dict(id="sign", command="EVENT_IF_VALUE", args=dict(variable="1", operator="==", comparator=0))
        wrapper = dict(command="EVENT_IF_FALSE", args={"variable": "0"}, children={"true": [node]})
        row = self.change(SCENE, script=[wrapper])
        before = (self.root / SCENE).read_bytes()
        self.convert(
            IMPORT
            + f"""p=StudioProject("source")
owner="scene:{row["id"]}"
assert p.events("if_value",source=owner,variable="1")==[dict(id="sign",source=owner,path="script[0].children.true[0]")]
assert not p.events("EVENT_IF_VALUE",variable="2")
assert not p.events("IF_VALUE",source="actor:unknown")
for patch,problem in [
    ({{"event:missing":{{"operator":"!="}}}},"Missing event reference"),
    ({{"event:sign":{{"op":"!="}}}},"existing arguments"),
    ({{"event:sign":{{"operator":"invalid"}}}},"comparison operator"),
]:
    report=StudioProject("source",overrides=patch).report()
    assert not report["ready"] and problem in str(report["unsupported"]),report
patched=StudioProject("source",overrides={{"event:sign":{{"operator":"!="}}}})
assert patched.events("IF_VALUE",operator="!=") and p.events("IF_VALUE",operator="==")
assert any("event:sign" in s for s in patched.report()["changes"])
patched.game().build()"""
        )
        self.assertEqual((self.root / SCENE).read_bytes(), before)
        self.change(SCENE, script=[wrapper, node])
        self.convert(
            IMPORT
            + """p=StudioProject("source",overrides={"event:sign":{"operator":"!="}})
assert "Duplicate event ID" in str(p.report()["unsupported"])
Game().build()"""
        )

    def test_explicit_repairs_are_counted_in_memory_and_refuse_ambiguous_branches(self):
        right = dict(command="EVENT_SET_TRUE", args={"variable": "1"})
        wrong = dict(command="EVENT_SET_FALSE", args={"variable": "1"})
        node = dict(
            command="EVENT_IF_VALUE",
            args=dict(variable="0", operator="==", value=1, truePath=[right], falsePath=[wrong]),
        )
        self.change(SCENE, script=[node], collisions="0f168+")
        before = (self.root / SCENE).read_bytes()
        self.convert(
            IMPORT
            + """broken=StudioProject("source")
assert not broken.report()["ready"]
assert not StudioProject("source",repairs=("unknown",)).report()["ready"]
p=StudioProject("source",repairs=("branches","comparators","stationary"))
report=p.report()
assert report["ready"],report
assert {k:v["count"] for k,v in report["repairs"].items()}==dict(branches=2,comparators=1,stationary=1)
assert report["repairs"]["branches"]["first"].endswith(".script[0]")
assert p.game().world.rooms[0].controller=="none"
p.game().build()"""
        )
        self.assertEqual(before, (self.root / SCENE).read_bytes())
        self.change(SCENE, script=[dict(node, children={"true": [wrong]})], collisions="00168+")
        self.convert(
            IMPORT
            + """p=StudioProject("source",repairs=["branches"])
assert "conflicting" in p.report()["unsupported"][0]["reason"],p.report()
p.game()""",
            fails="GB Studio import blocked",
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

    def test_local_slots_follow_each_prefab_instance_and_both_trigger_edges(self):
        sprite = json.loads((self.root / "assets/sprites/marker.png.gbsres").read_text())
        change = dict(id="hit", command="EVENT_INC_VALUE", args=dict(variable="L5"))
        self.change(
            "project/prefabs/guards.gbsres",
            _resourceType="actorPrefab",
            id="guard",
            spriteSheetId=sprite["id"],
            startScript=[change],
        )
        for index, name in enumerate(("left", "right")):
            self.change(
                f"project/scenes/start/actors/{name}.gbsres",
                _resourceType="actor",
                id=name,
                _index=index,
                prefabId="guard",
                x=4 + index * 4,
                y=5,
            )
        self.change(
            "project/scenes/start/triggers/pad.gbsres",
            _resourceType="trigger",
            id="pad",
            x=1,
            y=1,
            script=[change],
            leaveScript=[dict(change, id="leave")],
        )
        self.change("project/variables.gbsres", variables=[dict(id="right__L5", name="guard_points")])
        self.change(SCENE, script=[dict(command="EVENT_TEXT", args={"text": "$L0$ $T1$"})])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
fields=p.ids("variable")
assert {v+"__L5" for v in ("left","right","pad")}<=set(fields),fields
assert "guard__L5" not in fields and "T1" in fields and next(iter(p.ids("scene")))+"__L0" in fields,fields
assert "guard_points" in p.name("variable","right__L5")
p.game().build()"""
        )

    def test_link_packets_preserve_counts_and_use_explicit_fields(self):
        args = {"sendVariable": "4", "receiveVariable": "7", "size": 2}
        self.change(
            "project/variables.gbsres",
            variables=[dict(id=str(i), name=f"word{i}") for i in range(4, 10)],
        )
        self.change(
            SCENE,
            script=[
                {"command": "EVENT_LINK_HOST", "args": {}},
                {"command": "EVENT_LINK_TRANSFER", "args": args},
                {"command": "EVENT_LINK_CLOSE", "args": {}},
                {"command": "EVENT_INC_VALUE", "args": {"variable": "6"}},
                {"command": "EVENT_INC_VALUE", "args": {"variable": "9"}},
            ],
        )
        self.pack()
        self.convert(
            IMPORT
            + """p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
words = lambda *ids: tuple(p.name("variable", str(i)) for i in ids)
assert g.link.packets == {(words(4, 6), words(7, 9)): 0},g.link.packets
g.build()"""
        )
        for key, value, issue in [
            ("size", 17, "link variables"),
            ("sendVariable", "511", "referenced globals"),
            ("sendVariable", "L0", "numeric global ID"),
        ]:
            self.change(SCENE, script=[{"command": "EVENT_LINK_TRANSFER", "args": {**args, key: value}}])
            self.pack()
            self.convert(
                IMPORT
                + f'issues=StudioProject("assets/source.zip").report()\nassert "{issue}" in str(issues),issues\nGame().build()'
            )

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

    def pack(self, *, extra=None):
        with zipfile.ZipFile(self.zip, "w", zipfile.ZIP_DEFLATED) as archive:
            for path in sorted(self.root.rglob("*")):
                if path.is_file():
                    archive.write(path, "Voyage/" + path.relative_to(self.root).as_posix())
            for name, data in (extra or {}).items():
                archive.writestr(name, data)

    def test_folder_and_zip_return_equivalent_independent_games(self):
        self.pack()
        info = self.convert(
            IMPORT
            + """import json
p=StudioProject("assets/source.zip")
r=p.report()
assert r["ready"] and r["counts"]["scene"]==1 and r["budget"]["wram"]>0, r
assert json.loads(json.dumps(r))==r
assert r==StudioProject("source").report()==StudioProject("source/project.gbsproj").report()
uid=r["start"]
assert p.ids("scene")=={uid:"Start"}
r["counts"].clear()
assert p.report()["counts"]["scene"]==1
p.game().state(detached=1)
g=p.game()
assert "detached" not in g.fields
assert g.world.rooms[0].name==p.name("scene",uid)
g.build()"""
        )
        self.assertIn("assets/source.zip", info["inputs"])

    def test_overrides_fix_a_solid_spawn_in_memory_without_rewriting_the_source(self):
        self.change(SCENE, collisions=[0] * 189 + [15] + [0] * 170)
        self.pack()
        before = self.zip.read_bytes()
        self.convert(
            IMPORT
            + """p=StudioProject("assets/source.zip")
assert "overlaps a wall" in p.report()["unsupported"][0]["reason"],p.report()
fixed=StudioProject("assets/source.zip",overrides={"settings":{"startY":6}})
assert fixed.report()["ready"],fixed.report()
assert p.ids("scene")==fixed.ids("scene")
assert not p.report()["ready"]
bad=StudioProject("assets/source.zip",overrides={"scene:"+p.report()["start"]:{"id":"renamed"}})
assert "original ID" in bad.report()["unsupported"][0]["reason"]
fixed.game().build()"""
        )
        self.assertEqual(before, self.zip.read_bytes())

    def test_traversal_links_and_damaged_input_are_never_extracted_or_published(self):
        self.convert('g=Game(prior=2)\ng.build()')
        prior = self.index.read_bytes()
        link = zipfile.ZipInfo("Voyage/assets/leak.png")
        link.create_system = 3
        link.external_attr = (stat.S_IFLNK | 0o777) << 16
        for name, reason in [
            ("../../escape.gbsres", "Invalid archive path"),
            ("\\escape.gbsres", "Invalid archive path"),
            ("bad/../", "Invalid archive path"),
            ("Voyage/PROJECT.GBSPROJ", "duplicate archive path"),
            ("second.gbsproj", "exactly one"),
            (link, "Linked"),
        ]:
            with self.subTest(name):
                self.pack(extra={name: "invalid"})
                self.convert(IMPORT + 'StudioProject("assets/source.zip").game().build()', fails=reason)
                self.assertEqual(prior, self.index.read_bytes())
        self.zip.write_bytes(b"truncated")
        self.convert(IMPORT + 'StudioProject("assets/source.zip").game()', fails="Cannot open GB Studio archive")
        self.assertFalse((self.game / "escape.gbsres").exists())

    def test_links_duplicate_keys_nonfinite_numbers_and_bad_resource_shapes_are_diagnosed(self):
        link = self.root / "assets/linked.png"
        link.symlink_to(self.root / "project.gbsproj")
        self.convert(IMPORT + 'StudioProject("source").game()', fails="linked or invalid")
        for data, reason in [
            ('{"name":1,"name":2}', "Duplicate JSON key"),
            ('{"x":NaN}', "Invalid number"),
            ('{"x":1e999}', "Invalid number"),
            ('[]', "JSON object"),
            ('{"_resourceType":"scene","id":false}', "scene id"),
        ]:
            with self.subTest(data):
                self.pack(extra={"Voyage/project/extra.gbsres": data})
                self.convert(IMPORT + 'StudioProject("assets/source.zip").game()', fails=reason)

    def test_rejects_malformed_geometry_unbound_destinations_and_code_like_values(self):
        for fields, reason in [
            (dict(collisions="00169+"), "Invalid tile run"),
            (dict(collisions="00!"), "Expected 360 cells"),
            (dict(collisions="05168+"), "Unsupported collision"),
            (dict(type=[]), "Unsupported scene type"),
            (dict(backgroundId="missing"), "Missing background"),
            (dict(script=[dict(command="EVENT_SET_VALUE", args=dict(variable="0", value="0; code()"))]), "integer"),
            (dict(script=[dict(command="EVENT_SWITCH_SCENE", args=dict(sceneId="lost"))]), "Missing scene"),
            (
                dict(script=[dict(command="EVENT_IF_VALUE", args=dict(variable="1", operator="!=0);bad("))]),
                "comparison operator",
            ),
            (dict(script=[dict(command="EVENT_IF", args=dict(condition=True, truePath=[{}]))]), "truePath"),
            (dict(script=[dict(command="EVENT_GBVM_SCRIPT", args=dict(script="VM_FAKE"))]), "VM_FAKE"),
        ]:
            with self.subTest(fields):
                self.convert(
                    IMPORT
                    + f"""p=StudioProject("source")
uid=p.report()["start"]
p=StudioProject("source",overrides={{"scene:"+uid:{fields!r}}})
p.game()""",
                    fails=reason,
                )

    def test_reports_all_unsupported_nodes_and_never_runs_a_plugin(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_SECRET_WIND", args={}),
                dict(
                    command="EVENT_IF_TRUE",
                    args={"variable": "0"},
                    children={"false": [dict(command="EVENT_SECRET_RAIN", args={})]},
                ),
                dict(command="EVENT_UNUSED", args={"__comment": True}),
            ],
        )
        self.pack(
            extra={
                "Voyage/plugins/wind/events/activate.js": "throw new Error('must not run')",
                "Voyage/plugins/wind/engine/src/alter.c": "#error never compile imported code",
            }
        )
        self.convert(
            IMPORT
            + """p=StudioProject("assets/source.zip")
r=p.report()
assert len(r["extensions"])==2 and not r["ready"]
assert len(r["unsupported"])==3,r
assert "engine/src" in r["unsupported"][0]["at"]
assert "WIND" in r["unsupported"][1]["reason"]
assert r["unsupported"][2]["at"].endswith(".script[1].false[0]")
assert "EVENT_UNUSED" not in r["commands"]
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_recursive_calls_fail_with_a_script_path_and_disabled_branches_are_inert(self):
        call = dict(command="EVENT_CALL_CUSTOM_EVENT", args={"customEventId": "loop"})
        self.change("project/scripts/repeat.gbsres", _resourceType="script", id="loop", script=[call])
        self.change(SCENE, script=[call])
        self.convert(IMPORT + 'StudioProject("source").game()', fails="Recursive custom script")
        self.change(
            SCENE,
            script=[
                dict(
                    command="EVENT_IF_VALUE",
                    args={"variable": "0", "operator": "==", "value": 77, "__disableElse": True},
                    children={"true": [dict(command="EVENT_SET_TRUE", args={"variable": "1"})], "false": [call]},
                )
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
assert any("comparator" in label for label in p.report()["changes"])
p.game().build()"""
        )
