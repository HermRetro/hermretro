import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { checkArtwork } from "../../../engine/src/build/c-art.js";
import { readCGameSettings } from "../../../engine/src/build/c-game-settings.js";
import { cStudio } from "../c-game-fixture.mjs";

const meta = { "hermretro/runtime": 3 };

test("the saved profile and descriptor have to agree to use runtime services", async (t) => {
  for (const foundation of ["runtime", "bare"]) {
    const { root, call } = await cStudio(t, "Reed", { ...meta, "hermretro/foundation": foundation });
    const bytes = await readFile(path.join(root, "gbdk.json"));
    assert.equal(JSON.parse(bytes).hermretro, 3);
    for (const version of [undefined, 2, "3", 4]) {
      assert.equal(readCGameSettings(bytes, version).runtimeVersion, undefined);
    }
    const info = await call("project_inspect", { summary: true });
    assert.equal(info.settings.runtimeVersion, 3);
    assert.equal(info.sources.includes("src/core.c"), foundation !== "bare");
    assert.ok(info.sources.includes("src/main.c"));
    assert.match(await readFile(path.join(root, "src/coordinates.h"), "utf8"), /HR_Q8/);
  }
  for (const version of [undefined, 1, 2, "3"]) {
    assert.throws(() => readCGameSettings(Buffer.from(JSON.stringify({ hermretro: version })), 3), /hermretro/);
  }
});

test("V3 inspection stays compact and tolerates stale or invalid optional hints", async (t) => {
  const { root, call, write } = await cStudio(t, "Reed", meta);
  const summary = () => call("project_inspect", { summary: true });
  const file = "src/baked/index.json";
  const data = JSON.parse(await readFile(path.join(root, file)));
  data.game.plugins = Array.from({ length: 30 }, (_, i) => "local.rain" + i);
  data.game.actors = ["leaf", "drop"];
  data.game.pause = "start";
  data.game.states = { beat: Object.fromEntries(Array.from({ length: 24 }, (_, i) => ["step_" + i, i])) };
  data.game.helpers = Array.from({ length: 11 }, (_, i) => "assets/art/board/piece-" + i + ".c");
  data.game.controls = Array.from({ length: 15 }, () => ({
    phase: "events",
    when: "beat=step_2",
    priority: ["b", "select"],
    action: "private();",
  }));
  data.profile.target = "compatible";
  data.profile.pressure = ["world", "actors", "art"].map((owner) => ({
    used: 6000,
    limit: 7168,
    resource: "wram",
    cost: 1400,
    owner,
    hint: "private notes",
  }));
  data.profile.rooms = {
    yard: { linePeak: 9, spritePeak: 9, line: 20 },
    vault: { linePeak: 12, spritePeak: 16, line: 80 },
    gate: { linePeak: 4, spritePeak: 45, line: 22 },
    calm: { linePeak: 2, spritePeak: 8, line: 4 },
  };
  data.large = "x".repeat(300000);
  await write(file, JSON.stringify(data));
  const first = await summary();
  assert.equal(first.settings.colorMode, "gbc");
  assert.equal(first.lastConversion.pause, "start");
  assert.deepEqual(first.lastConversion.helpers, data.game.helpers.slice(0, 8));
  assert.equal(first.lastConversion.helpersOmitted, 3);
  assert.equal(first.lastConversion.controls.length, 8);
  assert.equal(first.lastConversion.controlsOmitted, 7);
  assert.equal(first.lastConversion.controls[0].action, undefined);
  assert.equal(first.lastConversion.states.beat.step_23, undefined);
  assert.equal(first.lastConversion.statesOmitted, 8);
  assert.equal(first.lastConversion.plugins.length, 16);
  assert.equal(first.lastConversion.pluginsOmitted, 14);
  assert.equal(first.lastConversion.estimates.sprite_tiles, 1);
  assert.ok(!first.sources.some((name) => name.includes("baked")));
  assert.deepEqual(
    first.lastConversion.pressure.map((p) => p.owner),
    ["world", "actors"],
  );
  assert.equal(first.lastConversion.pressure[0].hint, undefined);
  assert.deepEqual(Object.keys(first.lastConversion.busyRooms), ["vault", "gate"]);
  data.game.controls[0].when = "private();";
  data.game.states.beat["../file"] = 5;
  data.game.pause = "private";
  data.game.helpers[0] = "assets/art/../../secret.c";
  data.profile.pressure[0].owner = "../private";
  data.profile.rooms = { "../other": { linePeak: 30, spritePeak: 12 } };
  await write(file, JSON.stringify(data));
  const untrusted = await summary();
  assert.equal(untrusted.lastConversion.pause, undefined);
  assert.equal(untrusted.lastConversion.helpers, undefined);
  assert.equal(untrusted.lastConversion.states, undefined);
  assert.equal(untrusted.lastConversion.controls, undefined);
  assert.equal(untrusted.lastConversion.pressure, undefined);
  assert.equal(untrusted.lastConversion.busyRooms, undefined);
  assert.equal(untrusted.lastConversion.estimates.sprite_tiles, 1);
  data.game.plugins[0] = "../file";
  await write(file, JSON.stringify(data));
  const malformed = await summary();
  assert.equal(malformed.lastConversion.plugins, undefined);
  assert.deepEqual(malformed.lastConversion.checks, ["left_edge"]);
  await write(file, "{");
  const broken = await summary();
  assert.equal(broken.lastConversion, undefined);
  assert.ok(broken.sources.some((name) => name.includes("baked")));
});

