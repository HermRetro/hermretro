"""Packed frames from original synthetic art should act like ordinary V3 poses."""

from .fixture import PortableGame


class Aseprite(PortableGame):
    def test_hash_keeps_export_order_trim_and_palette_but_packs_only_the_requested_tag(self):
        info = self.convert("""from PIL import Image
from pathlib import Path
import json
g=Game()
g.palette("plum","000000 bb3388")
im=Image.new("P",(9,5))
im.putpalette([0,0,0,187,51,136])
im.putpixel((7,3),1)
im.save("assets/art/bird.png",transparency=0)
def frame(x,dx,ms):
    return dict(frame=dict(x=x,y=2,w=3,h=2),duration=ms,trimmed=True,rotated=False,
                sourceSize=dict(w=16,h=12),spriteSourceSize=dict(x=dx,y=7,w=3,h=2))
frames={"z":frame(6,4,100),"b":frame(6,9,50),"a":frame(0,0,5000)}
tags=[{"name":"Fly up","from":0,"to":1,"direction":"reverse"}]
meta=dict(size=dict(w=9,h=5),image="bird.png",frameTags=tags)
path=Path("assets/art/export.json")
path.write_text(json.dumps(dict(frames=frames,meta=meta)))
atlas=g.art.aseprite("bird",path,colors="plum")
assert len(atlas)==3 and atlas.tags==("Fly up",) and not g.art.poses
fly=atlas.clip("Fly up")
assert fly=={"frames":["bird_1","bird_0"],"speed":[3,6]},fly
assert atlas[1::-1]==fly["frames"] and atlas[-3]=="bird_0"
p=g.actor("wren",at=(16,24),sprite=atlas[1])
p.animation("idle",**fly)
for name,x in (("bird_0",5),("bird_1",10)):
    pic=g.art.picture(name)
    assert (len(pic[0]),len(pic))==(16,12)
    assert pic[8][x]==(187,51,136)
    assert sum(c is not None for row in pic for c in row)==1
g.build()""")
        self.assertEqual(info["game"]["poses"], ["bird_1", "bird_0"])
        self.assertEqual(info["profile"]["estimates"]["sprite_tiles"], 1)
        self.assertIn("assets/art/export.json", info["inputs"])
        self.assertIn("assets/art/bird.png", info["inputs"])

    def test_array_uses_source_timing_in_each_direction_and_carries_partial_ticks(self):
        self.convert("""from PIL import Image
g=Game()
im=Image.new("RGBA",(8,8),"white")
frames=[dict(frame=dict(x=0,y=0,w=8,h=8),duration=ms) for ms in (125,125,100,50)]
def tag(name,start,stop,direction="forward"):
    return {"name":name,"from":start,"to":stop,"direction":direction}
data=dict(frames=frames,meta=dict(frameTags=[
    tag("back",1,3,"pingpong_reverse"),tag("run",0,2,"pingpong"),
    tag("pair",2,3,"pingpong"),tag("one",0,0,"pingpong_reverse"),tag("idle",1,2)]))
atlas=g.art.aseprite("lamp",data,image=im)
im.paste((0,0,0,0),(0,0,8,8))
frames[1]["duration"]=1
for name,indices,delays in (
    (None,[0,1,2,3],[8,7,6,3]),
    ("back",[3,2,1,2],[3,6,8,6]),
    ("run",[0,1,2,1],[8,7,6,8]),
    ("pair",[2,3],[6,3]),("one",[0],[8]),("idle",[1,2],[8,6]),
):
    clip=atlas.clip(name)
    assert clip["frames"]==[f"lamp_{i}" for i in indices],clip
    assert clip["speed"]==delays,clip
assert len(g.art.patterns)==1 and not g.art.warnings
g.build()""")

    def test_bad_metadata_identifies_the_frame_or_tag_before_reserving_any_poses(self):
        self.convert("""from PIL import Image
g=Game()
im=Image.new("RGB",(8,8))
rect=dict(x=0,y=0,w=8,h=8)
item=dict(frame=rect,duration=100)
tag={"name":"blink","from":0,"to":1}
for change,meta,reason in (
    (dict(frame=dict(rect,x=1)),{},"frame 1.x"),
    (dict(rotated=True),{},"export without rotation"),
    (dict(trimmed=True),{},"sourceSize"),
    (dict(sourceSize=rect,spriteSourceSize=dict(rect,x=2)),{},"spriteSourceSize.x"),
    (dict(sourceSize=rect,spriteSourceSize=dict(rect,w=4)),{},"must match"),
    (dict(duration=True),{},"frame 1 duration"),
    ({},dict(size=dict(w=1,h=8)),"does not match"),
    ({},dict(frameTags=[tag,tag]),"distinct nonempty tag"),
    ({},dict(frameTags=[dict(tag,to=2)]),"tag 'blink' to"),
    ({},dict(frameTags=[dict(tag,direction="left")]),"choose forward"),
):
    try:
        g.art.aseprite("owl",dict(frames=[item,dict(item,**change)],meta=meta),image=im)
    except ValueError as exc:
        assert reason in str(exc),exc
    else:
        raise AssertionError(reason)
assert not g.art.poses and not g.art.obj
g.build()""")

    def test_clip_limits_apply_after_expanding_a_tag_and_before_loading_any_pose(self):
        self.convert("""from PIL import Image
g=Game()
frames=[dict(frame=dict(x=0,y=0,w=1,h=1),duration=100) for _ in range(300)]
frames[1]["duration"]=4251
frames[-1]["duration"]=4250
tags=[{"name":"wide","from":2,"to":35,"direction":"pingpong"},
      {"name":"long","from":0,"to":1},{"name":"last","from":299,"to":299}]
atlas=g.art.aseprite("bat",dict(frames=frames,meta=dict(frameTags=tags)),image=Image.new("RGB",(1,1)))
for tag,reason in ((None,"300 frames"),("wide","66 frames"),("long","frame 1: split"),("lost","Available: ('wide'")):
    try:
        atlas.clip(tag)
    except ValueError as exc:
        assert reason in str(exc),exc
    else:
        raise AssertionError(reason)
assert not g.art.poses
assert atlas.clip("last")==dict(frames=["bat_299"],speed=[255])
g.build()""")

    def test_implicit_png_is_confined_to_siblings_and_duplicate_hash_keys_are_rejected(self):
        path = self.game / "assets/art/atlas.json"
        for data, reason in (
            ('{"frames":{"same":{},"same":{}}}', "duplicate JSON key"),
            ('{"frames":[{}],"meta":{"image":"../outside.png"}}', "beside the JSON"),
            ('{"frames":[{}],"meta":{"image":"missing.png"}}', "regular PNG"),
        ):
            with self.subTest(data):
                path.write_text(data)
                self.convert('Game().art.aseprite("bat","assets/art/atlas.json")', fails=reason)
