import assert from "node:assert/strict";
import { link, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../../engine/src/entry.js";
import { sourcesDigest } from "../../../engine/src/build/c-sources.js";
import { DESCRIPTOR, cGame, compiledAndLinked, outsideFile, sha256 } from "../c-game-fixture.mjs";

/** A C game whose project file is `descriptor`, selected on a server whose toolchain is the stand-in's. */
async function studio(t, descriptor = "gbdk.json") {
  const game = await cGame(t, { "gbdk.json": undefined, [descriptor]: JSON.stringify(DESCRIPTOR) });
  const previous = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
  process.env.GB_STUDIO_TOOLCHAIN_ROOT = game.toolchainRoot;
  t.after(() => {
    if (previous === undefined) delete process.env.GB_STUDIO_TOOLCHAIN_ROOT;
    else process.env.GB_STUDIO_TOOLCHAIN_ROOT = previous;
  });
  const { server, close } = createGbStudioServer({ projectRoot: path.join(game.root, descriptor) });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  const call = (name, input, metadata) => client.callTool({ name, arguments: input, _meta: metadata });
  // Connecting the transport can finish while project selection is still reading gbdk.json.
  // Wait for the selected game before a test can replace that descriptor.
  const status = await call("session_status", {});
  assert.equal(status.structuredContent.projectRoot, game.root, status.content[0]?.text);
  const build = (input = {}, metadata) => call("rom_build", input, metadata);
  return { ...game, build, call };
}

async function stagedDigest(root, descriptor = "gbdk.json") {
  const files = [];
  for (const file of [descriptor, "src/main.c"]) {
    files.push({ path: file, sha256: sha256(await readFile(path.join(root, file))) });
  }
  return sourcesDigest(files);
}

test("rom_build builds the selected C game and puts the digest of its sources in _meta", async (t) => {
  const game = await studio(t);
  const result = await game.build();
  assert.notEqual(result.isError, true, result.content[0].text);
  const built = result.structuredContent;
  assert.deepEqual([built.success, built.builder, built.outputPath], [true, "gbdk", path.join(game.root, "build/game.gbc")]);
  assert.equal(built.rom.sha256, sha256(await readFile(path.join(game.root, "build/game.gbc"))));
  assert.equal(result._meta["hermretro/build-sources"], await stagedDigest(game.root));
  assert.equal(result._meta["hermretro/direct-player"], undefined);
  // No timeoutMs: how long the stand-in's commands take depends on the machine, and a limit here would test that.
  assert.equal((await game.build({ detail: "full" })).structuredContent.success, true);
});

test("a game whose project file is GBDK.JSON builds, its digest naming the file as it is named on disk", async (t) => {
  const game = await studio(t, "GBDK.JSON");
  if (!(await readdir(game.root)).includes("GBDK.JSON")) {
    return t.skip("this filesystem does not keep the case of GBDK.JSON");
  }
  const result = await game.build();
  assert.notEqual(result.isError, true, result.content[0].text);
  assert.equal(result.structuredContent.success, true, JSON.stringify(result.structuredContent.diagnostics));
  assert.equal(result._meta["hermretro/build-sources"], await stagedDigest(game.root, "GBDK.JSON"));
});

test("a failed C build reports no sources digest", async (t) => {
  const game = await studio(t);
  await writeFile(path.join(game.root, "src/main.c"), "FAIL nope\n");
  const result = await game.build();
  assert.equal(result.structuredContent.success, false);
  assert.equal(result._meta?.["hermretro/build-sources"], undefined);
});

test("rom_build refuses a C game's GB Studio arguments with a sentence saying why", async (t) => {
  const game = await studio(t);
  for (const [input, said] of [
    [{ colorMode: "gbc" }, /sets its color mode in gbdk\.json/],
    [{ captureDebugArtifacts: false }, /always keeps its symbols/],
    [{ projectPath: "other/gbdk.json" }, /builds only its selected project/],
  ]) {
    const result = await game.build(input);
    assert.equal(result.isError, true, JSON.stringify(input));
    assert.match(result.content[0].text, said);
  }
  assert.deepEqual(await game.calls(), []);
});

test("a single-file sourcePath build in a C game is the standalone build it always was", async (t) => {
  const game = await studio(t);
  await mkdir(path.join(game.root, "scratch"));
  await writeFile(path.join(game.root, "scratch/probe.c"), "int probe;\n");
  const result = await game.build({ sourcePath: "scratch/probe.c" });
  assert.notEqual(result.isError, true, result.content[0].text);
  const { linked } = compiledAndLinked(await game.calls());
  assert.equal(linked.args.at(-1), path.join(game.root, "scratch/probe.c"));
  assert.equal(linked.args.includes("-autobank"), false);
  assert.equal(result.structuredContent.outputPath, path.join(game.root, "build/probe.gb"));
  assert.equal(result._meta?.["hermretro/build-sources"], undefined);
});

const native = { "hermretro/modretro": true };

for (const [colorMode, extension, flags] of [
  [undefined, "gb", []],
  ["dmg", "gb", []],
  ["gbc", "gbc", ["-Wm-yc"]],
  ["gbc-only", "gbc", ["-Wm-yC"]],
]) {
  test(`a retained ModRetro C source builds in ${colorMode ?? "default DMG"} mode with its original flags`, async (t) => {
    const game = await studio(t);
    const descriptor = path.join(game.root, "gbdk.json");
    const recipe = { name: "Demo", standaloneSource: "src/main.c", colorMode };
    await writeFile(descriptor, JSON.stringify(recipe));
    const inspected = await game.call("project_inspect", { summary: true }, native);
    const settings = inspected.structuredContent.settings;
    assert.equal(settings.standaloneSource, recipe.standaloneSource);
    assert.equal(settings.colorMode, colorMode ?? "dmg");
    const built = await game.build({}, native);
    assert.notEqual(built.isError, true, built.content[0]?.text);
    const { rom, outputPath } = built.structuredContent;
    assert.equal(rom.colorMode, settings.colorMode);
    assert.equal(rom.cartridgeType, 0);
    assert.equal(outputPath, path.join(game.root, "build", `game.${extension}`));
    assert.equal(built._meta["hermretro/build-sources"], await stagedDigest(game.root));
    const { linked } = compiledAndLinked(await game.calls());
    assert.deepEqual(linked.args, [
      ...flags, "-o", `build/game.${extension}`, path.join(linked.cwd, recipe.standaloneSource),
    ]);
    assert.deepEqual((await readdir(path.dirname(outputPath))).sort(), [`game.${extension}`, "logs"]);
    const before = await readFile(outputPath);
    await writeFile(path.join(game.root, "src/extra.c"), "FAIL extra.c is not an input\n");
    // A project imported into another installation retains the recipe without granting any authoring tools.
    const replay = await game.build();
    assert.equal(replay.structuredContent.rom.sha256, rom.sha256);
    assert.notEqual(replay._meta["hermretro/build-sources"], built._meta["hermretro/build-sources"]);
    await writeFile(path.join(game.root, "src/main.c"), "FAIL broken\n");
    const failure = await game.build({}, native);
    assert.equal(failure.structuredContent.success, false);
    assert.equal(failure._meta?.["hermretro/build-sources"], undefined);
    assert.deepEqual(await readFile(outputPath), before);
  });
}

test("retained ModRetro games validate their source, mapper and colour before compiling", async (t) => {
  const game = await studio(t);
  const recipe = { standaloneSource: "src/main.c" };
  const write = (overrides) => writeFile(path.join(game.root, "gbdk.json"), JSON.stringify({ ...recipe, ...overrides }));
  for (const standaloneSource of [
    null, 1, "", "/src/main.c", "src/../main.c", "src/.private.c", "main.c",
    "src/hidden.s", "src//main.c", "src/missing.c", "src/bad\nname.c", "src/a\\main.c",
  ]) {
    await write({ standaloneSource });
    assert.equal((await game.build({}, native)).isError, true, String(standaloneSource));
  }
  for (const overrides of [{ colorMode: "mono" }, { saveKiB: 8 }]) {
    await write(overrides);
    assert.equal((await game.build({}, native)).isError, true);
  }
  await write({});
  await link(path.join(game.root, "src/main.c"), path.join(game.root, "second.c"));
  assert.equal((await game.build({}, native)).isError, true);
  assert.deepEqual(await game.calls(), []);
});

test("retained ModRetro games refuse outside includes before the one-step build", async (t) => {
  const game = await studio(t);
  await writeFile(path.join(game.root, "gbdk.json"), JSON.stringify({ standaloneSource: "src/main.c" }));
  await writeFile(path.join(game.root, "src/main.c"), `READ ${await outsideFile(t)}\n`);
  const result = await game.build({}, native);
  assert.equal(result.structuredContent.success, false, result.content[0]?.text);
  assert.equal(result.structuredContent.diagnostics[0].code, "C_SOURCE_OUTSIDE_GAME");
  assert.equal(compiledAndLinked(await game.calls()).linked, undefined);
});
