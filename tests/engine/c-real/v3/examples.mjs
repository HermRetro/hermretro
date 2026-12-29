import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { guides } from "./guides.mjs";
import { archive, starter } from "./native-project.mjs";

// Run only the repository's shipped examples in this test. Inspection in the
// studio is data-only, even if an installed package supplies a recipe.
const template = new URL("../../../../engine/examples/v3/", import.meta.url);
const { manual } = JSON.parse(await readFile(new URL("src/baked/index.json", template), "utf8"));

for (const id of Object.keys(manual).filter((name) => !name.startsWith("api:"))) {
  test(`V3 recipe ${id} verifies its own example on the ROM`, { skip }, async (t) => {
    const source = new URL(`assets/plugins/${id}/plugin.json`, template);
    const { example, checks } = JSON.parse(await readFile(source, "utf8"));
    const code = ["from hermretro import Game", "g=Game()", example, ...checks, "g.build()"];
    const { root } = await compose(t, code.join("\n"));
    const { game } = JSON.parse(await readFile(root + "/src/baked/index.json", "utf8"));
    assert.ok(game.plugins.includes(id), `Example didn't activate ${id}`);
  });
}

for (const [name, guide] of Object.entries(manual).filter(([id]) => id.startsWith("api:"))) {
  test(`V3 guide ${name} has a working compact example`, { skip }, async (t) => {
    assert.ok(guide.example);
    const files = name === "api:studio" ? await archive(await starter(t)) : {};
    await compose(t, ["from hermretro import Game", "g=Game()", guide.example, "g.build()"].join("\n"), files);
  });
}

function example(guide, language, number = 1) {
  const block = guide.split("```" + language + "\n")[number];
  assert.ok(block, "Missing " + language + " example");
  return block.split("```")[0];
}

// Each complete Python game runs as written. Two pages need companion source files.
const helpers = {
  "references/studio.md": async (_, t) => archive(await starter(t)),
  "references/native.md": (text) => ({ "assets/art/logic/board.c": example(text, "c") }),
  "references/plugins.md": (text) => ({
    "assets/plugins/local.pulse/plugin.json": example(text, "json"),
    "assets/plugins/local.pulse/src/plugin.c": example(text, "c"),
    "assets/plugins/local.pulse/play-routes.json": example(text, "json", 2),
  }),
};
for (const { file, text, games } of guides) {
  if (file === "SKILL.md" || helpers[file]) assert.equal(games.length, 1, file);
  for (const [index, game] of games.entries()) {
    const label = games.length === 1 ? file : `${file} #${index + 1}`;
    test(`V3 guide ${label} starts a playable game from just the documented files`, { skip }, async (t) => {
      await compose(t, game, await helpers[file]?.(text, t));
    });
  }
}
