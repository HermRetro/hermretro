import assert from "node:assert/strict";
import test from "node:test";
import { MISSING, pixel, playPieces } from "./c-skill-support.mjs";

test("shake, flash and hitstop: effects outlive the freeze and finish on the original view", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["shake", "flash", "hitstop"], {
    top: `
      shake_t shake;
      flash_t pulse;
      uint8_t pause_left, update_count, flashes[8], updates[8];
      int16_t camera[8], tiny[3];
    `,
    setup: `
      shake.left = 6;
      shake.seed = 7;
      flash_start(&pulse, 6, 2);
      hitstop_request(&pause_left, 3);
      for (uint8_t i = 0; i < 8; i++) {
          if (i == 1) hitstop_request(&pause_left, 1);
          if (i == 2) hitstop_request(&pause_left, 2);
          if (!hitstop_tick(&pause_left)) update_count++;
          updates[i] = update_count;
          flashes[i] = flash_tick(&pulse);
          camera[i] = 100 + shake_offset(&shake, 8);
      }
      shake.left = 3;
      shake.seed = 0;
      tiny[0] = shake_offset(&shake, 1);
      tiny[1] = shake_offset(&shake, 1);
      tiny[2] = shake_offset(&shake, 0);
    `,
  });
  assert.deepEqual([...(await studio.bytes("updates", 8))], [0, 0, 0, 0, 1, 2, 3, 4]);
  assert.deepEqual([...(await studio.bytes("flashes", 8))], [1, 1, 0, 0, 1, 1, 0, 0]);
  const tiny = await studio.bytes("tiny", 6);
  assert.deepEqual([0, 2, 4].map(i => tiny.readInt16LE(i)), [-1, 1, 0]);
  const data = await studio.bytes("camera", 16);
  const positions = Array.from({ length: 8 }, (_, i) => data.readInt16LE(i * 2));
  assert.ok(positions.every(x => x >= 92 && x <= 108));
  assert.ok(positions.some(x => x > 100) && positions.some(x => x < 100));
  assert.deepEqual(positions.slice(-2), [100, 100]);
});

test("palette cycle: rotate a range both ways on screen while preserving the backdrop", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["palette_cycle", "input"], {
    top: `
      palette_color_t colors[4];
      const uint8_t stripes[16] = {
          15,0,15,0,15,0,15,0,15,0,15,0,15,0,15,0
      };
    `,
    setup: `
      colors[0] = RGB(1,2,3);
      colors[1] = RGB(31,0,0);
      colors[2] = RGB(0,31,0);
      colors[3] = RGB(0,0,31);
      set_bkg_data(0, 1, stripes);
      fill_bkg_rect(0, 0, 20, 18, 0);
      set_bkg_palette(0, 1, colors);
    `,
    loop: `
      input_update();
      if (input_pressed & (J_A | J_B)) {
          palette_cycle(colors + 1, 3, input_pressed & J_B);
          set_bkg_palette(0, 1, colors);
      }
    `,
  });
  for (const [buttons, expected] of [[[], [31, 0, 0]], [["a"], [0, 0, 31]], [["b"], [31, 0, 0]]]) {
    await studio.step(buttons, 3);
    const screen = await studio.screen();
    assert.deepEqual(pixel(screen, 1, 1), [1, 2, 3]);
    assert.deepEqual(pixel(screen, 6, 1), expected);
  }
});

test("transition: swap exactly once, count hold and entrance ticks, combine instant events", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["transition"], {
    top: "transition_t cut; uint8_t phases[7], events[11];",
    setup: `
      transition_begin(&cut, 2, 1, 3);
      for (uint8_t i = 0; i < 7; i++) {
          phases[i] = cut.phase;
          events[i] = transition_tick(&cut);
      }
      transition_begin(&cut, 0, 0, 0);
      events[7] = transition_tick(&cut);
      events[8] = transition_tick(&cut);
      transition_begin(&cut, 1, 0, 1);
      events[9] = transition_tick(&cut);
      events[10] = transition_tick(&cut);
    `,
  });
  assert.deepEqual([...(await studio.bytes("phases", 7))], [1, 1, 2, 3, 3, 3, 0]);
  assert.deepEqual([...(await studio.bytes("events", 11))], [0, 1, 0, 0, 0, 2, 0, 3, 0, 1, 2]);
});

test("tween: eased progress, zero duration and exact endpoints across the signed range", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["tween"], {
    top: "int16_t samples[12];",
    setup: `
      for (uint8_t i = 0; i < 4; i++) samples[i] = tween_progress(1, 4, i);
      samples[4] = tween_progress(3, 4, TWEEN_IN_OUT);
      samples[5] = tween_progress(0, 0, TWEEN_IN);
      samples[6] = tween_value(INT16_MIN, INT16_MAX, 0);
      samples[7] = tween_value(INT16_MIN, INT16_MAX, 128);
      samples[8] = tween_value(INT16_MIN, INT16_MAX, 256);
      samples[9] = tween_value(200, -200, 64);
      samples[10] = tween_value(200, -200, 192);
      samples[11] = tween_value(200, -200, 256);
    `,
  });
  const values = await studio.bytes("samples", 24);
  assert.deepEqual(Array.from({ length: 12 }, (_, i) => values.readInt16LE(i * 2)),
    [64, 16, 112, 32, 224, 256, -32768, -1, 32767, 100, -100, -200]);
});

test("typewriter: paced bytes, restart with different text, empty and instant reveal", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["typewriter"], {
    top: "typewriter_t line; uint8_t letters[10];",
    setup: `
      typewriter_begin(&line, "ABC");
      for (uint8_t i = 0; i < 5; i++) letters[i] = typewriter_tick(&line, 2);
      typewriter_begin(&line, "XY");
      letters[5] = typewriter_tick(&line, 0);
      letters[6] = typewriter_tick(&line, 0);
      letters[7] = typewriter_tick(&line, 0);
      letters[8] = line.cursor == 0;
      typewriter_begin(&line, "");
      letters[9] = typewriter_tick(&line, 1);
    `,
  });
  assert.deepEqual([...(await studio.bytes("letters", 10))], [65, 0, 0, 66, 0, 88, 89, 0, 1, 0]);
});

test("menu: press, delayed repeat, reversal, wrap and clamp with a changing item count", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["menu", "input"], {
    top: "menu_t cursor; uint8_t selected;",
    loop: `
      input_update();
      int8_t dir = (input_held & J_UP) ? -1 : (input_held & J_DOWN) ? 1 : 0;
      uint8_t count = (input_held & J_SELECT) ? 0 : 3;
      menu_tick(&cursor, count, dir, !(input_held & J_B), 3, 2);
      selected = cursor.index;
    `,
  });
  async function move(buttons, frames, index) {
    await studio.step(buttons, frames);
    assert.equal(await studio.value("selected"), index);
  }
  await move(["up", "b"], 1, 0);
  await move([], 1, 0);
  await move(["up"], 1, 2);
  await move(["down"], 1, 0);
  await move(["down"], 2, 0);
  await move(["down"], 1, 1);
  await move(["down"], 2, 2);
  await move(["select"], 1, 0);
});
