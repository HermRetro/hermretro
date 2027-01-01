import assert from "node:assert/strict";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { projectFolders } from "../c-real/v3/project-folders.mjs";

test("a compiler worker reuses paths only after a game's files are gone", async (t) => {
  const folder = await projectFolders(t);
  let original;
  await t.test("live projects are isolated", async (game) => {
    original = await folder(game, "studio");
    await writeFile(path.join(original, "old.gbc"), "one");
    const second = await folder(game, "studio");
    assert.notEqual(second, original);
    assert.deepEqual(await readdir(second), []);
    assert.equal(await readFile(path.join(original, "old.gbc"), "utf8"), "one");
  });
  await t.test("the next project starts empty", async (game) => {
    const next = await folder(game, "studio");
    assert.equal(next, original);
    assert.deepEqual(await readdir(next), []);
  });
});
