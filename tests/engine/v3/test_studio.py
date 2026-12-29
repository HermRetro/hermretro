"""Preflight, repair and import distributed GB Studio projects through the exported API."""

import json
import stat
import zipfile


from .studio_fixture import IMPORT, SCENE, StudioFixture


class StudioProjects(StudioFixture):
    def test_short_vm_events_use_the_parent_task_and_keep_their_line_map(self):
        self.change("project/variables.gbsres", variables=[dict(id="0", name="points", symbol="var_points")])
        assigned = "VM_SET_CONST 0, 1"
        bodies = [
            "\n".join([assigned] * 16),
            "\n".join([assigned] * 17),
            "VM_INPUT_WAIT 16",
            "VM_IDLE",
            "VM_PUSH_CONST 8\nVM_SET 0, .ARG0\nVM_POP 1",
        ]
        self.change(SCENE, script=[dict(command="EVENT_GBVM_SCRIPT", args=dict(script=body)) for body in bodies])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
g=p.game()
scripts=g.inspect()["game"]
inline=set(scripts["gbvm"])-set(scripts["tasks"])
assert len(inline)==1 and len(scripts["gbvm"])==5,scripts
name=inline.pop()
assert scripts["gbvm"][name]==dict(lines=list(range(1,17)),fields=[p.name("variable","0")])
try:
    g.task(name,("wait",1))
except ValueError as exc:
    assert "Duplicate task" in str(exc)
else:
    raise AssertionError("A new task could hide the inline script's line map")
g.build()"""
        )

    def test_studio_fallbacks_resolve_source_ids_without_repairing_explicit_references(self):
        self.change("project/settings.gbsres", startSceneId="gone", defaultFontId="absent")
        self.change("project/user_settings.gbsres", _resourceType="settings", zoom=75)
        self.change("assets/sprites/marker.png.gbsres", boundsWidth=0, boundsHeight=7)
        scene = self.change(SCENE, _index=5, script=[dict(command="EVENT_TEXT", args={"text": "A"})])
        self.change("project/scenes/earlier/scene.gbsres", **dict(scene, _index=1, id="dock", name="Dock"))
        self.pack()
        self.convert(
            IMPORT
            + """p=StudioProject("assets/source.zip")
r=p.report()
assert r["ready"] and r["start"]=="dock",r
for detail in ("first scene", "first font", "user settings", "collision dimensions"):
    assert any(detail in s for s in r["changes"]),r
g=p.game()
assert g.actors.player_body(g.world.rooms[0])==(16,7)
assert g.world.rooms[0].name==p.name("scene","dock")
g.build()"""
        )
        self.change(SCENE, script=[dict(command="EVENT_TEXT", args={"text": "!F:absent!Lost"})])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert "Missing font reference" in str(p.report()["unsupported"]),p.report()
Game().build()"""
        )

    def test_malformed_defaults_do_not_silently_select_another_asset(self):
        self.convert(
            IMPORT
            + """for field,value,label in [("startSceneId",False,"scene id"),("startSceneId",[],"scene id")]:
    p=StudioProject("source",overrides={"settings":{field:value}})
    assert not p.report()["ready"] and label in str(p.report()["unsupported"]),p.report()
Game().build()"""
        )
        self.change("assets/sprites/marker.png.gbsres", boundsWidth=False)
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert "bounds width" in str(p.report()["unsupported"]),p.report()
Game().build()"""
        )

    def test_all_collision_bytes_preserve_faces_ladders_slopes_and_the_custom_bit(self):
        # Split over two rooms so the fixture fits the per-room terrain budget.
        for tag in (0, 128):
            with self.subTest(tag=tag):
                self.change(SCENE, collisions=[*range(tag, tag + 128)] + [0] * (360 - 128))
                self.convert(
                    IMPORT
                    + f"tag={tag}\n"
                    + """
