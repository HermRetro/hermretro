from .fixture import PortableGame


class Maze(PortableGame):
    def test_all_passages_connect_and_the_only_exit_path_crosses_markers_in_order(self):
        info = self.convert("""from collections import deque
layouts=set()
for seed in range(1,101):
    g=Game(seed=seed)
    r=g.world.maze("vault",via="kXb")
    assert r.rows==Game().world.maze("vault",seed=seed,via="kXb").rows
    layouts.add(tuple(r.rows))
    assert len(r.rows)==18 and all(len(row)==20 for row in r.rows)
    floor={(x,y) for y,row in enumerate(r.rows) for x,c in enumerate(row) if c!="#"}
    assert len(floor)==2*9*8-1 and all(0<x<19 and 0<y<17 for x,y in floor)
    start=r.point("@")
    queue=deque([start])
    distance={start:0}
    edges=0
    while queue:
        x,y=queue.popleft()
        for cell in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
            if cell in floor:
                edges+=1
                if cell not in distance:
                    distance[cell]=distance[x,y]+1
                    queue.append(cell)
    assert floor==distance.keys() and edges==2*(len(floor)-1)
    assert distance[r.point("D")]==max(distance.values())
    for a,b in zip("@kXb","kXbD"):
        assert distance[r.point(a)]+2<=distance[r.point(b)]
    for mark in "kXb":
        assert not r.reachable("@","D",blocked="#"+mark)
assert len(layouts)>1
g.player(at="@",controller="grid")
g.pickup("key",at="k")
g.pickup("bell",at="b")
g.puzzle.signal("power","key")
g.puzzle.gate("shutter","power",at="X")
g.door("exit",at="D",requires={"bell":1})
g.world.strict=True
g.build()""")
        self.assertEqual(info["profile"]["levels"], [])

    def test_custom_markers_and_a_long_passage_use_ordinary_room_data(self):
        self.convert("""g=Game()
r=g.world.maze("tiny",5,5,entrance="S",exit_mark="E",wall="w",floor="f",via="ab")
assert len(r.path("S","E",blocked="w"))==6
assert len(r.path("S","a",blocked="w"))==len(r.path("b","E",blocked="w"))==2
assert set("".join(r.rows))==set("SEwfab")
g=Game()
r=g.world.maze("long",5,2049)
assert len(r.path("@","D"))>2000
assert "via=" in g.describe("api:g.world.maze")["calls"][0]
manual=Game()
manual.room("long",r.rows)
for game in (manual,g):
    game.player(at="@",controller="grid")
    game.door("exit",at="D")
profile=g.build()
assert manual.inspect()["profile"]==profile""")

    def test_invalid_dimensions_markers_and_seed_fail_before_registering_a_room(self):
        self.convert("""g=Game()
for args,reason in [
    (dict(width=4),"maze width"),
    (dict(height=5.5),"maze height"),
    (dict(width=513,height=513),"maze cells"),
    (dict(via="kD"),"distinct"),
    (dict(via="kk"),"distinct"),
    (dict(via=["k"]),"string"),
    (dict(wall="."),"distinct"),
    (dict(floor=".."),"one map symbol"),
    (dict(seed=False),"maze seed"),
    (dict(width=5,height=5,via="abc"),"fits 2 via markers"),
]:
    try:
        g.world.maze("bad",**args)
    except ValueError as exc:
        assert reason in str(exc),str(exc)
    else:
        raise AssertionError(args)
assert not g.world.rooms
g.room("plain")
g.build()""")
