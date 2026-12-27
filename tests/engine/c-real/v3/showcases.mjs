import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, fixture, skip } from "./fixture.mjs";

// Each game owns its routes. Check the actual build response and rendered frames here.
async function play(t, name, files) {
  const { build, images } = await compose(t, await fixture(`showcases/${name}`), files);
  assert.equal(build.verification, "passed");
  assert.deepEqual(build.diagnostics ?? [], []);
  const runs = Object.fromEntries(build.routeChecks.results.map((row) => [row.name, row]));
  function screen(route) {
    const { image } = runs[route].screens.at(-1);
    const png = PNG.sync.read(images[image - 1]);
    assert.equal(png.width, 160);
    assert.equal(png.height, 144);
    return png.data;
  }
  return { runs, screen };
}

test("Starwake clears a formation under fire without losing a frame", { skip }, async (t) => {
  const { runs, screen } = await play(t, "starwake");
  const { event, damage, late } = runs.strafe.metrics;
  assert.equal(event.count, 5);
  assert.equal(damage.count, 1);
  assert.equal(late, 0);
  const opening = screen("opening");
  const clear = screen("clear");
  // The planet stays fixed while the cannon disappears and the HUD changes.
  const pixel = (data, x, y) => data.readUInt32BE((y * 160 + x) * 4);
  assert.equal(pixel(opening, 120, 26), pixel(clear, 120, 26));
  assert.notEqual(pixel(opening, 120, 26), pixel(opening, 157, 3));
  assert.notEqual(pixel(opening, 80, 26), pixel(clear, 80, 26));
  assert.notDeepEqual(opening.subarray(-1280), clear.subarray(-1280));
});

test("Pocket Circuit times two scrolling laps, rivals, a missed start and a retry", { skip }, async (t) => {
  const { runs, screen } = await play(t, "pocket_circuit");
  const { late, event } = runs.pace.metrics;
  assert.equal(event.count, 2);
  assert.equal(late, 0);
  // Compare the playfield independently of the ticking lap counter.
  const field = (route) => screen(route).subarray(0, 160 * 136 * 4);
  assert.ok(!field("grid").equals(field("bay")));
  assert.ok(!field("bay").equals(field("circuit")));
});

test("Rustfall demands a double jump, survives retry and extinguishes the furnace vents", { skip }, async (t) => {
  const { screen } = await play(t, "rustfall");
  const vent = (route) => screen(route).subarray((72 * 160 + 112) * 4, (72 * 160 + 144) * 4);
  assert.notDeepEqual(vent("gate"), vent("cool"));
});

test("Emberwood tracks a dialogue promise, two distant lights and equipment after restart", { skip }, async (t) => {
  const { runs, screen } = await play(t, "emberwood");
  assert.equal(runs.restored.boot, "retained");
  const forest = (route) => screen(route).subarray(0, 4 * 160 * 96);
  assert.notDeepEqual(forest("home"), forest("north"));
  assert.notDeepEqual(forest("north"), forest("shrine"));
});

test("Glasshouse uses a local replay plugin to latch two gates and clears its history on reset", { skip }, async (t) => {
  const files = {};
  for (const file of ["plugin.json", "src/plugin.c"]) {
    const url = new URL(`../../fixtures/v3/showcases/local.echo/${file}`, import.meta.url);
    files[`assets/plugins/local.echo/${file}`] = await readFile(url, "utf8");
  }
  const { screen } = await play(t, "glasshouse", files);
  const rail = (route) => screen(route).subarray(4 * 160 * 32, 4 * 160 * 40);
  assert.notDeepEqual(rail("dome"), rail("pair"));
  assert.notDeepEqual(rail("pair"), rail("open"));
});