test("only unmanaged V3 art can omit the conversion index", async (t) => {
  const { root, write } = await cStudio(t, "Hill", { ...meta, "hermretro/foundation": "bare" });
  const index = "src/baked/index.json";
  const custom = ["assets/art/make.py", "assets/art/dawn.png", "src/art.h", "src/baked/dawn.h", "src/baked/dawn.c"];
  const v3 = { runtimeVersion: 3, converterVersion: 3 };
  const check = (paths, settings = v3) =>
    checkArtwork(root, paths.map((path) => ({ path, sha256: "staged" })), settings);
  const stale = { code: "STALE_ARTWORK" };
  await check(custom);
  await assert.rejects(check(custom, { runtimeVersion: 2 }), stale);
  await assert.rejects(check(custom, { ...v3, converterVersion: 2 }), stale);

  for (const empty of ["", "{}", "[ ]\n"]) {
    await write(index, empty);
    await check([...custom, index]);
    for (const managed of [
      "assets/plugins.lock.json",
      "assets/art/hermretro/game.py",
      "src/baked/art.c",
      "src/baked/Game_runtime.h",
      "src/baked/music_song.h",
      "src/baked/plugin_x.c",
      "src/baked/unknown.json",
      "src/baked/nested/art.h",
    ]) {
      await assert.rejects(check([...custom, managed]), stale);
      await assert.rejects(check([...custom, managed, index]), stale);
    }
    await assert.rejects(check([...custom, index], { runtimeVersion: 2 }), stale);
  }
  for (const invalid of ["{", "null", "[0]", '{"outputs":{}}', '{"generator":"art/sketch.py"}']) {
    await write(index, invalid);
    await assert.rejects(check([...custom, index]), { ...stale, message: /bare C.*preserve a copy under art\// });
    await assert.rejects(check([...custom, index, "src/baked/art.c"]), { ...stale, message: /chromatic_project_script/ });
  }
});

test("native ownership cannot excuse missing units, modified inputs or false paths", async (t) => {
  const { root, write } = await cStudio(t, "Cove", meta);
  const location = "src/baked/index.json";
  const data = JSON.parse(await readFile(path.join(root, location)));
  const options = { runtimeVersion: 3, saveKiB: 8, colorMode: "auto" };
  const inputs = Object.entries({ ...data.inputs, "assets/preview.png": data.preview, [location]: "index" });
  const outputs = Object.entries(data.outputs).map(([key, hash]) => ["src/baked/" + key, hash]);
  const files = Object.fromEntries([...inputs, ...outputs]);
  function check(list) {
    return checkArtwork(
      root,
      Object.entries(list).map(([path, sha256]) => ({ path, sha256 })),
      options,
    );
  }
  for (const nativeUnits of [{}, { "../core.c": "a".repeat(64) }, { "art.c": "bad" }, ["art.c"], null]) {
    await write(location, JSON.stringify({ ...data, nativeUnits }));
    await assert.rejects(check({ ...files, "src/baked/art.c": "modified" }), /changed/);
  }
  await write(location, JSON.stringify({ ...data, nativeUnits: { "art.c": data.outputs["art.c"] } }));
  const edited = { ...files, "src/baked/art.c": "modified" };
  await check(edited);
  for (const input of ["assets/art/make.py", "assets/art/logic/level.c"]) {
    await assert.rejects(check({ ...edited, [input]: "modified" }), {
      code: "STALE_ARTWORK",
      resourcePath: input,
      message: /chromatic_rom_build \{"convert":true\}/,
    });
  }
  await assert.rejects(check({ ...edited, "assets/plugins.lock.json": "modified" }), /Restore the plugin lock/);
  for (const input of ["src/baked/art.h", "src/baked/dawn.h"]) {
    await assert.rejects(check({ ...edited, [input]: "modified" }), /Preserve edits/);
  }
  delete edited["src/baked/art.c"];
  await assert.rejects(check(edited), /missing native file/);
});
