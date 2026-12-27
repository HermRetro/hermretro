import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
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
  }
  for (const version of [undefined, 1, 2, "3"]) {
    assert.throws(() => readCGameSettings(Buffer.from(JSON.stringify({hermretro: version})), 3), /hermretro/);
  }
});
