"""Authoring-side resource views and atomic, checked batches of edits."""

from .fixture import PortableGame


class Resources(PortableGame):
    def test_zone_and_pointer_targets_link_rooms_checks_actors_and_native_fields(self):
        self.convert("""
g=Game(visits=0)
g.room("port",["......P............."]+["."*20]*17)
g.pointer(at=(44,44))
g.zone("view","++visits",camera=True,at=(24,0),size=(80,64))
g.actor("bird",at=(44,44))
g.hotspot("pick","++visits",actor="bird")
g.hotspot("pole","++visits",at="P",size=(4,8))
g.test("look","-:4").expect(zone="view",focus="pick")
area=g.review("zone:view")
assert area["at"]==[24,0] and area["size"]==[80,64] and area["role"]=="camera",area
assert area["usedBy"]==["check:look","room:port"] and "field:visits" in area["mentions"],area
bird=g.review("hotspot:pick")
assert "actor:bird" in bird["uses"] and "check:look" in bird["usedBy"],bird
assert g.review("hotspot:pole")["at"]==[48,0]
g.build()""")

    def test_review_and_preview_keep_region_order_geometry_and_actor_links(self):
        self.convert("""g=Game(taps=0)
g.room("port",["....P..............."]+["."*20]*17)
g.room("town")
g.pointer(at=(32,0))
g.spawn("player",at=(8,8),room="town")
g.actor("bird",at=(24,0))
g.zone("z","++taps",at=(0,0),size=(40,8))
g.zone("a","++taps",at="P",size=(16,8))
g.zone("near","++taps",at=(48,0),size=(8,8))
g.zone("elsewhere","++taps",at=(32,0),size=(8,8),room="town")
g.hotspot("wing","++taps",actor="bird")
g.hotspot("z","++taps",at="P")
g.hotspot("a","++taps",at=(32,0))
g.studio_ids={"zone:a":"trigger:shop"}
g.test("click","-:4").expect(focus="z")
zone=g.review("zone:a")
assert zone["overlaps"]==[dict(id="zone:z",first="zone:z",bounds=[32,0,8,8])],zone
assert g.review("hotspot:a")["overlaps"][0]["first"]=="hotspot:z"
assert g.review("hotspot:wing")["overlaps"]==[]
edits={"room:port":{"cells":[(4,0,"P.",".P")]},"zone:z":{"size":(24,8)},
       "hotspot:a":{"priority":3,"at":(39,0),"size":(9,8)},"hotspot:wing":{"priority":1}}
report=g.revise(edits,preview=True)
assert report["regions"]["zone:a"]==[dict(at=[x,0],size=[16,8]) for x in (32,40)],report
assert "check:click" in report["affected"] and "hotspot:z" in report["affected"],report
assert report["regions"]["hotspot:wing"]==[dict(priority=0),dict(priority=1)],report
assert set(report["regions"])=={"zone:z","zone:a","hotspot:z","hotspot:a","hotspot:wing"}
copy=g.revise(edits,revision=zone["revision"])
assert copy.review()["revision"]==report["result"]
assert copy.review("zone:a")["studioId"]=="trigger:shop"
assert copy.review("zone:a")["overlaps"]==[dict(id="zone:near",first="zone:a",bounds=[48,0,8,8])]
assert copy.review("hotspot:z")["overlaps"]==[dict(id="hotspot:a",first="hotspot:a",bounds=[40,0,8,8])]
assert g.review("zone:a")==zone
for edit,why in [
    ({"hotspot:wing":{"at":"P"}},"actor:bird"),({"hotspot:a":{"priority":256}},"priority"),
    ({"zone:z":{"at":(144,0)}},"z x"),({"zone:z":{"size":None}},"pair"),
    ({"zone:z":{"priority":2}},"unknown edits"),({"zone:missing":{"at":"P"}},"Unknown authored"),
]:
    try:
        g.revise(edit)
    except ValueError as exc:
        assert why in str(exc),exc
    else:
        raise AssertionError(edit)
copy.build()""")

    def test_region_labels_materials_and_reachability_from_an_arbitrary_start(self):
        info = self.convert("""g=Game()
r=g.room("bay",["@..#..D","...#..."])
g.player(at="@")
g.door("gate",at="D")
view=g.review("room:bay",region=(2,0,2,1))
assert view["static"]["targets"]==[["gate",48,0,False]]
assert view["static"]["reachable"]==6
region=view["region"]
assert region["legend"][region["rows"][0][1]]["material"]==["solid"]
assert g.review("room:bay",start=(5,1))["static"]["targets"][0][-1]
assert "room:bay" in g.review("actor:gate")["usedBy"]
assert "terrain:u35" in view["uses"]
assert g.review("actor:")["resources"]==["actor:gate","actor:player"]
assert g.review()["revision"]==view["revision"]
g.build()""")
        self.assertIn("room:bay", info["resources"]["items"])

    def test_preview_changes_one_surface_only_and_propagates_intentional_palette_swaps(self):
        self.convert("""g=Game()
g.tile("floor", ["1"*8]*8)
g.tile("wall", ["1"*8]*8)
g.sprite("ship",["12221111"]*8)
g.art.swap("red","ship","102020 100000 ff2200 ffffee")
g.terrain("f","floor")
g.terrain("z","wall")
g.room("yard",["fzfz....","........"])
g.player(sprite="ship")
g.check("ready","-:6",hero={"x":0})
changes={"tile:floor":{"pixels":["21111111"]*8},"sprite:ship":{"pixels":["22221111"]*8},"actor:player":{"speed":4}}
view=g.revise(changes,preview=True)
assert view["rooms"]["yard"]["pixels"]=={"count":16,"bounds":[0,0,17,8]}
assert "tile:wall" not in view["affected"] and "check:ready" in view["affected"]
assert view["sprites"]["red"]==view["sprites"]["ship"]=={"count":8,"bounds":[0,0,1,8]}
assert g.review()["revision"]==view["revision"]
copy=g.revise(changes,revision=view["revision"])
assert copy.review()["revision"]==view["result"]
assert g.world.terrain["f"]==g.world.terrain["z"] and copy.world.terrain["f"]!=copy.world.terrain["z"]
assert copy.inspect()["profile"]["estimates"]["sprite_tiles"]==1
copy.build()""")

    def test_batch_preconditions_catch_stale_maps_missing_resources_and_invalidated_references(self):
        self.convert("""from pathlib import Path
g=Game(coins=0)
g.room("grove",["@..G"])
g.player(at="@")
g.door("gate",at="G")
g.build()
committed=Path("src/baked/index.json")
before=committed.read_bytes()
id=g.review()["revision"]
for change,reason in [
    ({"cells":[(0,0,"X",".")]},"stale edit"),
    ({"cells":[(0,0,"@.","@."),(1,0,".","#")]},"overlapping"),
    ({"cells":[(3,0,"G",".")]},"no spawn"),
    ({"cells":[(2,0,"..","a")]},"equal nonempty"),
    ({"cells":[(1,0,".","Q")]},"terrain or spawn"),
    ({"extra":1},"unknown edits")]:
    try:
        g.revise({"field:coins":{"initial":7},"room:grove":change},revision=id)
    except ValueError as exc:
        assert reason in str(exc),str(exc)
    else:
        raise AssertionError(change)
    assert g.fields["coins"]==0 and g.review()["revision"]==id and committed.read_bytes()==before
g.on("pressed & J_B","++coins")
try:
    g.revise({"field:coins":{"initial":9}},revision=id)
except ValueError as exc:
    assert "Stale" in str(exc)
else:
    raise AssertionError("guard ignored a changed native action")
assert committed.read_bytes()==before
g.build()""")

    def test_marker_patch_moves_a_single_spawn_and_material_patch_keeps_artwork(self):
        self.convert("""g=Game()
r=g.room("dock",[".....","....."])
r.layer("characters",["@..k.","....."],role="markers")
r.layer("wall",[".....","....."],role="collision")
g.player(at="@")
g.pickup("key",at="k")
changes={"layer:dock/characters":{"cells":[(2,0,".k","k.")]},
         "layer:dock/wall":{"cells":[(4,1,".","#")]}}
change=g.revise(changes,preview=True)["rooms"]["dock"]
assert change["materialCells"]=={"count":1,"bounds":[4,1,1,1]} and "pixels" not in change
assert change["changedSlots"]==1
h=g.revise(changes)
assert r.point("k")== (3,0) and h.world.rooms[0].point("k")== (2,0)
h.build()""")

    def test_update_all_256_background_tiles_without_reserving_a_scratch_slot(self):
        self.convert("""g=Game()
for i in range(1,256):
    g.tile("p"+str(i),[format(i,"08b")]*8)
assert len(g.art.tiles)==256
h=g.revise({"tile:p50":{"pixels":["22222222"]*8}})
assert len(h.art.tiles)==256 and h.art.tiles[50]!=g.art.tiles[50]
h.build()""")

    def test_bad_tuning_is_rejected_and_explicit_spawn_overrides_still_win(self):
        self.convert("""g=Game()
g.room("port")
g.prefab("pod",health=2)
g.spawn("pod",at=(8,8))
g.spawn("pod",at=(40,8),health=5)
g.dialogue("offer","A",speed=1)
g.states("scene","idle wait go")
g2=g.revise({"field:scene":{"initial":"go"},"actor:pod":{"health":3,"hitboxes":[[0,0,6,7]]},
             "dialogue:offer":{"text":"B","speed":0}})
assert g2.fields["scene"]==2 and g2.ui.messages["offer"].text=="B"
assert [entry[2]["health"] for entry in g2.actors.spawns]==[3,5]
assert [entry[2]["health"] for entry in g.actors.spawns]==[2,5]
for edit in ({"actor:pod":{"hitboxes":[[0,0,20,2]]}},{"field:other":{"initial":22}},
    {"actor:pod":{"role":"enemy"}},{"dialogue:offer":{"speed":120}}):
    try:
        g2.revise(edit)
    except ValueError:
        pass
    else:
        raise AssertionError(edit)
g2.build()""")