from hermretro.world.terrain import mask
p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
room=g.world.rooms[0]
props=["","ladder","rise","fall","rise half_low","fall half_low","rise half_high","fall half_high"]
for value in range(128):
    flags=mask(props[value//16])
    if tag: flags |= mask("tagged")
    if value%16==15:
        flags |= mask("solid")
    else:
        for face,kind in [(1,"ledge"),(2,"ceiling"),(4,"wall_left"),(8,"wall_right")]:
            if value&face: flags|=mask(kind)
    assert room.material(value%20,value//20)==flags,(tag+value,flags)
g.build()"""
                )
                self.assertIn("hr_shapes", (self.index.parent / "game_terrain.c").read_text())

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
suggested=broken.report(limit=3)["suggestions"]
assert suggested=={"repairs":["branches","comparators","stationary"]},suggested
assert not StudioProject("source",repairs=("unknown",)).report()["ready"]
p=StudioProject("source",**suggested)
report=p.report()
assert report["ready"],report
assert report["suggestions"]=={}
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
assert p.report(limit=3)["suggestions"]=={}
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_twenty_regions_with_both_edges_use_no_actor_slots_and_bad_bounds_name_the_source(self):
        event = dict(command="EVENT_INC_VALUE", args={"variable": "0"})
        self.change("project/variables.gbsres", variables=[dict(id="0", name="visits")])
        for i in range(20):
            path = f"project/scenes/start/triggers/pad{i}.gbsres"
            self.change(
                path,
                _resourceType="trigger",
                id=f"pad{i}",
                _index=i,
                x=i,
                y=0,
                width=1,
                height=18,
                script=[dict(event, id=f"in{i}")],
                leaveScript=[dict(event, id=f"out{i}")],
            )
        info = self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
assert len(g.zones.items)==20
assert g.review("actor:")["resources"]==["actor:player"]
g.build()"""
        )
        self.assertEqual(sum(key.startswith("zone:") for key in info["resources"]["items"]), 20)
        self.change(path, width=2)
        self.convert(
            IMPORT
            + """p=StudioProject("source")
r=p.report()
assert not r["ready"] and r["unsupported"][0]["at"].endswith("triggers/pad19.gbsres"),r
p.game()""",
            fails="GB Studio import blocked",
        )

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

    def test_missing_background_suggestions_are_explicit_bounded_and_unambiguous(self):
        first = self.change(SCENE, backgroundId="")
        self.change("project/scenes/end/scene.gbsres", **{**first, "id": "end"})
        self.convert(
            IMPORT
            + """p=StudioProject("source")
r=p.report(limit=1)
assert not r["ready"] and r["moreOverrides"]==1,r
assert len(r["suggestions"]["overrides"])==1 and r["unsupported"][0]["count"]==2,r
suggested=p.report()["suggestions"]
assert suggested["overrides"]["scene:end"]=={"backgroundId":next(iter(p.ids("background")))},suggested
fixed=StudioProject("source",**suggested)
assert fixed.report()["ready"],fixed.report()
fixed.game().build()"""
        )
        assets = self.root / "assets/backgrounds"
        (assets / "other.png").write_bytes((assets / "blank.png").read_bytes())
        row = json.loads((assets / "blank.png.gbsres").read_text())
        self.change("assets/backgrounds/other.png.gbsres", **{**row, "id": "other", "filename": "other.png"})
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["suggestions"]=={}
p.game()""",
            fails="Missing background",
        )

    def test_short_report_counts_repeated_failures_without_hiding_the_full_locations(self):
        event = dict(command="EVENT_UNMAPPED", args={})
        self.change(SCENE, script=[event, event, {"command": "EVENT_OTHER"}])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
short=p.report(limit=1)
assert not short["ready"] and short["remaining"]==1,short
assert len(short["unsupported"])==1 and short["unsupported"][0]["count"]==2,short
assert short["unsupported"][0]["at"].endswith(".script[0]")
short["unsupported"][0]["reason"]="modified"
assert len(p.report()["unsupported"])==3
assert "UNMAPPED" in p.report(limit=2)["unsupported"][0]["reason"]
for size in [True,0,17,3.5]:
    try: p.report(limit=size)
    except ValueError: pass
    else: raise AssertionError(size)
p.game()""",
            fails="GB Studio import blocked",
        )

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
args=p.report(limit=1)["suggestions"]
near=StudioProject("assets/source.zip",**args)
assert near.report()["ready"],(args,near.report())
args["overrides"]["settings"]["startY"]=200
assert p.report()["suggestions"]!=args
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

    def test_short_compressed_planes_keep_the_prefix_and_fill_trailing_cells(self):
        self.change(SCENE, collisions="0f!00153+")
        self.change("assets/backgrounds/blank.png.gbsres", tileColors="01!")
        self.convert(
            IMPORT
            + """p=StudioProject("source")
r=p.report()
assert r["ready"] and any("20 trailing collisions" in v for v in r["changes"]),r
assert any("359 trailing tileColors" in v for v in r["changes"]),r
blocked=StudioProject("source",overrides={"settings":{"startX":0,"startY":0}})
assert "overlaps a wall" in str(blocked.report()["unsupported"]),blocked.report()
p.game().build()"""
        )

    def test_rejects_malformed_geometry_unbound_destinations_and_code_like_values(self):
        for fields, reason in [
            (dict(collisions="00169+"), "Invalid tile run"),
            (dict(collisions="00!0f"), "Malformed tile data"),
            (dict(collisions="00!0f0+"), "Invalid tile run"),
            (dict(collisions=[256] * 360), "cell"),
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
