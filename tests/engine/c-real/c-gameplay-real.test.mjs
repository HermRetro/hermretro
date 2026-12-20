// Game-owned state, composed in small ROMs. Each test links only the pieces it uses.
import assert from "node:assert/strict";
import test from "node:test";
import { cStudio, harness, MISSING, pieces } from "./c-skill-support.mjs";

test("health: damage windows, bounded healing, lethal hits and zero protection", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("health")),
    "src/main.c": harness({
      includes: ["health.h"],
      top: "health_t hero, rival; uint8_t hits[10];",
      setup: `
        hero.hp = 10;
        rival.hp = 2;
        hits[0] = health_hit(&hero, 4, 2);
        hits[1] = health_hit(&hero, 9, 2);
        hits[2] = health_hit(&rival, 1, 0);
        hits[3] = health_hit(&rival, 5, 0);
        health_tick(&hero);
        hits[4] = health_hit(&hero, 3, 2);
        health_tick(&hero);
        hits[5] = health_hit(&hero, 1, 0);
        hits[6] = hero.hp;
        health_heal(&hero, 255, 10);
        hits[7] = hero.hp;
        hits[8] = health_hit(&hero, 255, 0);
        hits[9] = health_hit(&hero, 1, 0);
      `,
    }),
  });
  await studio.run(await studio.build());
  assert.deepEqual([...(await studio.bytes("hits", 10))], [4, 0, 1, 1, 0, 1, 5, 10, 10, 0]);
});

test("states: pause freezes timers, resume continues, restart can restore a checkpoint", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "states", "countdown", "checkpoint")),
    "src/main.c": harness({
      includes: ["input.h", "states.h", "countdown.h", "checkpoint.h"],
      top: `
        typedef struct { uint16_t left, pulse; uint8_t events; } progress_t;
        progress_t run, backup;
        checkpoint_t point;
        states_t game;
        uint8_t flags[5], active, elapsed, pulses, before, remaining;
      `,
      setup: `
        states_restart(&game, 5);
        point.buffer = &backup;
        point.capacity = sizeof backup;
        flags[0] = checkpoint_restore(&point, &run, sizeof run);
        run.left = 6;
        run.pulse = 2;
        flags[1] = checkpoint_store(&point, &run, sizeof run);
        flags[2] = checkpoint_store(&point, &run, sizeof run + 1);
        flags[3] = checkpoint_restore(&point, &run, sizeof run - 1);
        flags[4] = states_enter(&game, 5);
      `,
      loop: `
        input_update();
        if (input_pressed & J_START) states_toggle_pause(&game);
        if (input_pressed & J_B) {
            if (checkpoint_restore(&point, &run, sizeof run)) states_restart(&game, 5);
            elapsed = 0;
        } else if (game.paused) {
            states_enter(&game, 99);
        } else {
            if (countdown_tick(&run.pulse, 2)) run.events++;
            if (countdown_tick(&run.left, 0)) {
                elapsed++;
                states_enter(&game, 7);
            }
        }
        active = game.current;
        before = game.previous;
        remaining = (uint8_t)run.left;
        pulses = run.events;
      `,
    }),
  });
  await studio.run(await studio.build());
  assert.deepEqual([...(await studio.bytes("flags", 5))], [0, 1, 0, 0, 0]);
  const read = () => Promise.all(["active", "before", "remaining", "pulses", "elapsed"].map(name => studio.value(name)));
  await studio.step(["b"], 1);
  await studio.step([], 2);
  await studio.step(["start"], 2);
  await studio.step([], 12);
  assert.deepEqual(await read(), [5, 5, 4, 1, 0]);
  await studio.step(["start"], 6);
  assert.deepEqual(await read(), [7, 5, 0, 4, 1]);
  await studio.step([], 1);
  await studio.step(["start"], 1);
  await studio.step(["b"], 1);
  assert.deepEqual(await read(), [5, 5, 6, 0, 0]);
  await studio.step([], 2);
  assert.deepEqual(await read(), [5, 5, 4, 1, 0]);
});

test("camera: dead zone, bounded tracking, snapping, negative and smaller worlds", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("camera")),
    "src/main.c": harness({
      includes: ["camera.h"],
      top: "int16_t origins[9];",
      setup: `
        origins[0] = camera_follow(100, 164, 64, 96, 500, 4);
        origins[1] = camera_follow(100, 196, 64, 96, 500, 4);
        origins[2] = camera_follow(100, 198, 64, 96, 500, 4);
        origins[3] = camera_follow(100, 0, 64, 96, 500, 4);
        origins[4] = camera_follow(100, 400, 64, 96, 500, 0);
        origins[5] = camera_follow(498, 700, 64, 96, 500, 4);
        origins[6] = camera_follow(2, -20, 64, 96, 500, 4);
        origins[7] = camera_follow(10, 160, 64, 96, -20, 4);
        origins[8] = camera_follow(200, 400, 64, 96, 50, 4);
      `,
    }),
  });
  await studio.run(await studio.build());
  const data = await studio.bytes("origins", 18);
  assert.deepEqual(Array.from({ length: 9 }, (_, i) => data.readInt16LE(i * 2)), [100, 100, 102, 96, 304, 500, 0, 0, 50]);
});

test("score: combo expiry, multiplier ceiling, saturation and drawing only changed HUD values", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("score", "combo", "hud_value", "hud", "input")),
    "src/main.c": harness({
      includes: ["score.h", "combo.h", "hud_value.h", "hud.h", "input.h"],
      top: "uint16_t points, sums[4]; combo_t chain; hud_value_t field; uint8_t draws;",
      setup: `
        sums[0] = score_add(200, 4500, 12);
        sums[1] = score_add(65530, 8, 1);
        sums[2] = score_add(0, 32768, 2);
        sums[3] = score_add(50, 100, 0);
        set_bkg_palette(HUD_PALETTE, 1, hud_colors);
        hud_init(1);
      `,
      loop: `
        input_update();
        combo_tick(&chain);
        if (input_pressed & J_A) points = score_add(points, 10, combo_hit(&chain, 6, 2));
        if (input_pressed & J_B) field.valid = 0;
        draws += hud_value_draw(&field, 0, 0, points, 5);
      `,
    }),
  });
  await studio.run(await studio.build());
  const data = await studio.bytes("sums", 8);
  assert.deepEqual(Array.from({ length: 4 }, (_, i) => data.readUInt16LE(i * 2)), [54200, 65535, 65535, 50]);
  await studio.step([], 6);
  const initial = await studio.screen();
  assert.equal(await studio.value("draws"), 1);
  for (const total of [10, 30, 50]) {
    await studio.step(["a"], 1);
    await studio.step([], 2);
    assert.equal(await studio.value("points", 2), total);
  }
  await studio.step([], 6);
  assert.equal(await studio.value("draws"), 4);
  assert.notDeepEqual((await studio.screen()).data, initial.data);
  await studio.step(["a"], 1);
  await studio.step(["b"], 3);
  assert.equal(await studio.value("points", 2), 60);
  assert.equal(await studio.value("draws"), 6);
});
