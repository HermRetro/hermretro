"""Keep historic project coordinates, settings and script data tied to their source release."""

from .studio_fixture import IMPORT, SCENE, StudioFixture


class StudioRevisions(StudioFixture):
    def test_sprite_and_event_offsets_change_only_on_matching_releases(self):
        for release, top in (("3", -6), ("4", 2), ("10", 2), ("", 2)):
            with self.subTest(release=release):
                self.change("project.gbsproj", _release=release)
                self.change("assets/sprites/marker.png.gbsres", boundsY=2, boundsHeight=12)
                self.change(
                    SCENE, script=[dict(command="EVENT_TEXT_SET_ANIMATION_SPEED", id="slide", args=dict(speedIn=1))]
                )
                self.convert(
                    IMPORT
                    + f"""p=StudioProject("source")
assert p.report()["ready"],p.report()
assert p.events("TEXT_SET_ANIMATION_SPEED",speedIn=1)[0]["id"]=="slide"
for i in range(2):
    g=p.game()
    assert g.actors.spawns[0][2]["at"]==(72,{72 + top})
g.build()"""
                )

    def test_revision_defaults_and_old_event_values_are_ordered(self):
        self.convert(
            """from hermretro.compat.studio.revisions import Revision
old=Revision.read("4.1.0","1")
assert old.event("EVENT_SWITCH",{"value0":7})["value0"]=={"type":"number","value":7}
assert old.event("EVENT_WAIT",{"units":"frames"})["frames"]==30
assert old.event("EVENT_ACTOR_MOVE_TO",{"useCollisions":True})["collideWith"]==["walls","actors"]
assert old.defaults()["FEAT_PLATFORM_COYOTE_TIME"]==0
r3=Revision.read("4.2.0","3")
assert "FEAT_PLATFORM_COYOTE_TIME" not in r3.defaults()
assert r3.defaults()["SHOOTER_MOVEMENT_TYPE"]=="MOVEMENT_TYPE_LOCK_PERPENDICULAR"
assert r3.event("EVENT_ACTOR_SET_COLLISION_BOX",{"y":3,"height":6})["y"]["value"]==-1
assert r3.event("EVENT_TEXT",{"speedIn":"0","speedOut":2})=={"speedIn":-3,"speedOut":1}
assert r3.event("EVENT_OVERLAY_MOVE_TO",{"speed":0})["speed"]==-3
r6=Revision.read("4.2.0","6")
assert r6.defaults()=={}
assert r6.event("EVENT_ACTOR_SET_COLLISION_BOX",{"y":"-3"})["y"]["value"]==-3
assert r6.event("EVENT_ENGINE_FIELD_SET",{"value":{"value":2}})["value"]==dict(type="number",value=2)
for rev in (Revision.read("4.2.0","10"),Revision.read("4.3.0","1"),Revision.read("4.2.0",None)):
    raw={"y":2,"height":6}
    assert rev.event("EVENT_ACTOR_SET_COLLISION_BOX",raw)==raw
    assert rev.event("EVENT_OVERLAY_MOVE_TO",{"speed":0})=={"speed":0}
Game().build()"""
        )
