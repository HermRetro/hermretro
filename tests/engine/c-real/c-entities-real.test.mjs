import assert from "node:assert/strict";
import test from "node:test";
import { MISSING, playPieces } from "./c-skill-support.mjs";

test("pool: exhaustion, duplicate release, empty and full 255-slot pools", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["pool"], {
    top: "pool_t pool; uint8_t slots[255], result[10];",
    setup: `
      pool_init(&pool, slots, 0);
      result[0] = pool_take(&pool);
      pool_init(&pool, slots, 2);
      result[1] = pool_take(&pool);
      result[2] = pool_take(&pool);
      result[3] = pool_take(&pool);
      pool_release(&pool, 0);
      pool_release(&pool, 0);
      pool_release(&pool, POOL_NONE);
      result[4] = pool_live(&pool, 0);
      result[5] = pool_take(&pool);
      result[6] = pool_take(&pool);
      result[7] = pool_live(&pool, 1);
      pool_init(&pool, slots, 255);
      for (uint8_t i = 0; i < 255; i++) result[8] = pool_take(&pool);
      result[9] = pool_take(&pool);
    `,
  });
  assert.deepEqual([...(await studio.bytes("result", 10))], [255, 0, 1, 255, 0, 0, 255, 1, 254, 255]);
});

test("spawn and projectiles: wait for a free slot, test hits on the last step, retire without wrapping", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["pool", "spawn", "projectile", "overlap"], {
    top: `
      pool_t pool;
      uint8_t link, events[7], hits, shots;
      uint16_t spawn_wait;
      projectile_t shot;
      overlap_box_t target, tip;
    `,
    setup: `
      pool_init(&pool, &link, 1);
      target.x = 6;
      target.y = -3;
      target.w = target.h = 3;
      tip.w = tip.h = 2;
      for (uint8_t i = 0; i < 7; i++) {
          if (spawn_tick(&spawn_wait, 2, !pool_live(&pool, 0))) {
              pool_take(&pool);
              shot.x = shot.y = 0;
              shot.vx = 2;
              shot.vy = -1;
              shot.life = 3;
              shots++;
          }
          if (projectile_step(&shot)) {
              tip.x = shot.x;
              tip.y = shot.y;
              hits += overlap_test(&target, &tip);
          }
          if (!shot.life) pool_release(&pool, 0);
          events[i] = shots * 10 + hits;
      }
      shot.x = INT16_MAX;
      shot.y = 0;
      projectile_step(&shot);
    `,
  });
  assert.deepEqual([...(await studio.bytes("events", 7))], [10, 10, 11, 21, 21, 22, 32]);
  const shot = await studio.bytes("shot", 7);
  assert.equal(shot.readInt16LE(0), 32767);
  assert.equal(shot[6], 0);
});

test("overlap and pickups: edges, empty boxes, distant coordinates, one-shot and timed return", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["overlap", "pickup"], {
    top: "overlap_box_t a, b; uint16_t once, timed; uint8_t checks[11];",
    setup: `
      a.w = a.h = b.w = b.h = 2;
      a.x = -2;
      checks[0] = overlap_test(&a, &b);
      b.x = -1;
      checks[1] = overlap_test(&b, &a);
      b.w = 0;
      checks[2] = overlap_test(&a, &b);
      b.w = 2;
      a.x = INT16_MAX;
      b.x = INT16_MIN;
      checks[3] = overlap_test(&a, &b);
      checks[4] = pickup_tick(&once, 1, 0);
      checks[5] = pickup_tick(&once, 1, 0);
      checks[6] = pickup_tick(&timed, 1, 2);
      checks[7] = pickup_tick(&timed, 1, 2);
      checks[8] = pickup_tick(&timed, 0, 2);
      checks[9] = pickup_tick(&timed, 1, 2);
      once = 0;
      checks[10] = pickup_tick(&once, 1, 0);
    `,
  });
  assert.deepEqual([...(await studio.bytes("checks", 11))], [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1]);
});

test("patrol and pursuit: reverse at bounds and approach or flee to a chosen distance", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["patrol", "pursuit"], {
    top: "patrol_t path; int16_t values[12]; uint8_t turns;",
    setup: `
      for (uint8_t i = 0; i < 5; i++) {
          turns += patrol_step(&path, -4, 4, 3);
          values[i] = path.position;
      }
      values[5] = pursuit_axis(-4, 3, 8, 2);
      values[6] = pursuit_axis(2, 3, 8, 2);
      values[7] = pursuit_axis(9, 3, -8, 7);
      values[8] = pursuit_axis(2, 3, -2, 0);
      values[9] = pursuit_axis(INT16_MAX, INT16_MIN, 8, 0);
      values[10] = pursuit_axis(10, 10, -5, 0);
      values[11] = pursuit_axis(30, 0, -4, 12);
    `,
  });
  const data = await studio.bytes("values", 24);
  assert.deepEqual(Array.from({ length: 12 }, (_, i) => data.readInt16LE(i * 2)), [3, 4, 1, -2, -4, 5, 0, 1, -2, -8, 0, 0]);
  assert.equal(await studio.value("turns"), 2);
});

test("particles: independent signed motion, gravity saturation and expiration", { skip: MISSING }, async (t) => {
  const studio = await playPieces(t, ["particles"], {
    top: "particle_t spark, dust; uint8_t moves;",
    setup: `
      spark.vx = -2;
      spark.vy = -3;
      spark.life = 3;
      dust.life = 2;
      dust.vy = 126;
      for (uint8_t i = 0; i < 5; i++) {
          moves += particle_step(&spark, 2);
          particle_step(&dust, 3);
      }
    `,
  });
  const spark = await studio.bytes("spark", 7);
  assert.equal(spark.readInt16LE(0), -6);
  assert.equal(spark.readInt16LE(2), -3);
  assert.equal(await studio.value("moves"), 3);
  assert.equal((await studio.bytes("dust", 7)).readInt16LE(2), 253);
});
