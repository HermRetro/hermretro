import assert from "node:assert/strict";
import test from "node:test";
import { cMain, cStudio } from "../../c-game-fixture.mjs";
import { meta, skip } from "./fixture.mjs";

test("V3 can profile and probe fresh taps while the live recording keeps a held button", { skip }, async (t) => {
  const { write, call, attempt } = await cStudio(t, "Taps", { ...meta, "hermretro/foundation": "bare" });
  await write(
    "src/main.c",
    cMain(
      ["volatile uint8_t cursor, moves, swap_ready, held;"],
      "cursor = swap_ready = held = 0; moves = 6;",
      `uint8_t keys = joypad();
       uint8_t pressed = keys & ~held;
       if ((held & J_B) && !(keys & J_B)) set_bkg_tile_xy(0, 0, 0);
       held = keys;
       if (pressed & J_RIGHT) ++cursor;
       if ((pressed & J_A) && !(keys & J_B)) ++moves;
       if (pressed & J_B) ++swap_ready;`,
    ),
  );
  const { rom } = await call("rom_build");
  await call("emulator_run", { romPath: rom.path, recording: {} });
  const probe = (args) => call("emulator_input_test", args);
  const right = { button: "right", variable: "cursor", expected: 1, hold: 1, offsets: 16, within: 6 };
  const combined = await probe({ ...right, profileFrames: 90 });
  assert.equal(combined.responded, 16);
  assert.equal(combined.profile.joypad.activeFrames, 90);
  assert.equal(combined.tapSetup, undefined);
  assert.deepEqual(combined.profile, (await probe({ profileFrames: 90 })).profile);
  for (const invalid of [
    { button: "a" },
    { variable: "moves" },
    { expected: 0 },
    { offsets: 1 },
    { within: 1 },
    { hold: 1 },
    { ...right, within: 1, hold: 2 },
    { ...right, variable: "missing" },
    { ...right, expected: 256 },
  ]) {
    assert.equal((await attempt("emulator_input_test", { ...invalid, profileFrames: 90 })).isError, true);
  }

  const step = (buttons, frames) => call("emulator_step", { buttons, frames, includeImages: false });
  const recording = () => call("emulator_recording", { action: "status" });
  const read = () => call("emulator_inspect", { view: "memory", symbol: "swap_ready", length: 1 });
  await step(["b"], 4);
  const before = await call("emulator_status");
  const original = await recording();
  assert.equal((await read()).value, 1);
  const move = await probe({ button: "a", variable: "moves", expected: 7 });
  assert.equal(move.responded, 16);
  assert.deepEqual(move.tapSetup, { releasedButtons: ["b"], neutralFrames: 1 });
  const swap = { button: "b", variable: "swap_ready", hold: 1, offsets: 16, within: 4 };
  const tapped = await probe(swap);
  assert.equal(tapped.responded, 16);
  assert.deepEqual(tapped.tapSetup, move.tapSetup);
  assert.equal(tapped.frame, before.frame);
  const miss = { ...swap, button: "select" };
  const automatic = await probe(miss);
  assert.equal(automatic.profile.frames, 16);
  assert.equal(automatic.profile.render, undefined);
  const explicit = await probe({ ...miss, profileFrames: 9 });
  assert.equal(explicit.responded, 0);
  assert.equal(explicit.profile.render.find((r) => r.routine === "set_bkg_tile_xy").calls, 1);
  assert.deepEqual(explicit.profile, (await probe({ profileFrames: 9 })).profile);
  assert.equal((await probe({ ...swap, expected: 1 })).inconclusiveOffsets.length, 16);
  const after = await call("emulator_status");
  assert.equal(after.frame, before.frame);
  assert.deepEqual(after.activeButtons, ["b"]);
  assert.deepEqual(await recording(), original);
  assert.equal((await read()).value, 1);

  // The baseline is exactly one neutral frame ahead on the copy.
  await step([], 1);
  const neutral = await probe(swap);
  assert.deepEqual(tapped, { ...neutral, frame: before.frame, tapSetup: move.tapSetup });
});
