import assert from "node:assert/strict";
import test from "node:test";

import { mountPlayerControls } from "../../../engine/src/web-annotations/player.js";
import { connectPlayerControl } from "../../../engine/src/web-annotations/remote.js";
import { captureSaveState, serializeSaveState } from "../../../engine/src/web-annotations/save-state.js";
import { playerWindow } from "./player-browser.mjs";
import { gamePlayer } from "./player-emulator.mjs";

// Use the actual player, history menu and state codec. Advance only the control
// poll, leaving the asynchronous browser verification and rendering intact.
async function desktop(t, onInitialize = () => {}) {
  const browser = playerWindow(t);
  document.documentElement.dataset.hrUi = "inline";
  const game = gamePlayer(t, { input: true });
  const { player } = game;
  player.getExtRam = () => new Uint8Array();
  const identity = { romSha256: game.romSha256, runtimeSha256: game.runtimeSha256, sourceRevision: "b".repeat(40) };
  const saved = serializeSaveState(await captureSaveState(player, { ...identity, cartridgeType: 0 }));
  game.state(9);
  const context = { ...identity, romPath: "rom/game.gb", captures: { generation: "d".repeat(32) } };
  const controls = mountPlayerControls(document.querySelector("#mainCanvas"), player, context, () => true);
  const polls = [];
  const reads = [];
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  const schedule = globalThis.setTimeout;
  let wake;
  let ready;
  t.mock.method(globalThis, "setTimeout", (callback, delay, ...args) => {
    if (delay !== 750 && delay !== 3000) return schedule(callback, delay, ...args);
    wake = callback;
    ready.resolve(delay);
  });
  const advance = async (trigger) => {
    ready = Promise.withResolvers();
    trigger();
    assert.equal(await ready.promise, 750, "the poll completed without a retry");
    return polls.at(-1);
  };
  const id = "f".repeat(64);
  const fetch = globalThis.fetch;
  browser.faults.set("rom/game.gb", async () => new Response(game.rom));
  browser.faults.set("js/binjgb.wasm", async () => new Response(game.runtime));
  globalThis.fetch = async (url, init) => {
    if (!init) return fetch(url);
    if (init.method === "POST") {
      const poll = JSON.parse(init.body);
      polls.push(poll);
      if (poll.recordingStatus?.retireId) return Response.json({ recording: { retired: poll.recordingStatus.retireId } });
      if (poll.initialize) {
        onInitialize();
        return Response.json({ initialState: poll.freshStart ? null : saved });
      }
      return Response.json(poll.snapshot ? { snapshotSaved: true } : {});
    }
    reads.push({ url, init });
    if (url.endsWith("/codex-states")) return Response.json({ states: [{ id, createdAt: new Date().toISOString() }] });
    return new Response(saved);
  };
  let beforeRestart;
  const register = controls.beforeRestart;
  controls.beforeRestart = (prepare) => {
    beforeRestart = prepare;
    register(prepare);
  };
  const disconnect = connectPlayerControl({ context, controls, player, current: () => true });
  browser.unload.push(() => {
    disconnect();
    controls.dispose();
  });
  return {
    game,
    controls,
    player,
    polls,
    reads,
    root: document.querySelector(".codex-game-view"),
    attach: (changes = {}) =>
      advance(() => {
        const detail = { ...identity, token: "a".repeat(64), port: 14001, recover: true, ...changes };
        document.dispatchEvent(new window.CustomEvent("hermretro-preview", { detail }));
      }),
    advance: (by) => {
      now += by;
      return advance(wake);
    },
    restart: () => {
      const retired = beforeRestart();
      wake();
      return retired;
    },
  };
}

test("a fresh attached Desktop frame reopens paused, then saves changed progress every five seconds", async (t) => {
  const frame = await desktop(t);
  assert.equal((await frame.attach()).freshStart, false);
  assert.equal(frame.game.loaded(), 1);
  assert.equal(frame.player.isPaused, true);
  assert.equal(frame.root.dataset.history, "true");
  assert.equal((await frame.advance(5000)).snapshot, undefined);
  frame.player.resume();
  frame.player.ticks += 70_224;
  assert.ok((await frame.advance(1)).snapshot);
  frame.player.ticks += 70_224;
  assert.equal((await frame.advance(4999)).snapshot, undefined);
  assert.ok((await frame.advance(1)).snapshot);
  assert.equal((await frame.advance(5000)).snapshot, undefined);
  await frame.restart();
  assert.ok(frame.polls.at(-1).recordingStatus.retireId);
  assert.equal(frame.root.dataset.history, undefined);
});

