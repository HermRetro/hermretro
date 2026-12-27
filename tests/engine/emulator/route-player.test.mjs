import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { RoutePlayer } from "../../../engine/src/emulator/route-player.js";

const rom = service => path.join(service.projectRoot, "game.gbc");

test("route builds share only a private worker, serialize edits and close after in-flight work", async t => {
  const player = new RoutePlayer();
  t.after(() => player.close());
  const first = await player.play("first", async service => {
    assert.equal(await readFile(rom(service), "utf8"), "first");
    return service;
  });
  await assert.rejects(access(rom(first)), { code: "ENOENT" });
  const edits = ["second", "third"].map(bytes => player.play(bytes, async service => {
    assert.equal(service, first);
    assert.equal(await readFile(rom(service), "utf8"), bytes);
    return bytes;
  }));
  const closing = player.close();
  assert.throws(() => player.play("late", () => assert.fail()), /closing/);
  assert.deepEqual(await Promise.all(edits), ["second", "third"]);
  await closing;
  await assert.rejects(access(first.projectRoot), { code: "ENOENT" });
});

test("a failed route discards the workspace and a later build can play again", async t => {
  const player = new RoutePlayer();
  t.after(() => player.close());
  let root;
  await assert.rejects(player.play("bad", async service => {
    root = service.projectRoot;
    throw new Error("interrupted playback");
  }), /interrupted playback/);
  await assert.rejects(access(root), { code: "ENOENT" });
  await player.play("retry", async service => {
    assert.notEqual(service.projectRoot, root);
    assert.equal(await readFile(rom(service), "utf8"), "retry");
  });
});

test("the idle timer releases the last workspace", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const player = new RoutePlayer();
  t.after(() => player.close());
  const first = await player.play("first", async service => service);
  t.mock.timers.tick(90_000);
  const second = await player.play("second", async service => service);
  assert.notEqual(second, first);
  await assert.rejects(access(first.projectRoot), { code: "ENOENT" });
});
