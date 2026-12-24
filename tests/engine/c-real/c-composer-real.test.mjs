// Generate editable music and effects in one offline batch, then check playback on the cartridge.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";

import { cStudio, harness, MISSING, pieces, TEMPLATES, tools } from "./c-skill-support.mjs";

const generator = `
import sys
sys.path.insert(0, ".")
from art.gbmusic import song, effect
from art.gbbatch import publish
music = song("drift", {0: "D4 F4 A4 D5", 2: "D3:16 A3:16", 3: "L M H M"})
music += effect("ring", 1, "D5 A5 D6:9")
files = {"src/music.c": music, "src/music.h": '#include "sound.h"\\nextern const uint8_t *const drift[4];\\nextern const uint8_t ring[];\\n'}
assert len(publish(files)["changed"]) == 2
assert not publish(files)["changed"]
`;

test("HermRetro generated score loops, leaves one pulse free and releases the effect channel", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, { colorMode: "gbc-only" });
  for (const file of ["gbbatch.py", "gbmusic.py"]) {
    await studio.write("art/" + file, await readFile(path.join(TEMPLATES, "art", file)));
  }
  await promisify(execFile)(tools.emulatorPython, ["-ISB", "-c", generator], { cwd: studio.root });
  await studio.writeAll({
    ...(await pieces("sound", "input")),
    "src/main.c": harness({
      includes: ["input.h", "music.h"],
      setup: "sound_init(); music_play(drift);",
      loop: "input_update(); if (input_pressed & J_A) sfx_play(1, ring); sound_update();",
    }),
  });
  await studio.run(await studio.build(), { initialFrames: 150 });
  const active = async () => (await studio.call("emulator_audio")).channels.filter((c) => c.active).map((c) => c.channel).sort();
  const loop = ["noise", "pulse1", "wave"];
  assert.deepEqual(await active(), loop);
  await studio.step(["a"], 2);
  assert.deepEqual(await active(), ["noise", "pulse1", "pulse2", "wave"]);
  await studio.step([], 80);
  assert.deepEqual(await active(), loop);
});
