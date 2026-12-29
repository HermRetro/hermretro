import json

from .fixture import PortableGame


class World(PortableGame):
    def test_empty_row_index_is_bounded_and_charged_once_per_room(self):
        room = """g=Game()
g.room("lower",["."*20]*127+["#"*20])
g.room("upper",["#"*20]+["."*20]*height)
"""

        def compile_size(height, check):
            request = 'g.world.clear("lower",0,0,16,16)\n' if check else ""
            info = self.convert(f"height={height}\n" + room + request + "g.build()")
            compiled = self.index.parent / "game_clearance.h"
            self.assertEqual(compiled.exists(), check and height == 127)
            return info["profile"]["mapBytes"]

        # Two offsets and 256 rows. The next row would exceed the small-world budget.
        self.assertEqual(compile_size(127, True) - compile_size(127, False), 258)
        self.assertEqual(compile_size(128, True), compile_size(128, False))

    def test_empty_row_index_skips_rooms_without_a_clear_span(self):
        self.convert("""g=Game()
g.room("steps", ["#"+19*".", "."*20]*9)
g.world.clear("steps",0,0,16,16)
g.build()
""")
        self.assertFalse((self.index.parent / "game_clearance.h").exists())

    def test_paths_obey_only_newly_crossed_faces_and_find_the_open_approach(self):
        self.convert("""
g=Game()
for mark,kind in zip("LRCS",("wall_left","wall_right","ceiling","solid")):
    g.terrain(mark,["11111111"]*8,kind)
for mark in "LR":
    r=g.room("side"+mark,["."+mark+"."])
    assert r.reachable((0,0),(2,0))==(mark=="R")
    assert r.reachable((2,0),(0,0))==(mark=="L")
    assert r.reachable((1,0),(2,0)) and r.reachable((1,0),(0,0))
for mark,down in (("C",True),("=",False)):
    r=g.room("up" if down else "down",[".",mark,"."])
    assert r.reachable((0,0),(0,2))==down and r.reachable((0,2),(0,0))!=down
r=g.room("turn",[".L.","..."])
assert r.path((0,0),(2,0))==["down","right","up","right"]
assert not r.reachable((0,0),(2,0),body=(8,16))
assert r.reachable((2,0),(0,0),body=(8,16))
r=g.room("wall",[".S."])
assert not r.reachable((0,0),(2,0))
assert r.reachable((0,0),(2,0),blocked="#")
r=g.room("paint",["..."])
r.layer("sides",[".w."],role="collision",materials={"w":"wall_left"})
assert not r.reachable((0,0),(2,0))
assert r.reachable((2,0),(0,0))
g.build()""")

    def test_destination_box_requires_a_known_room_and_pixel_extents(self):
        code = 'g=Game();g.room("port");'
        for args, reason in [
            ('"missing",0,0,8,16', "Choose a room"),
            ('"port",1,2,0,16', "box width"),
            ('"port",1,2,8,256', "box height"),
            ('"port","",2,8,16', "coordinate"),
            ('"port",1,32768,8,16', "coordinate"),
        ]:
            self.convert(code + f"g.world.clear({args})", fails=reason)
        self.convert(
            code
            + 'assert g.world.clear("port","hero.x",2,8,16)=="hr_room_clear(ROOM_port,(hero.x),(2),8,16)";g.build()'
        )

    def test_long_grid_move_catches_a_face_between_endpoints(self):
        code = """g=Game()
g.terrain("X",["11111111"]*8,"wall_left")
r=g.room("bank",[".X.."])
g.player(at=(0,0),controller="grid",grid=24)
assert r.inputs((3,0),(0,0)).startswith("left:")
r.inputs((0,0),(3,0))
g.build()"""
        self.convert(code, fails="no open path")
        self.convert(code.replace(".X..", "X..."))

    def test_shallow_ramps_require_one_orientation_and_one_half(self):
        for kind in ("half_low", "half_high rise fall", "half_low half_high fall"):
            self.convert(f'g=Game();g.terrain("s",["11111111"]*8,{kind!r})', fails="exactly one")
        self.convert("g=Game();g.room('floor',['..#']);g.build()")
        self.assertNotIn("hr_shapes", (self.index.parent / "game_terrain.c").read_text())

    def test_a_second_room_suggests_the_existing_player_and_the_actual_destination(self):
        prefix = """g=Game()
g.room("dock")
loft=g.room("loft")
g.player("moth",room="dock",at=(16,32))
"""
        hint = "g.spawn('moth', room='loft', at=(x,y))"
        for extra in ["", 'g.player("moth",room=loft)', 'g.player("pilot",room="loft")']:
            with self.subTest(extra=extra):
                self.convert(prefix + extra + "\ng.build()", fails=hint)
        self.convert(prefix + "x,y=32,16\n" + hint + "\ng.build()")

    def test_stationary_title_may_fill_the_room_but_partial_solid_starts_are_reported(self):
        game = "g=Game();g.room('title',[ROW],controller='none');g.player();g.world.strict=True;g.build()"
        self.convert(game.replace("ROW", "'##'"))
        self.convert(game.replace("ROW", "'#.'"), fails="solid_start")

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

    def test_path_review_allows_open_gates_but_keeps_start_and_solid_wall_checks(self):
        game = """g=Game()
g.room("channel", ["@...D"])
g.player(at="@")
g.door("bloom",at="D")
g.puzzle.signal("power","held & J_A")
g.puzzle.gate("arch","power",at=(1,0),size=(2,1))
g.world.strict=True
g.build()"""
        self.assertEqual(self.convert(game)["profile"]["levels"], [])
        self.convert(game.replace("@...D", "@..#D"), fails="blocked_goal")
        self.convert(
            game.replace('g.player(at="@")', "g.player(at=(8,0))").replace("@...D", "....D"), fails="solid_start"
        )
        wall = game.replace("g.room", 'g.terrain("s",["11111111"]*8,"solid")\ng.room')
        self.convert(wall.replace("size=(2,1)", 'size=(2,1),opened="s"'), fails="blocked_goal")

    def test_scripted_lock_and_finale_keep_the_placed_key_and_path_checks(self):
        game = """g=Game(key=0,ready=0)
g.room("start",["@kD"])
g.room("arena",[".@."],ending=True)
g.player(at="@")
g.pickup("key",at="k")
g.door("gate",to="arena",destination=(0,0),at="D",requires={"key":1},when="ready || won",block=True)
g.world.strict=True
g.build()"""
        self.assertEqual(self.convert(game)["profile"]["levels"], [])
        for before, after, problem in [
            ("ending=True", "ending=False", "no_exit"),
            ("ending=True", "ending=1", "ending must be"),
            ('"key":1', '"key":2', "missing_key"),
            ('"ready || won"', '" "', "needs a C condition"),
            ('{"key":1}', '"key"', "mapping of fields"),
            ('".@."', '"#@."', "solid_door"),
        ]:
            with self.subTest(after=after):
                self.convert(game.replace(before, after), fails=problem)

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

    def test_simulation_bounds_and_material_legend(self):
        for code, reason in [
            ('g.simulate(sand="s")', "simulation area"),
            ('g.simulate(area=(0,0,4,4), wire="w")', "wire, live and source"),
            ('g.simulate(area=(0,0,4,4), sand="s", water="s")', "different map symbol"),
            ('g.simulate(area=(0,0,4,4), sand="s"); g.use("world",changes=12)', "Allow 16"),
            ('g.simulate(area=(0,0,4,4), lava="!")', "Unknown materials"),
            ('g.simulate(area=(0,0,4,4), fire="f"); g.use("materials",writes=4)', "at least five"),
        ]:
            with self.subTest(code=code):
                self.convert(f'g=Game()\ng.room("tank")\n{code}\ng.build()', fails=reason)

    def test_signal_graph_and_gate_reservations(self):
        start = 'g=Game()\ng.room("hall")\n'
        ok = '''g.puzzle.connect("hide","clear", how="not")
g.puzzle.signal("clear","held & J_A")
g.puzzle.gate("east","hide",at=(1,1),size=(5,4))
g.simulate(area=(4,2,5,4),sand="s")
'''
        self.convert(start + ok + "g.build()")
        header = (self.index.parent / "game_runtime.h").read_text()
        self.assertIn("hrp_world_changes (34)", header)
        for code, reason in [
            ('g.puzzle.connect("hot","cold");g.puzzle.connect("cold","hot")', "Puzzle cycle"),
            ('g.puzzle.connect("open","missing")', "Unknown puzzle signal"),
            ('g.puzzle.plate("pad",at=(0,0),roles="bogus")', "plate roles"),
            ('g.puzzle.switch("lever",at=(2,2))', "Add a player"),
            (ok + 'g.puzzle.gate("other","hide",at=(0,0),size=(2,2))', "overlaps east"),
            (ok + 'g.use("world",changes=33)', "Allow 34"),
            (ok + 'g.puzzle.gate("west","high",at=(0,0))', "no puzzle signal high"),
        ]:
            with self.subTest(code=code):
                self.convert(start + code + '\ng.build()', fails=reason)

    def test_overlay_keeps_painted_terrain_and_bare_spawns(self):
        source = """g=Game()
r=g.room("vault",["s..D"])
r.overlay=["@..D"]
g.terrain("s","11111111 "*8)
g.player(at="@")
g.door("gate",at="D")
g.build()"""
        self.assertEqual(self.convert(source)["profile"]["levels"], [])
        locked = source.replace("g.build()", 'g.terrain("D","22222222 "*8,"solid");g.build()')
        self.assertEqual(self.convert(locked)["profile"]["levels"][0]["code"], "blocked_goal")
        self.convert(source.replace("s..D", "s..Z"), fails="at tile (3,0)")

    def test_grid_routes_use_the_room_controller_and_validate_turns(self):
        source = """g=Game()
a=g.room("square",["@...D"],controller="grid")
b=g.room("plain",["@...D"])
g.player(at="@",speed=3,grid=16,grid_delay=10,turn_buffer=2)
g.door("gate",at="D")
assert a.inputs("@","D")=="right:16"
assert a.inputs("@","D",speed=4)=="right:14"
assert b.inputs("@","D",speed=4)=="right:8"
g.build()"""
        self.convert(source)
        self.convert(source.replace("@...D", "@D"), fails="whole 16-pixel steps")
        self.convert(source.replace("turn_buffer=2", "turn_buffer=33"), fails="turn_buffer")
        self.convert('g=Game();g.player(grid_delay=5);g.build()', fails="with a grid controller")

    def test_path_is_complete_if_the_goal_is_the_last_allowed_cell(self):
        self.convert("""from hermretro.world.paths import flood
rows=["..",".."]
seen,complete=flood(rows,(0,0),"#",goal=(1,0),limit=2)
assert complete and seen[1,0]==((0,0),"right")
assert not flood(rows,(0,0),"#",goal=(1,1),limit=2)[1]
assert not flood(rows,(0,0),"#",limit=2)[1]
g=Game()
g.build()""")

    def test_off_tile_turns_sweep_the_entire_body_and_cannot_jump_walls(self):
        source = """g=Game()
r=g.room("turn",["@.#.","....","....","...D"])
g.player(at="@",controller="grid",grid=12,speed=2)
g.door("gate",at="D")
assert r.inputs("@","D")=="down:6 right:12 down:6"
g.build()"""
        self.convert(source)
        self.convert(source.replace('"....","...."', '"####","...."'), fails="no open path")
        self.convert(
            'g=Game();r=g.room("bank",["@#.D"]);g.player(at="@",controller="grid",grid=24);r.inputs("@","D")',
            fails="no open path",
        )

    def test_inputs_use_the_body_of_the_player_placed_in_each_room(self):
        code = """g=Game()
a=g.room("canoe",["@....D","..#..."])
b=g.room("walk",["@....D","..#..."])
g.sprite("raft",["1"*8]*9)
p=g.prefab("rider",controller="grid",sprite="raft")
a.spawn(p,at="@")
b.spawn(p,at="@",height=8)
g.door("gate",at="D")
assert a.inputs("@","D",body=(8,8))==b.inputs("@","D")=="right:20"
g.build()"""
        self.convert(code)
        self.convert(code.replace("body=(8,8)", "body=None"), fails="canoe: no open path")

    def test_paths_and_advice_use_the_entire_player_body(self):
        source = """g=Game()
r=g.room("ice",["...#...","@....D.","...#...","...#..."])
assert r.reachable("@","D")
assert not r.reachable("@","D",body=(8,9))
assert r.inputs("@","D",body=(16,8)) == "right:20"
g.player(at="@",width=9,height=12)
g.door("exit",at="D")
g.build()"""
        issue = self.convert(source)["profile"]["levels"][0]
        self.assertEqual(issue["code"], "blocked_goal")
        self.assertIn("9x12px", issue["message"])
        self.convert(source.replace("body=(16,8)", "body=(0,8)"), fails="body size")

    def test_just_short_of_a_one_way_ledge_is_advice_even_in_strict_mode(self):
        base = """g=Game()
g.room("roof",["........","....====","........","........",".@......","====...."])
g.player(at="@",controller="platformer",jump_height=30)
g.world.strict=True
g.build()"""
        issue = self.convert(base)["profile"]["levels"][0]
        self.assertTrue(issue["advisory"])
        self.assertEqual(issue["code"], "near_ledge")
        self.assertIn("falls 2px short", issue["message"])
        self.assertEqual(self.convert(base.replace("height=30", "height=32"))["profile"]["levels"], [])

    def test_strip_path_search_matches_full_footprints_across_random_layouts(self):
        self.convert("""from hermretro.world.paths import flood
from random import Random
random = Random(429)
for seed in range(100):
    w,h=random.randint(1,4),random.randint(1,4)
    rows=["".join(random.choices(".#",weights=[9,1],k=16)) for _ in range(12)]
    clean=[[any("#" in r[x:x+w] for r in rows[y:y+h]) for x in range(17-w)] for y in range(13-h)]
    start=random.randrange(17-w),random.randrange(13-h)
    narrow,_=flood(clean,start,{True})
    wide,_=flood(rows,start,{"#"},body=(8*w-3,8*h-1))
    assert narrow==wide, (seed,w,h)
g=Game()
g.build()""")

    def test_push_undo_checks_gameplay_bindings_and_capacity_before_build(self):
        start = '''g=Game(bags=0)
g.room("yard",[".@C...."])
p=g.player(at="@",controller="grid")
g.crate(at="C")
'''
        self.convert(start + 'g.puzzle.undo();g.build()', fails="ability")
        start += 'p.ability("push")\n'
        for code, reason in [
            ('g.puzzle.undo(fields="bags")', "list of game field"),
            ('g.puzzle.undo(fields=["bags", "bags"])', "once"),
            ('g.puzzle.undo(fields=["sacks"])', "missing game field"),
            ('g.puzzle.undo(steps=0)', "steps"),
            ('g.puzzle.undo();g.pause(button="b")', "separate"),
            ('g.puzzle.undo();g.rewind(button="b")', "separate"),
            ('g.puzzle.undo();p.ability("carry")', "rewind"),
            ('g.puzzle.undo();p.movement(grid=16)', "16x16"),
        ]:
            with self.subTest(code=code):
                self.convert(start + code + '\ng.build()', fails=reason)
