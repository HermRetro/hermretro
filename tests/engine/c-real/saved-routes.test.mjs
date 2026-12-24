import test from "node:test";
import assert from "node:assert/strict";
import { cMain, cStudio } from "../c-game-fixture.mjs";

const skip = !process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const meta = { "hermretro/playtests": true };

test(
  "saved inputs recheck the exact build on fresh isolated boots while live recording continues",
  { skip },
  async (t) => {
    const { write, call, attempt } = await cStudio(t, "Routes", meta);
    const source = (delta) => cMain(["volatile uint8_t pos;"], "", `if (joypad() & J_RIGHT) pos += ${delta};`);
    await write("src/main.c", source(1));
    const move = [{ inputs: "right:6", until: { variable: "pos", equals: 3 }, expect: { variables: { pos: 3 } } }];
    await write(
      "play-routes.json",
      JSON.stringify({
        move,
        reset: [{ inputs: "-:1", expect: { variables: { pos: 0 } } }],
        look: [{ inputs: "-:1" }],
        typo: [{ inputs: "-:1", expect: { variables: { oops: 0 } } }],
      }),
    );
    const quickCheck = { button: "right", variable: "pos" };
    const build = await call("rom_build", { quickCheck });
    assert.equal(build.routeChecks.quickCheck.status, "passed");
    assert.equal(build.success, true);
    assert.deepEqual(
      build.routeChecks.results?.map((row) => row.status),
      ["passed", "passed", "played", "error"],
      JSON.stringify(build.routeChecks),
    );
    await call("emulator_run", { romPath: build.rom.path, recording: {} });
    assert.equal((await attempt("emulator_step", { savedRoute: "move" }, {})).isError, true);
    const step = await call("emulator_step", { savedRoute: "move", includeImages: false });
    assert.equal(step.route.status, "completed");
    assert.equal(step.frame, 123);
    const before = await call("emulator_status");
    await write("src/main.c", source(2));
    const changed = await call("rom_build", { quickCheck: { ...quickCheck, variable: "missing" } });
    assert.equal(changed.routeChecks.quickCheck.status, "error");
    assert.notEqual(changed.rom.sha256, build.rom.sha256);
    assert.equal(changed.routeChecks.results[0].status, "failed", JSON.stringify(changed.routeChecks));
    assert.equal(changed.routeChecks.results[0].observed.variables[0].value, 12);
    const after = await call("emulator_status");
    assert.equal(before.frame, after.frame);
    assert.deepEqual(before.recording, after.recording);
    await write("play-routes.json", "invalid");
    const bad = await call("rom_build", { quickCheck });
    assert.equal(bad.routeChecks.quickCheck.status, "passed");
    assert.equal(bad.success, true);
    assert.equal(bad.routeChecks.status, "error");
    assert.equal((await attempt("rom_build", {}, {})).structuredContent.routeChecks, undefined);
    await call("emulator_close");
  },
);

test("quick checks compare against idle and identify crowded sprites before live play", { skip }, async (t) => {
  const { call, attempt, write } = await cStudio(t, "Quick", meta);
  await write("src/main.c", cMain(
    ["volatile uint8_t pos, age;"],
    "uint8_t i; for(i=0;i<12;i++) { set_sprite_tile(i, 20+i); move_sprite(i, 8+i*8, 48); }",
    "age++; if (joypad() & J_RIGHT) pos++;",
  ));
  const quickCheck = { button: "right", variable: "pos" };
  assert.equal((await attempt("rom_build", { quickCheck }, {})).isError, true);
  const built = await call("rom_build", { quickCheck });
  const check = built.routeChecks.quickCheck;
  assert.equal(check.status, "passed");
  assert.equal(check.values.neutral, 0);
  assert.equal(check.values.pressed, 1);
  assert.equal(check.sprites.peak, 12);
  assert.deepEqual(check.sprites.atRisk[0], { slot: 10, x: 80, y: 32, tile: 30, bank: 0 });
  assert.equal(built.routeChecks.results, undefined);
  await write("play-routes.json", JSON.stringify({ idle: [{inputs: "-:3"}] }));
  const missed = await call("rom_build", {quickCheck: {...quickCheck, variable:"age"}});
  assert.equal(missed.success, true);
  assert.equal(missed.routeChecks.quickCheck.status, "failed");
  assert.equal(missed.routeChecks.results[0].status, "played");
  assert.deepEqual(missed.routeChecks.results[0].sprites.overLineSlots, [10,11]);
  const unclear = await call("rom_build", {quickCheck:{...quickCheck, expected:0}});
  assert.equal(unclear.routeChecks.quickCheck.status, "inconclusive");
});
