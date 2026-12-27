"""Exercise the portable converter with only files an exported game keeps."""

import hashlib
import importlib.util
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parents[3] / "engine/examples/v3"
PILLOW = importlib.util.find_spec("PIL") is not None


@unittest.skipUnless(PILLOW, "The game converter needs Pillow")
class PortableGame(unittest.TestCase):
    def setUp(self):
        self.game = Path(self.enterContext(tempfile.TemporaryDirectory()))
        shutil.copytree(TEMPLATE, self.game, dirs_exist_ok=True)
        self.make = self.game / "assets/art/make.py"
        self.index = self.game / "src/baked/index.json"

    def convert(self, code=None, *, fails=None):
        if code is not None:
            self.make.write_text("from hermretro import Game\n" + code)
        result = subprocess.run(
            [sys.executable, "-B", str(self.make)], cwd=self.game, capture_output=True, text=True, timeout=30
        )
        if fails:
            self.assertNotEqual(result.returncode, 0)
            self.assertIn(fails, result.stderr)
            return
        self.assertEqual(result.returncode, 0, result.stderr)
        info = json.loads(self.index.read_text())
        for prefix, group in [("", "inputs"), ("src/baked", "outputs")]:
            for name, digest in info[group].items():
                self.assertEqual(hashlib.sha256((self.game / prefix / name).read_bytes()).hexdigest(), digest, name)
        return info

    def plugin(self, name, **values):
        folder = self.game / "assets/plugins" / name
        folder.mkdir(exist_ok=True)
        (folder / "plugin.json").write_text(json.dumps(dict(id=name, api=1, version="1.2.3", **values)))

    def test_rebake_committed_example_and_remove_all_plugins(self):
        info = json.loads(self.index.read_text())
        rebuilt = self.convert()
        for field in ("game", "inputs", "outputs", "checks"):
            self.assertEqual(info[field], rebuilt[field])
        self.assertEqual(rebuilt["game"]["plugins"], ["drift"])
        result = self.convert("Game().build()")
        self.assertEqual(result["game"]["plugins"], [])
        self.assertFalse(any(self.index.parent.glob("plugin*.c")))

    def test_preflight_diagnoses_dependencies_settings_and_resource_conflicts(self):
        self.plugin("weather", requires=["drift@^2.0.0"])
        use = "Game().use('weather').build()"
        original = self.index.read_bytes()
        self.convert(use, fails="cannot satisfy")
        self.plugin("weather", requires=["rain"])
        self.plugin("rain", requires=["weather"])
        self.convert(use, fails="weather -> rain -> weather")
        self.plugin("rain", exclusive=["lcd"])
        self.plugin("weather", requires=["rain"], exclusive=["lcd"])
        self.convert(use, fails="both own lcd")
        self.plugin("rain", cost={"sprites": 24})
        self.plugin("weather", requires=["rain"], cost={"sprites": 17})
        self.convert(use, fails="above 40")
        self.convert("Game().use('drift', speed=17).build()", fails="from 1 to 8")
        self.convert("Game().use('drift', speeed=1).build()", fails="unknown settings")
        self.convert("Game().use('../../other').build()", fails="lowercase plugin id")
        self.assertEqual(self.index.read_bytes(), original)

    def test_refuse_hand_edited_generated_c_and_keep_stable_source_hashes(self):
        source = self.index.parent / "art.c"
        edited = source.read_bytes() + b"// user edit"
        source.write_bytes(edited)
        self.convert("Game().build()", fails="Preserve edits")
        self.assertEqual(source.read_bytes(), edited)

    def test_deterministic_order_and_transitive_dependencies(self):
        self.plugin("wind", requires=["cloud"], order=-10)
        self.plugin("cloud", order=10)
        self.plugin("bird", order=-5)
        first = self.convert("Game().use('wind').use('bird').build()")
        self.assertEqual(first["game"]["plugins"], ["cloud", "wind", "bird"])
        second = self.convert("Game().use('bird').use('wind').build()")
        self.assertEqual(first["outputs"], second["outputs"])
        self.assertEqual(first["inputs"]["assets/plugins.lock.json"], second["inputs"]["assets/plugins.lock.json"])

    def test_gameplay_auto_selects_required_plugins_and_counts_spawn_storage(self):
        game = """g=Game()
g.room('cliff',['@.*.E..E.D'])
g.player(at='@',controller='platformer').ability('dash')
g.enemy('bee',at='E')
g.pickup('seed',at='*')
g.door('gate',requires={'seed':1}, at='D')
g.build()"""
        first = self.convert(game)
        self.assertIn("encounters", first["game"]["plugins"])
        self.assertEqual(first["game"]["groups"], {"actors": 5})
        self.assertEqual(first["game"]["fields"], ["seed"])
        self.assertEqual(first["game"]["rooms"], ["cliff"])
        self.assertEqual(first["outputs"], self.convert()["outputs"])
        self.convert(game.replace("at='E'", "at='K'").replace("E", "."), fails="no spawn")
        self.convert(game.replace("at='D'", "at='D',to='elsewhere'"), fails="missing room")
        self.convert(game.replace("'seed':1", "'seeds':1"), fails="unknown fields")
        self.convert(game.replace("dash", "daash"), fails="Unknown abilities")

    def test_level_diagnostics_and_tile_import(self):
        self.convert("g=Game(); g.room('outside',['a','bb']); g.build()", fails="rectangular")
        self.convert("g=Game(); g.room('outside',['.b']); g.build()", fails="at tile (1,0)")
        self.convert("g=Game(); g.actor('cat',speed=-1); g.build()", fails="speed")
        self.convert("g=Game(); g.enemy('bug',behavior='seek'); g.build()", fails="target")
        self.convert("g=Game(); g.actor('cat',heath=4); g.build()", fails="heath")
        layers = {
            "map.csv": "0,1,2\n1,0,1",
            "map.tmj": json.dumps(dict(layers=[dict(type="tilelayer", width=3, data=[0, 1, 2, 1, 0, 1])])),
            "map.ldtk": json.dumps(dict(levels=[dict(layerInstances=[dict(__cWid=3, intGridCsv=[0, 1, 2, 1, 0, 1])])])),
        }
        outputs = []
        for name, data in layers.items():
            (self.game / name).write_text(data)
            uploaded = self.convert(f"""g=Game()
r=g.world.load('hill','{name}',{{0:'.',1:'#',2:'~'}})
assert not r.reachable((0,0),(2,0))
g.build()""")
            outputs.append(uploaded["outputs"])
        self.assertTrue(all(data == outputs[0] for data in outputs))

    def test_large_repeated_world_shares_one_encoded_region_and_stays_small(self):
        info = self.convert("g=Game();g.room('wide',['.'*1024]*128);g.build()")
        self.assertLess(info["profile"]["mapBytes"], 1100)
        self.assertLess(info["profile"]["estimates"]["wram"], 1500)

    def test_save_layout_and_field_selection_fail_before_replacing_generated_code(self):
        data = self.convert("g=Game(bells=3); g.save.enable(slots=2).blob('flags',768); g.build()")
        self.assertEqual(data["profile"]["save"]["recordBytes"], 7 + 8 + 6 + 768)
        first = self.index.read_bytes()
        for code, expected in [
            ("g=Game(bells=3); g.save.enable(slots=8).blob('flags',768)", "allow"),
            ("g=Game(); g.save.enable(fields=['score'])", "unknown field"),
            ("g=Game(bells=3); g.save.enable(version=1).migrate(1)", "earlier version"),
            ("g=Game(bells=3); g.save.enable(fields=['bells','bells'])", "overlap"),
            ("g=Game(bells=3); g.save.enable(autosave='checkpoint')", "checkpoint"),
        ]:
            with self.subTest(code=code):
                self.convert(code + "; g.build()", fails=expected)
                self.assertEqual(self.index.read_bytes(), first)

    def test_message_layout_checks_the_final_locale_and_exposes_only_needed_hooks(self):
        game = "g=Game(); g.hud('Ready'); g.build()"
        data = self.convert(game)
        self.assertEqual(data["game"]["plugins"], ["interface"])
        self.convert(
            game.replace("g.hud", "g.ui.translate({'Ready':'too long to fit in a row'}); g.hud"), fails="columns"
        )
        self.convert("g=Game();g.hud('more {points:7}');g.build()", fails="1–6 columns")

    def test_bad_rpg_data_fails_during_conversion(self):
        for code, message in [
            ("g.inventory.add('leaf').recipe('tea',{'leaf':2})", "Unknown recipe items"),
            ("g.inventory.add('stone',initial=2,maximum=1)", "initial quantity"),
            ("g.inventory.add('leaf',attack=2)", "needs a slot"),
            ("g.inventory.add('tea',heal=5)", "Healing items"),
            ("g.inventory.add('coin').wallet('coin')", "wallet field distinct"),
            ("g.inventory.menu()", "at least one item"),
            ("g.progress.levels([10,10])", "strictly increasing"),
            ("g.achievement('rich',{'money':2})", "Unknown field money"),
            ("g.travel.add('mill')", "Missing travel destination mill"),
            ("g.town.clock(); g.npc('ivy','Tea?',schedule={1:(199,4)})", "would leave"),
            ("g.battle.foe('moth',health=3,pattern=[])", "foe turns"),
        ]:
            with self.subTest(code=code):
                self.convert("g=Game(); " + code + "; g.build()", fails=message)

    def test_detects_native_name_collisions_before_compilation(self):
        for expr, name in [
            ("Game(held=0)", "held"),
            ("Game(delay=0)", "delay"),
            ("Game(mode=1)", "mode"),
            ("Game(hr_frame=1)", "hr_frame"),
            ("Game(**{'while':1})", "while"),
            ("Game(won=1); g.player()", "won"),
            ("Game(choice=1); g.hud('Pick')", "choice"),
        ]:
            with self.subTest(name=name):
                self.convert(f"g={expr}; g.build()", fails=f"{name} is reserved")
        self.convert("Game(won=1,choice=0).build()")  # inactive systems reserve no fields

    def test_sequence_reports_unknown_and_concurrent_targets(self):
        self.convert("g=Game(); g.sequence('s',('say','hi'));g.build()", fails="define dialogue hi")
        self.convert("g=Game(); g.sequence('s',('walk','p',4,6,10));g.build()", fails="unknown actor p")
        self.convert(
            "g=Game(); g.sequence('s',('parallel',('pan',4,6,10),('pan',0,4,20)));g.build()",
            fails="multiple moves for camera",
        )

    def test_procedural_chambers_are_reproducible_and_connected(self):
        info = self.convert("""g=Game(seed=19)
for seed in range(1,401):
    test=Game(seed=seed)
    room=test.world.dungeon('crypt', extras='kG')
    assert all(room.reachable('@',target) for target in 'kGD'), seed
    assert not room.reachable((-1,0),(0,0))
    assert not room.reachable((0,0),(0,0))
    assert room.rows==Game(seed=seed).world.dungeon('crypt',extras='kG').rows
r=g.world.dungeon('crypt',extras='k')
g.player(at='@',controller='grid')
g.pickup('key',at='k')
g.door('exit',at='D',requires={'key':1})
g.world.strict=True
g.build()""")
        self.assertEqual(info["profile"]["levels"], [])
        self.convert("Game().world.dungeon('tiny',8,6,rooms=3)", fails="at least 5x5")

    def test_level_review_reports_precise_risks_and_allows_custom_mechanics(self):
        base = """g=Game(key=0)
g.room('grove',['@.#*D'])
g.room('bay',['@....'])
g.player(at='@')
g.pickup('pearl',at='*')
g.door('lock',at='D',requires={'key':1},to='bay')
"""
        data = self.convert(base + "g.build()")
        risks = {item["code"] for item in data["profile"]["levels"]}
        self.assertTrue({"missing_key", "no_entry", "no_exit", "blocked_goal"} <= risks)
        self.convert(base + "g.world.strict=True;g.build()", fails="grove blocked_goal")
        self.convert(base.replace("to='bay'", "to='bay',destination=(39,0)") + "g.build()", fails="outside bay")
        self.convert("g=Game();g.room('pit',['#']);g.player();g.world.strict=True;g.build()", fails="solid_start")
        self.convert(
            """g=Game()
g.room("drop",["."*19+"D","."*18+"##"]+["."*20]*8+["@"+"."*19,"##"+"."*18])
g.player(at="@",controller="platformer")
g.door("top",at="D")
g.world.strict=True
g.build()""",
            fails="jump_gap",
        )

    def test_composed_layout_and_imported_prefabs_resolve_named_terrain(self):
        doc = {"rooms": [{"name": "inn", "rows": ["@G."], "actors": [{"type": "guest", "at": "G"}]}]}
        (self.game / "lodging.json").write_text(json.dumps(doc))
        info = self.convert("""g=Game(seed=20)
yard=g.world.layout(20,18).rect(1,1,8,6,'#',outline=True).stamp(4,6,['.'])
yard.road((4,6),(12,12),'r').scatter('f',chance=8).stamp(10,8,['@'])
g.terrain('f',['...2....']*8,name='fern')
g.world.connected('r',['11111111']*8)
g.room('yard',yard)
g.prefab('guest')
g.world.import_rooms('lodging.json')
g.player(at='@')
g.build()""")
        self.assertEqual(info["game"]["rooms"], ["yard", "inn"])
        header = (self.index.parent / "game_runtime.h").read_text()
        self.assertIn("#define TERRAIN_fern ", header)
        self.assertIn("#define TILE_terrain102 ", header)

    def test_picture_fit_keeps_protected_colors_and_reports_lost_detail(self):
        info = self.convert("""from PIL import Image
from hermretro.graphics.quantize import convert
im=Image.new("RGB",(16,8))
for y in range(8):
    for x in range(16):
        im.putpixel((x,y),((x%2)*120,(x%3)*56,y*32))
im.putpixel((5,0),(255,0,0))
protected="ff0000 00ff00 0000ff ffffff"
g=Game()
result=convert(im,slots=1,protect=protected,dither=True)
assert result.preview.getpixel((5,0))==(255,0,0)
assert len(set(result.palettes[0]))==4
assert result.preview.tobytes()==convert(im,slots=1,protect=protected,dither=True).preview.tobytes()
room=g.background("roof",im,markers=["@#"],materials={"#":"solid"},slots=1,protect=protected,proof="compare.png")
assert not room.reachable("@","#")
with Image.open("compare.png") as proof:
    assert proof.size==(32,8) and proof.crop((0,0,16,8)).tobytes()==im.tobytes()
poses=g.art.sheet("tiles",im)
assert poses==["tiles_0","tiles_1"]
g.build()""")
        report = info["profile"]["artwork"]["roof"]
        self.assertGreater(report["lostEdges"], 0)
        self.assertIn("edges collapsed", info["profile"]["warnings"][0])
        self.assertEqual(info, self.convert())

    def test_picture_constraints_fail_during_conversion(self):
        image = "from PIL import Image\nim=Image.new('RGB',(16,8))\n"
        for code, error in [
            ("Game().background('room',im,markers=['@'])", "one marker"),
            ("Game().background('room',im.resize((15,8)))", "8-pixel multiples"),
            ("Game().background('room',im,slots=0)", "palette groups"),
            ("Game().background('room',im,protect=[(300,0,1)])", "RGB triples"),
            ("Game().art.sheet('jog',im,width=5)", "does not divide"),
            ("Game().illustration('face',im)", "160 by 144"),
            ("Game(target='compatible').illustration('face',im)", "need target='gbc'"),
        ]:
            with self.subTest(code=code):
                self.convert(image + code, fails=error)

    def test_effects_validate_costs_targets_and_timing(self):
        for code, error in [
            ("g.lighting.fade('unknown')", "Define lights"),
            ("g.lighting.tint('light','ffffff',strength=12)", "tint strength"),
            ("g.trail()", "trail needs a player"),
            ("g.weather('rain',count=30);g.weather('snow',count=12)", "weather.sprites"),
            ("g.burst('smoke',0,0,count=10)", "slots=10"),
            ("g.burst('sparks',2,2,duration=0)", "particle duration"),
            ("g.animated_tile('boo',[['1']]*2)", "8x8 pixels"),
            ("g=Game(target='compatible');g.flash()", "does not support compatible"),
        ]:
            with self.subTest(code=code):
                self.convert("g=Game();" + code + ";g.build()", fails=error)

    def test_raster_preflights_display_memory_and_interrupt_owners(self):
        for setup, error in [
            ("g.band(0,['...'])", "repeats across"),
            ("g.band(16,['.']*2);g.band(8,['.']*2)", "overlaps another"),
            ("g.band(8,['c'])", "backdrop symbol"),
            ("g.band(8,['.']);g.use('illustration')", "both own lcd.stat"),
            ("g.band(0,['.']*18);g.hud('SCORE', row=15)", "of 32 rows"),
        ]:
            with self.subTest(setup=setup):
                self.convert(f"g=Game();{setup};g.build()", fails=error)

    def test_dry_conversion_breaks_down_costs_without_publishing_or_mutating_the_game(self):
        info = self.convert("""from pathlib import Path
g=Game()
g.room("city",["E"*11 + "."*39 + "E"*7])
g.actor("bat",at="E")
before=Path("src/baked/index.json").read_bytes()
report=g.inspect()
assert g.actors.records==[] and not g.art.poses
assert report==g.inspect()
assert Path("src/baked/index.json").read_bytes()==before
assert report["profile"]==g.build()""")
        profile = info["profile"]
        self.assertEqual(profile["rooms"]["city"]["linePeak"], 11)
        self.assertEqual(profile["rooms"]["city"]["pieces"], 18)
        self.assertIn("11 bat", profile["warnings"][0])
        self.assertEqual(sum(cost.get("wram", 0) for cost in profile["systems"].values()), profile["estimates"]["wram"])

    def test_audio_reports_exact_grid_and_costs_with_zero_driver_in_silent_projects(self):
        self.assertEqual(self.convert("Game().build()")["profile"]["audio"], {})
        self.assertFalse(any(self.index.parent.glob("*audio*")))
        info = self.convert("""g = Game()
g.audio.reserve("p1")
g.audio.score('''song test bpm 300 step 1/4 bar 4
[p]
p1: a4 ...
play: p | p*3''')
g.sfx("buzz","15>8 10 v5-1",priority=12)
g.audio.vary("buzz","quiet",volume=-1,length=0.5)
g.audio.sample("blip",bytes(range(256)))
g.build()""")["profile"]
        sounds = info["audio"]
        self.assertEqual(sounds["song_test"]["frames"], 192)
        self.assertEqual(sounds["song_test"]["loop"], 48)
        self.assertEqual(sounds["sfx_quiet"]["frames"], 5)
        self.assertEqual(sounds["sfx_quiet"]["priority"], 12)
        self.assertEqual(sounds["sfx_blip"]["frames"], 8)
        self.assertEqual(info["estimates"]["audio_channels"], 3)
        self.assertIn("reserved channels", info["warnings"][0])

    def test_audio_rejects_invalid_voices_and_missing_cues_during_conversion(self):
        for code, reason in [
            ('g.audio.play("intro")', "Define tracks"),
            ('g.sfx("hit")', "Define effects"),
            ('g.audio.score("sfx buzz x = 3 5")', "priority"),
            ('g.sfx("hit", "a4 15", channel="n")', "noise channel"),
            ('g.sfx("chirp", "a4 0")', "positive duration"),
            ('g.audio.sample("short",b"")', "unsigned"),
            ('g.audio.on_beat("++score")', "need a score"),
            ('g.audio.score("song tone bpm 300\\n[p]\\np1: a4 ...\\nplay: p"); g.audio.cue("tone")', "use once"),
            ('g.audio.score("song tone bpm 500")', "bpm 10"),
            ('g.audio.score("song tone\\n[p]\\np1: a4 ...\\nplay: p*999999")', "512 sections"),
        ]:
            with self.subTest(code=code):
                self.convert(f"g = Game()\n{code}\ng.build()", fails=reason)

    def test_debug_view_preflight_checks_room_actor_and_point_selectors(self):
        for code, reason in [
            ('g.debug("route",actors=[0])', "placement"),
            ('g.room("a"); g.room("b"); g.debug("route")', "expected room"),
            ('g.debug("route",read="score")', "list of selectors"),
            ('g.debug("route",tiles=[(160,12)])', "screen x"),
            ('g.player(at=(8,8)); g.debug("route",actors=["player",0])', "only once"),
            ('g.player(at=(8,8)); g.debug("route",actors=[99])', "actor slot"),
            ('g.idle("score"); g.debug("idle")', "fixed route"),
        ]:
            with self.subTest(code=code):
                self.convert(f'g = Game(score=0)\ng.check("route","-:10",score=0)\n{code}\ng.build()', fails=reason)
