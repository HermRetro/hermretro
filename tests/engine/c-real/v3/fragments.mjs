import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

// Fill in the game-specific inputs omitted by a short reference fragment.
// Only repository documents supply executable examples, never installed pages.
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
  actors: [`g.player(at=(8,20))`],
  combat: [`g.room("floor",["."*20]*18)`],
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
    `g.palette("sky","141934 99d4e1 5af5dd ffffff")
clouds=["1"*8]*8`,
  ],
  images: [
    yard,
    `from PIL import Image
Image.new("RGB",(160,144),"#ad5511").save("assets/harbor.png")`,
  ],
  interface: ["g.state(gems=2)"],
  native: [""],
  peripherals: [
    "g.state(score=0,other=0)",
    `from PIL import Image
Image.new("L",(160,16),127).save("assets/ticket.png")`,
  ],
  racing: ["", "g.player(at=(8,24))"],
  rpg: ["", "g.inventory.wallet(initial=0)", ""],
  saves: [`g.state(keys=0,gold=1)
g.player(at=(8,24))
g.checkpoint("dock",at=(32,24))`, "g.state(gold=1)"],
  score: [cues],
  screens: ["g.state(hints=1,sound=0)"],
  sound: ["g.player(at=(8,24))"],
  strategy: ["", ""],
  streaming: [""],
  terrain: ["", ""],
};

const references = new URL("../../../../skills/engine-v3/references/", import.meta.url);
const files = (await readdir(references)).filter((file) => file.endsWith(".md")).sort();
const pages = await Promise.all(files.map((file) => readFile(new URL(file, references), "utf8")));
for (const [index, file] of files.entries()) {
  const guide = pages[index];
  const parts = [...guide.matchAll(/^```python\n([\s\S]*?)^```/gm)]
    .map((match) => match[1])
    .filter((part) => !part.includes("g.build()"));
  const contexts = cases[file.slice(0, -3)] ?? [];
  assert.equal(parts.length, contexts.length, `Update the example inputs for ${file}`);
  for (const [i, part] of parts.entries()) {
    test(`V3 fragment ${file} #${i + 1} runs on a clean cartridge`, { skip }, async (t) => {
      const start = /^g\s*=\s*Game\(/.test(part) ? "" : "g = Game()";
      const check = 'g.check("startup","-:12",overflow=0)';
      await compose(t, ["from hermretro import Game", start, contexts[i], part, check, "g.build()"].join("\n"));
    });
  }
}
