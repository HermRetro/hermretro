import json

from .fixture import PortableGame


class World(PortableGame):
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
