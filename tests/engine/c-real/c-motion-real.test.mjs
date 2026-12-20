// Exercise the editable pieces with the real GBDK and PyBoy, including midair changes of direction.
import assert from "node:assert/strict";
import test from "node:test";
import { cStudio, harness, MISSING, pieces } from "./c-skill-support.mjs";

test("motion: horizontal thrust, coasting and reversal leave the fall independent", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("motion", "input")),
    "src/main.c": harness({
      includes: ["motion.h", "input.h"],
      top: "int16_t vx, vy;",
      loop: `
        int16_t target = 0;
        input_update();
        if (input_held & J_RIGHT) target = 10;
        if (input_held & J_LEFT) target = -10;
        vx = motion_steer(vx, target, 4, input_held & J_B ? 0 : 3);
        if (input_pressed & J_A) vy = -10;
        vy = motion_gravity(vy, 3, 8);
      `,
    }),
  });
  await studio.run(await studio.build());
  async function check(buttons, frames, x, y) {
    await studio.step(buttons, frames);
    assert.equal((await studio.bytes("vx", 2)).readInt16LE(), x);
    assert.equal((await studio.bytes("vy", 2)).readInt16LE(), y);
  }
  await check(["right", "a"], 1, 4, -7);
  await check(["right"], 2, 10, -1);
  await check(["b"], 1, 10, 2);
  await check(["left"], 3, -2, 8);
  await check(["left"], 3, -10, 8);
  await check([], 4, 0, 8);
});

test("jump: last buffered and coyote frames count once, late presses miss", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("jump_window")),
    "src/main.c": harness({
      includes: ["jump_window.h"],
      top: "jump_t early, late, edge, missed; uint8_t fire[12];",
      setup: `
        fire[0] = jump_take(&early, 1, 0, 2, 0);
        fire[1] = jump_take(&early, 0, 0, 2, 0);
        fire[2] = jump_take(&early, 0, 1, 2, 0);
        fire[3] = jump_take(&early, 0, 1, 2, 0);
        jump_take(&late, 1, 0, 1, 0);
        jump_take(&late, 0, 0, 1, 0);
        fire[4] = jump_take(&late, 0, 1, 1, 0);
        fire[5] = jump_take(&edge, 0, 1, 0, 2);
        fire[6] = jump_take(&edge, 0, 0, 0, 2);
        fire[7] = jump_take(&edge, 1, 0, 0, 2);
        fire[8] = jump_take(&edge, 1, 0, 0, 2);
        jump_take(&missed, 0, 1, 0, 1);
        jump_take(&missed, 0, 0, 0, 1);
        fire[9] = jump_take(&missed, 1, 0, 0, 1);
        fire[10] = jump_take(&missed, 1, 1, 0, 0);
        fire[11] = jump_take(&missed, 1, 0, 0, 0);
      `,
    }),
  });
  await studio.run(await studio.build());
  assert.deepEqual([...(await studio.bytes("fire", 12))], [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0]);
});

test("impact: a floor bounce preserves horizontal motion, knockback saturates", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("impact", "body")),
    "src/main.c": harness({
      includes: ["impact.h", "body.h"],
      top: `
        body_t actor;
        int16_t results[8];
        static uint8_t floor_at(uint8_t x, uint8_t y) { return x >= 20 || y >= 3; }
      `,
      setup: `
        actor.x = actor.y = BODY_PX(16);
        actor.w = actor.h = 8;
        actor.vx = 6;
        actor.vy = 32;
        if (body_move(&actor, floor_at) & BODY_HIT_DOWN) actor.vy = impact_bounce(32, 8);
        results[0] = actor.vx;
        results[1] = actor.vy;
        results[2] = impact_bounce(-9, 2);
        results[3] = impact_bounce(-5, 5);
        results[4] = impact_push(-8, 10, 16);
        results[5] = impact_push(32760, 10, 128);
        results[6] = impact_push(-32760, -10, 128);
        results[7] = impact_bounce(INT16_MIN, 0);
      `,
    }),
  });
  await studio.run(await studio.build());
  const values = await studio.bytes("results", 16);
  assert.deepEqual(Array.from({ length: 8 }, (_, i) => values.readInt16LE(i*2)), [6, -24, 7, 0, 2, 128, -128, 32767]);
});

test("animation and facing: timed loops, one-shots, clip changes and independent actors", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("animation", "facing")),
    "src/main.c": harness({
      includes: ["animation.h", "facing.h"],
      top: `
        const animation_frame_t walk[] = {{3, 2}, {7, 1}}, land[] = {{6, 1}, {4, 2}};
        const animation_clip_t moving = {walk, 2, 1}, landing = {land, 2, 0};
        animation_t a, b;
        uint8_t images[12], direction[7];
      `,
      setup: `
        for (uint8_t i = 0; i < 4; i++) images[i] = animation_tick(&a, &moving);
        images[4] = animation_tick(&a, &landing);
        images[5] = animation_tick(&a, &landing);
        images[6] = a.done;
        images[7] = animation_tick(&a, &landing);
        images[8] = a.done;
        images[9] = animation_tick(&a, &landing);
        images[10] = animation_tick(&b, &moving);
        animation_restart(&a);
        images[11] = animation_tick(&a, &landing);
        direction[0] = facing_turn(FACING_RIGHT, -4, 2);
        direction[1] = facing_turn(direction[0], 0, 0);
        direction[2] = facing_turn(direction[1], 1, -3);
        direction[3] = facing_turn(direction[2], 2, 2);
        direction[4] = facing_flip(0, -1);
        direction[5] = facing_flip(direction[4], 0);
        direction[6] = facing_flip(direction[5], 1);
      `,
    }),
  });
  await studio.run(await studio.build());
  assert.deepEqual([...(await studio.bytes("images", 12))], [3, 3, 7, 3, 6, 4, 0, 4, 1, 4, 3, 6]);
  assert.deepEqual([...(await studio.bytes("direction", 7))], [1, 1, 3, 2, 1, 1, 0]);
});
