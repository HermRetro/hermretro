import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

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
    await compose(t, ["from hermretro import Game", "g=Game()", guide.example, "g.build()"].join("\n"));
  });
}

const skill = new URL("../../../../skills/engine-v3/", import.meta.url);
const guides = ["actors", "animation", "art", "combat", "controls", "interface", "movement", "play", "puzzles", "timing", "rpg", "scenes", "worlds"];
function example(guide, language, number = 1) {
  const block = guide.split("```" + language + "\n")[number];
  assert.ok(block, "Missing " + language + " example");
  return block.split("```")[0];
}

for (const file of ["SKILL.md", ...guides.map((name) => "references/" + name + ".md")]) {
  test("V3 guide " + file + " starts a playable game from just the documented files", { skip }, async (t) => {
    const guide = await readFile(new URL(file, skill), "utf8");
    await compose(t, example(guide, "python"));
  });
}

const pages = ["native", "plugins", "plugin-api"];
const sections = (
  await Promise.all(pages.map((name) => readFile(new URL(`references/${name}.md`, skill), "utf8")))
).flatMap((guide) => guide.split(/^## /m));

test("V3 guide references/native.md compiles the private helper in its own game", { skip }, async (t) => {
  const section = sections.find((text) => text.startsWith("Private game code"));
  await compose(t, example(section, "python"), { "assets/art/logic/board.c": example(section, "c") });
});

test("V3 guide references/plugins.md builds and replays the reusable plugin", { skip }, async (t) => {
  const section = sections.find((text) => text.startsWith("Add a capability"));
  await compose(t, example(section, "python"), {
    "assets/plugins/local.pulse/plugin.json": example(section, "json"),
    "assets/plugins/local.pulse/src/plugin.c": example(section, "c"),
    "assets/plugins/local.pulse/play-routes.json": example(section, "json", 2),
  });
});

test("V3 guide references/plugin-api.md reads an automatically banked data table", { skip }, async (t) => {
  const section = sections.find((text) => text.startsWith("Banked tables"));
  await compose(t, example(section, "python"));
});
