import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";

import { copyV2Game } from "../../../../tools/engine/migrate_v3.mjs";
import { cStudio } from "../../c-game-fixture.mjs";
import { paths, reopen, skip } from "./fixture.mjs";

test(
  "a V2 source copy reruns its original converter and produces the same tested cartridge in V3",
  { skip },
  async (t) => {
    const original = await cStudio(t, "Airship", { "hermretro/runtime": 2, "hermretro/playtests": true });
    const tests = { star: [{ inputs: "right:70 -:4", expect: { variables: { stars: 1 } } }] };
    await original.write("play-routes.json", JSON.stringify(tests));
    const initial = await original.call("rom_build");
    assert.equal(initial.routeChecks.results[0].status, "passed", JSON.stringify(initial.routeChecks));
    const { folder } = await copyV2Game(original.root);
    const call = await reopen(t, folder);
    const summary = await call("project_inspect", { summary: true });
    assert.equal(summary.settings.runtimeVersion, 3);
    assert.equal(summary.settings.converterVersion, 2);
    assert.deepEqual(summary.routeNames, ["star"]);
    const copy = await call("rom_build");
    assert.equal(copy.verification, "passed", JSON.stringify(copy.routeChecks));
    assert.equal(copy.rom.sha256, initial.rom.sha256);
    const descriptor = await readFile(path.join(original.root, "gbdk.json"));
    await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: folder, timeout: 30000 });
    const refreshed = await call("rom_build");
    assert.equal(refreshed.verification, "passed", JSON.stringify(refreshed.routeChecks));
    assert.equal(refreshed.rom.sha256, initial.rom.sha256);
    assert.deepEqual(await readFile(path.join(original.root, "gbdk.json")), descriptor);
    assert.equal(JSON.parse(descriptor).hermretro, 2);
  },
);
