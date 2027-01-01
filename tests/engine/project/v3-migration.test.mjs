import assert from "node:assert/strict";
import { link, mkdir, readFile, readdir, symlink } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { copyV2Game } from "../../../tools/engine/migrate_v3.mjs";
import { checkArtwork } from "../../../engine/src/build/c-art.js";
import { readCGameSettings } from "../../../engine/src/build/c-game-settings.js";
import { cStudio } from "../c-game-fixture.mjs";

const v2 = { "hermretro/runtime": 2 };

test("a migration is an independent copy of the game sources, routes and artwork only", async (t) => {
  const { root, write } = await cStudio(t, "Marsh", v2);
  const original = await readFile(path.join(root, "gbdk.json"));
  await write("build/game.gbc", "previous");
  await write("play-routes.json", "{}");
  await write("art/make.py", 'raise RuntimeError("migration should never run game code")');
  await write("captures/review.png", "private");
  await write(".hermretro/private", "unrelated");
  const first = await copyV2Game(root);
  const second = await copyV2Game(root);
  assert.notEqual(first.folder, second.folder);
  assert.equal(first.digest, second.digest);
  assert.equal(first.converter, 2);
  assert.deepEqual(await readFile(path.join(root, "gbdk.json")), original);
  assert.deepEqual((await readdir(first.folder)).sort(), ["art", "assets", "gbdk.json", "play-routes.json", "src"]);
  const settings = readCGameSettings(await readFile(path.join(first.folder, "gbdk.json")), 3);
  assert.equal(settings.runtimeVersion, 3);
  assert.equal(settings.converterVersion, 2);
  const file = path.join(first.folder, "src/main.c");
  const saved = await readFile(file);
  await write("src/main.c", "a later original edit");
  assert.deepEqual(await readFile(file), saved);
  await assert.rejects(copyV2Game(first.folder), /V2 source/);
});

test("a bare copy needs no converter and the output cannot be inside the source", async (t) => {
  const { root } = await cStudio(t, "Drift", { ...v2, "hermretro/foundation": "bare" });
  const parent = path.dirname(root);
  const dest = path.join(root, "nested");
  await mkdir(dest);
  await assert.rejects(copyV2Game(root, dest), /outside/);
  assert.deepEqual(await readdir(dest), []);
  const copy = await copyV2Game(root, parent);
  assert.equal(copy.converter, "native");
  const descriptor = JSON.parse(await readFile(path.join(copy.folder, "gbdk.json"), "utf8"));
  assert.equal(descriptor.hermretro, 3);
  assert.ok(!Object.hasOwn(descriptor, "converterVersion"));
});

test("a broken conversion or linked dependency leaves no copy in the parent", async (t) => {
  const { root, write } = await cStudio(t, "Glen", v2);
  const parent = path.dirname(root);
  const siblings = await readdir(parent);
  const file = "src/baked/art.h";
  const original = await readFile(path.join(root, file));
  await write(file, "hand edits");
  await assert.rejects(copyV2Game(root), /art\.h changed/);
  assert.equal(await readFile(path.join(root, file), "utf8"), "hand edits");
  await write(file, original);
  await link(path.join(root, file), path.join(root, "src/duplicate.h"));
  await assert.rejects(copyV2Game(root), /regular file/);
  await symlink(path.join(root, "src"), path.join(root, "assets/stray"));
  await assert.rejects(copyV2Game(root), /link/);
  assert.deepEqual(await readdir(parent), siblings);
});

test("a V3 project cannot reclassify managed outputs as V2 artwork", async (t) => {
  const { root } = await cStudio(t, "Mist", { "hermretro/runtime": 3 });
  const settings = { runtimeVersion: 3, converterVersion: 2 };
  await assert.rejects(
    checkArtwork(root, [{ path: "src/baked/index.json", sha256: "index" }], settings),
    /only for a copy/,
  );
  assert.throws(() => readCGameSettings(Buffer.from('{"hermretro":3,"converterVersion":"2"}'), 3), /converterVersion/);
});
