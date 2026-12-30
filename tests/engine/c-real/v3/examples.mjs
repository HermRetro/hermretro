import assert from "node:assert/strict";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { guides } from "./guides.mjs";
import { archive, starter } from "./native-project.mjs";

function example(guide, language, number = 1) {
  const block = guide.split("```" + language + "\n")[number];
  assert.ok(block, "Missing " + language + " example");
  return block.split("```")[0];
}

// Each complete Python game runs as written, alongside any source files shown in its guide.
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
      const { build } = await compose(t, game, await helpers[file]?.(text, t));
      if (file === "SKILL.md") {
        const dock = build.routeChecks.results.find((row) => row.name === "dock");
        assert.equal(dock.comparisons[0].without, "a");
        assert.equal(dock.comparisons[0].field, "lit");
      }
    });
  }
}
