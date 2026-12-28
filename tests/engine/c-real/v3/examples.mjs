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

const skill = new URL("../../../../skills/engine-v3/", import.meta.url);
const guides = ["actors", "art", "controls", "interface", "movement", "plugins", "rpg", "scenes", "worlds"];
for (const file of ["SKILL.md", ...guides.map((name) => "references/" + name + ".md")]) {
  test("V3 guide " + file + " starts a playable game from just the documented files", { skip }, async (t) => {
    const guide = await readFile(new URL(file, skill), "utf8");
    function example(language) {
      const block = guide.split("```" + language + "\n")[1];
      assert.ok(block, "Missing " + language + " example");
      return block.split("```")[0];
    }
    const files = {};
    if (file === "references/plugins.md") {
      files["assets/plugins/local.pulse/plugin.json"] = example("json");
      files["assets/plugins/local.pulse/src/plugin.c"] = example("c");
    }
    await compose(t, example("python"), files);
  });
}
