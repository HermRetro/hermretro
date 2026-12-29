"""Layered maps retain separate game rules, art, and spawn information."""

import json

from .fixture import PortableGame


class LayeredRoom(PortableGame):
    def test_collision_overrides_materials_in_order_and_marker_layers_stack(self):
        info = self.convert("""g=Game()
g.terrain("f",["1"*8]*8,"ice")
g.terrain("b",["2"*8]*8,"hurt")
r=g.room("yard",["ffff","ffff"])
r.layer("floor",[".b..","...."],role="terrain")
r.layer("paint",["bbbb","bbbb"])
r.layer("gate",[".w..","...."],role="collision",materials={"w":"solid metal"})
r.layer("signs",["@..D","...."],role="markers")
r.layer("loot",["@..k","...."],role="markers")
assert r.material(1,0)==(1|8192) and r.material(1,1)==16
assert r.point("@")== (0,0) and r.point("k")==r.point("D")== (3,0)
assert "down" in r.path("@","D") and not r.reachable("@","D",blocked="wf")
g.player(at="@",controller="grid")
assert "down" in r.inputs("@","D")
g.build()""")
        costs = info["profile"]["rooms"]["yard"]
        self.assertEqual(costs["layers"]["gate"], "collision")
        self.assertEqual(costs["patterns"], 1)

    def test_ldtk_named_level_and_file_based_room_layers_match_handwritten_map(self):
        def grid(name, values):
            return {"__identifier": name, "__cWid": 2, "__cHei": 2, "intGridCsv": values}

        level = {"identifier": "Garden", "layerInstances": [grid("Soil", [1] * 4), grid("Fence", [0, 2, 0, 2])]}
        (self.game / "garden.ldtk").write_text(json.dumps({"levels": [{"identifier": "Elsewhere"}, level]}))
        layers = [dict(name="Fence", role="collision", rows=[".#", ".#"])]
        (self.game / "rooms.json").write_text(
            json.dumps({"rooms": [dict(name="yard", rows=["ff", "ff"], layers=layers)]})
        )
        targets = (
            """r=g.world.load("yard","garden.ldtk",{1:"f"},level="Garden",layer_name="Soil",
layers={"Fence":{"role":"collision","legend":{0:".",2:"#"}}})""",
            'r=g.world.import_rooms("rooms.json")[0]',
            'r=g.room("yard",["ff","ff"]).layer("Fence",[".#",".#"],role="collision")',
        )
        results = []
        for choice in targets:
            info = self.convert(
                'g=Game()\ng.terrain("f",["22..11.."]*8)\n'
                + choice
                + """
assert not r.reachable((0,0),(1,0)) and r.reachable((0,0),(0,1))
g.build()"""
            )
            results.append(info["outputs"])
        self.assertTrue(all(row == results[0] for row in results))

    def test_failures_identify_the_layer_and_leave_previous_bake_usable(self):
        self.convert("g=Game();g.build()")
        baseline = self.index.read_bytes()
        for call, reason in (
            ('r.layer("bad",[".."])', "match the base"),
            ('r.layer("a",["."]).layer("a",["."])', "distinct layer"),
            ('r.layer("a",["."],role="wall")', "choose art"),
            ('r.layer("a",["."],role="markers",priority=True)', "visible layers"),
            ('r.layer("shade",["x"])', "box/shade at tile (0,0)"),
            ('r.layer("floor",["x"],role="collision")', "layer floor"),
            ('r.layer("roof",["f"],ink=4)', "transparent ink"),
            ('r.layer("roof",["f"],ink=0)', "same palette"),
            ('r.material(-1,0)', "outside the room"),
        ):
            with self.subTest(call=call):
                self.convert(
                    'g=Game();r=g.room("box",["."]);g.terrain("f",["01"*4]*8,colors="112233 445566");'
                    + call
                    + ";g.build()",
                    fails=reason,
                )
                self.assertEqual(self.index.read_bytes(), baseline)
        self.convert(
            'g=Game(target="compatible");r=g.room("box",["."]);r.layer("roof",["."],priority=True)', fails="priority"
        )

    def test_layered_layout_belongs_to_the_saved_tile_change_schema(self):
        def save(wall):
            self.convert(f"""g=Game()
r=g.room("yard",["....."])
r.layer("wall",["{wall}"],role="collision")
g.save.enable()
g.build()""")
            return (self.game / "src/baked/game_save.h").read_text()

        self.assertNotEqual(save(".#..."), save("..#.."))

    def test_tiled_transforms_preserve_physics_and_reject_unrepresentable_directions(self):
        def file(data, **options):
            room = dict(type="tilelayer", name="Floor", width=len(data), data=data, **options)
            (self.game / "floor.tmj").write_text(json.dumps({"layers": [room]}))

        prefix = """g=Game()
g.terrain("r",["1111...."]*8,"right fall")
r=g.world.load("lane","floor.tmj",{0:".",1:"r"},layer_name="Floor")
"""
        file([1, 0x80000001])
        self.convert(prefix + "assert r.material(0,0)==1280 and r.material(1,0)==640\ng.build()")
        self.convert(
            prefix.replace("right fall", "wall_left fall half_low")
            + """
from hermretro.world.terrain import mask
assert r.material(1,0)==mask("wall_right rise half_low")
g.build()"""
        )
        file([1, 0x40000001])
        self.convert(prefix + "g.build()", fails="surface direction")
        self.convert(prefix + 'r.layer("barrier",[".#"],role="collision")\ng.build()')
        file([1 | (flip << 29) for flip in range(8)])
        self.convert(
            prefix.replace("right fall", "ledge wall_right ice")
            + """
from hermretro.world.terrain import mask
corners=["ledge wall_right","ceiling wall_left","ceiling wall_right","ledge wall_left",
         "ledge wall_left","ceiling wall_right","ceiling wall_left","ledge wall_right"]
assert [r.material(x,0) for x in range(8)]==[mask(m+" ice") for m in corners]
g.build()"""
        )
        for data, opts, reason in [
            ([1, 2], {}, "add a legend entry for 2"),
            ([-2], {}, "unsigned 32-bit"),
            ([1], {"height": 3}, "expected 3 rows"),
            ([1], {"offsetx": 2}, "offsets"),
            ([1], {"opacity": 0.8}, "opacity"),
        ]:
            with self.subTest(reason=reason):
                file(data, **opts)
                self.convert(prefix + "g.build()", fails=reason)
