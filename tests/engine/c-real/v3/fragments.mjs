import assert from "node:assert/strict";
import { guides } from "./guides.mjs";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { verifyBareActors, verifyBareAtlas, verifyBareLabel, verifyBarePalette, verifyTallActors } from "./bare-label.mjs";

test("bare tall sprites load both halves across banks, flip the pair and clip above the screen", { skip }, verifyTallActors);

// Fill in the game-specific inputs omitted by a short reference fragment.
const yard = `from PIL import Image
Image.new("RGB",(160,144),"#101820").save("assets/yard.png")
rows=["."*20]*6 + ["..@................."] + ["."*20]*11`;

const pier = `g.room("pier")
g.player(at=(8,12)).ability("dash")`;

const cues = `g.state(danger=0,boss_awake=0,opened_now=0,gust=0)
g.room("quay")
for track in ["port","chase","found"]:
    policy = "once" if track=="found" else "play"
    g.audio.score(f"song {track} bpm 120 step 1/4 bar 1\\n[t]\\nn: h\\n{policy}: t")`;

const cases = {
  bands: [`g.palette("sky","141934 99d4e1 5af5dd ffffff")
clouds=["1"*8]*8`],
  bare: [verifyBareLabel, verifyBareAtlas, verifyBareActors, verifyBarePalette],
  buffers: [""],
  canvas: [""],
  diagnostics: [`g.state(score=0)
g.room("dock")
g.player(at=(8,64))
g.pickup("cell",at=(32,64))
g.enemy("bat",at=(120,40))
g.check("power","right:16",cell=1)`],
  effects: [
    `g.state(powered=1)
off,on=["1"*8]*8,["2"*8]*8`,
    pier,
  ],
  images: [
    yard,
    `from PIL import Image
from pathlib import Path
import json
Image.new("RGBA",(24,8),"white").save("assets/bird.png")
frames=[dict(frame=dict(x=i*8,y=0,w=8,h=8),duration=ms) for i,ms in enumerate((200,100,50))]
tags=[{"name":"Idle","from":0,"to":0},{"name":"Run","from":1,"to":2}]
Path("assets/bird.json").write_text(json.dumps(dict(frames=frames,meta=dict(frameTags=tags))))`,
    `from PIL import Image
Image.new("RGB",(160,144),"#ad5511").save("assets/harbor.png")`,
  ],
  machines: [`g.room("floor",["."*20]*18)`],
  materials: [""],
  peripherals: [
    "g.state(score=0,other=0)",
    `from PIL import Image
Image.new("L",(160,16),127).save("assets/ticket.png")`,
  ],
  prefabs: [`g.player(at=(8,20))`],
  proofs: [""],
  racing: ["", "g.player(at=(8,24))"],
  rpg: ["", "g.inventory.wallet(initial=0)", ""],
  saves: [`g.state(keys=0,gold=1)
g.player(at=(8,24))
g.checkpoint("dock",at=(32,24))`, "g.state(gold=1)"],
  score: [cues],
  screens: ["g.state(hints=1,sound=0)", "g.state(gems=2)"],
  sound: ["g.player(at=(8,24))", ""],
  strategy: ["", ""],
  streaming: ["", ""],
  terrain: [""],
};

for (const { file, fragments: parts } of guides) {
  const name = file.split("/").pop().slice(0, -3);
  const contexts = cases[name] ?? [];
  assert.equal(parts.length, contexts.length, `Update the example inputs for ${file}`);
  for (const [i, part] of parts.entries()) {
    test(`V3 fragment ${name}.md #${i + 1} runs on a clean cartridge`, { skip }, async (t) => {
      const context = contexts[i];
      if (typeof context === "function") return context(t, part);
      const start = /^g\s*=\s*Game\(/.test(part) ? "" : "g = Game()";
      const check = 'g.check("startup","-:12",overflow=0)';
      await compose(t, ["from hermretro import Game", start, context, part, check, "g.build()"].join("\n"));
    });
  }
}