test("a released button still prevents rollback when a new Desktop frame attaches", async (t) => {
  const frame = await desktop(t);
  frame.player.module._set_joyp_A(frame.player.e, 1);
  frame.player.module._set_joyp_A(frame.player.e, 0);
  assert.equal((await frame.attach()).freshStart, true);
  assert.equal(frame.game.loaded(), 9);
  assert.equal(frame.player.isPaused, false);
});

test("a key pressed while recovery is in flight keeps live Desktop play intact", async (t) => {
  const frame = await desktop(t, () => {
    document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "z", bubbles: true }));
    document.body.dispatchEvent(new KeyboardEvent("keyup", { key: "z", bubbles: true }));
  });
  assert.equal((await frame.attach()).freshStart, false);
  assert.equal(frame.game.loaded(), 9);
  assert.equal(frame.player.isPaused, false);
});

test("an already running Desktop game never recovers, including on a second binding", async (t) => {
  const frame = await desktop(t);
  assert.equal((await frame.attach({ recover: false })).freshStart, true);
  assert.equal((await frame.attach({ token: "2".repeat(64) })).freshStart, true);
  assert.equal(frame.game.loaded(), 9);
  assert.equal(frame.player.isPaused, false);
});

test("a refused retirement releases Desktop's battery hold without restarting", async (t) => {
  const frame = await desktop(t);
  await frame.attach({ recover: false });
  frame.controls.beginRecordingRetirement = () => {
    throw new Error("Finish the original recording or capture before restarting.");
  };
  const restart = frame.root.querySelector('[data-action="restart"]');
  const cancelled = Promise.withResolvers();
  document.addEventListener("hermretro-restart-complete", cancelled.resolve, { once: true });
  restart.click();
  assert.equal(restart.dataset.restarting, "true");
  await cancelled.promise;
  assert.equal(restart.dataset.restarting, undefined);
  assert.equal(frame.root.dataset.history, "true");
  assert.equal(frame.game.loaded(), 9);
});

test("a Desktop restart skips recovery and still lets a player choose a state in the inline menu", async (t) => {
  const frame = await desktop(t);
  t.mock.method(performance, "getEntriesByType", () => [{ type: "reload" }]);
  assert.equal((await frame.attach()).freshStart, true);
  assert.equal(frame.game.loaded(), 9);
  frame.root.querySelector('[data-action="history"]').click();
  await new Promise((resolve) => setImmediate(resolve));
  const choice = frame.root.querySelector(":scope > .cgv-history:not([hidden]) .cgv-history-item");
  assert.ok(choice);
  window.dispatchEvent(new window.Event("blur"));
  assert.equal(choice.closest(".cgv-history").hidden, false);
  const rendered = Promise.withResolvers();
  frame.player.video.renderTexture = rendered.resolve;
  choice.click();
  await rendered.promise;
  assert.equal(frame.game.loaded(), 1);
  assert.equal(frame.player.isPaused, true);
  assert.equal(frame.reads.length, 2);
  for (const { url, init } of frame.reads) {
    assert.ok(url.startsWith(`http://127.0.0.1:14001/${"a".repeat(64)}/codex-states`));
    assert.equal(init.mode, "cors");
    assert.equal(init.credentials, "omit");
    assert.equal(init.headers["X-Codex-Preview-State"], "1");
  }
});

test("a state with different cartridge RAM rolls back and cannot replace the Desktop battery or history", async (t) => {
  const frame = await desktop(t);
  frame.player.getExtRam = () => Uint8Array.of(frame.game.loaded());
  assert.equal((await frame.attach()).freshStart, false);
  assert.equal(frame.game.loaded(), 9);
  assert.equal(frame.game.log.filter((event) => event === "state read").length, 2);
  assert.equal(frame.root.dataset.history, "true");
  frame.player.ticks += 70_224;
  assert.equal((await frame.advance(5000)).snapshot, undefined);
});
