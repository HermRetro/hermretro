import assert from "node:assert/strict";
import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { installedRecorder, launchNativeHelper } from "../../../engine/src/device/native-capture-launch.js";
import { preflightBatch, shippedPin } from "../../../tools/engine/compare_capture.batch.mjs";

const names = ["Shipped", "Candidate", "Accelerated"];
const unknown = "not_determined";
const granted = { video: "authorized", audio: "authorized" };

function fixture(reply, failClose = false) {
  const events = [];
  const launch = Object.fromEntries(names.map((name) => [name, async () => {
    events.push("launch " + name);
    return {
      async request(action, { media } = {}) {
        events.push(media ? action + " " + media : action);
        return {
          sessionId: "95f774c3-de56-4548-a379-3d0170318ca4", stateSequence: 1,
          connection: "disconnected", source: null, selection: null, recording: null,
          latestFrame: null, lastError: null, ...reply(name, media),
        };
      },
      async close() {
        events.push("close");
        if (failClose) throw Error("unconfirmed release");
      },
    };
  }]));
  return { events, launch };
}

test("permission preflight asks only for undecided media, then checks all three fresh launches", async () => {
  const access = { video: unknown, audio: unknown };
  const { events, launch } = fixture((name, media) => {
    if (media) access[media] = "authorized";
    return { permissions: name === "Candidate" ? access : granted };
  });
  await preflightBatch(launch, () => events.push("profile"));
  const read = (name) => ["launch " + name, "permission_status", "close"];
  assert.deepEqual(events, [
    ...read("Shipped"), "launch Candidate", "permission_status",
    "profile", "request_permission video", "profile", "request_permission audio", "close",
    ...read("Accelerated"), ...names.flatMap(read),
  ]);
});

test("refusal, disabled hardware and uncertain release stop preflight before another launch", async () => {
  for (const fault of ["denied", "restricted", "disabled", "undecided", "close", "connected"]) {
    const { events, launch } = fixture(() => ({
      permissions: { video: fault === "close" ? "authorized" : unknown,
        audio: ["denied", "restricted"].includes(fault) ? fault : "authorized" },
      connection: fault === "connected" ? "connected" : "disconnected",
    }), fault === "close");
    await assert.rejects(preflightBatch(launch, () => {
      if (fault === "disabled") throw Error("disabled");
    }), /denied|restricted|disabled|not_determined|release|idle/);
    assert.equal(events.at(-1), "close");
    assert.deepEqual(events.filter((e) => e.startsWith("launch")), ["launch Shipped"]);
    assert.equal(events.includes("request_permission video"), fault === "undecided");
  }
});

test("access lost on relaunch cannot trigger another prompt", async () => {
  let replies = 0;
  const { events, launch } = fixture(() => ({
    permissions: ++replies === 4 ? { ...granted, audio: unknown } : granted,
  }));
  await assert.rejects(preflightBatch(launch, assert.fail), /Shipped audio access/);
  assert.equal(events.filter((e) => e === "close").length, 4);
  assert.equal(events.some((e) => e.startsWith("request_permission")), false);
});

test("the shipped pin survives a manifest change and refuses other helper paths", async (t) => {
  const root = await realpath(await mkdtemp(path.join(os.tmpdir(), "hr-pin-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  const filename = path.join(root, "manifest.json");
  const manifest = { protocolVersion: 1, file: "chromatic-capture-helper", sha256: "5f9ed0e95ccefd318207ff12ce7a2fd7523a8d3f0578b548f8c2c2ab441d19a7" };
  const write = (extra) => writeFile(filename, JSON.stringify({ ...manifest, ...extra }));
  await write({});
  const pin = await shippedPin(filename);
  await write({ sha256: "b".repeat(64) });
  assert.deepEqual(pin, { executable: path.join(root, manifest.file), sha256: manifest.sha256 });
  for (const change of [{ file: "../other" }, { sha256: "b".repeat(64) }, { sha256: "bad" }, { protocolVersion: 2 }, { extra: true }]) {
    await write(change);
    await assert.rejects(shippedPin(filename), /manifest/);
  }
});

test("a leased worker selects only an approved recorder under its dependency root", async (t) => {
  const root = await realpath(await mkdtemp(path.join(os.tmpdir(), "hr-release-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  const runtime = path.join(root, "engine-runtime-fixture");
  const folder = path.join(runtime, "native/capture/macos");
  await mkdir(folder, { recursive: true });
  const digest = "d".repeat(64);
  const write = protocolVersion => writeFile(path.join(folder, "recorder.json"),
    JSON.stringify({ releases: [{ protocolVersion, executableSHA256: digest }] }));
  await write(1);
  assert.equal(installedRecorder(runtime, undefined), undefined);
  assert.equal(installedRecorder(runtime, "a".repeat(64)), undefined);
  assert.deepEqual(installedRecorder(runtime, digest), {
    executable: path.join(root, "engine-recorder/hermretro-recorder"), sha256: digest,
  });
  await write(2);
  assert.equal(installedRecorder(runtime, digest), undefined);
  await assert.rejects(launchNativeHelper({ platform: "darwin", arch: "arm64" }), /unavailable/);
});
