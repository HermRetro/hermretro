import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test("packed tags keep frame holds, events and the original flip axis on cartridge", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
from PIL import Image
from pathlib import Path
import json
g=Game(blinks=0)
Image.new("RGBA",(3,1),"white").save("assets/art/pulse.png")
frames=[dict(frame=dict(x=i,y=0,w=1,h=1),duration=ms,trimmed=True,
             spriteSourceSize=dict(x=2+i,y=5,w=1,h=1),sourceSize=dict(w=12,h=8))
        for i,ms in enumerate([100,50,150])]
tag={"name":"Glow","from":0,"to":2,"direction":"pingpong"}
path=Path("assets/art/pulse.json")
path.write_text(json.dumps(dict(frames=frames,meta=dict(image="pulse.png",frameTags=[tag]))))
atlas=g.art.aseprite("glow",path,colors="000000 ffffff")
p=g.actor("lamp",sprite=atlas[0],at=(56,40))
p.animation("idle",atlas[0])
p.animation("glow",**atlas.clip("Glow"),events={2:"++blinks"})
g.controls(a="HR_CLIP(&actors[0],CLIP_lamp_glow)",phase="input")
g.draw(atlas[1],16,24)
g.draw(atlas[1],32,24,"S_FLIPX")
g.test("pulse","a:1 -:5",sync=True).expect(actors={"lamp":{"pose":0,"frame":1}}).then(
    "-:3",actors={"lamp":{"pose":1,"frame":2}},blinks=0).then(
    "-:9",actors={"lamp":{"pose":2,"frame":3}},blinks=1).then(
    "-:3",actors={"lamp":{"pose":1,"frame":4}},blinks=1).then(
    "-:1",actors={"lamp":{"pose":0,"frame":1}},blinks=1,overflow=0)
g.check("axis","-:24",screen=True,peak=3,overflow=0)
assert g.build()["estimates"]["sprite_tiles"]==1`,
  );
  const screen = PNG.sync.read(images[0]);
  const row = [];
  for (let x = 0; x < screen.width; x++) {
    if (screen.data[4 * (29 * screen.width + x)] > 200) row.push(x);
  }
  assert.deepEqual(row, [19, 40]);
});
