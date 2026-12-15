import assert from "node:assert/strict";
import test from "node:test";
import { playerDevice, runBatch } from "../../../tools/engine/compare_capture.batch.mjs";

const registry = `+-o Chromatic - Player 01@01140000  <class IOUSBHostDevice, id 0xffffffffffffff01, registered, active>
      "idProduct" = 257
      "idVendor" = 14158`;
const device = playerDevice(registry);
const granted = { video: "authorized", audio: "authorized" };
const paired = { videoDeviceId: "0x1140000374E0101", audioDeviceId: "usb" };

test("USB identity binds the location, model and full registry instance", () => {
  assert.deepEqual(device, { instance: "0xffffffffffffff01", videoId: paired.videoDeviceId.toLowerCase() });
  for (const invalid of ["", registry + "\n" + registry, registry.replace("257", "258"),
    registry.replace("14158", "1"), registry.replace("01140000", "0")]) {
    assert.throws(() => playerDevice(invalid));
  }
});

test("one approval covers exactly nine ordered clips with per-action profile checks", async () => {
  const approvals = [], clips = [];
  await runBatch((request) => approvals.push(request), async (name, trial) => {
    const selection = trial.mode === "paired" ? paired : { videoDeviceId: paired.videoDeviceId };
    const permissions = trial.mode === "paired" ? granted : { ...granted, audio: "denied" };
    await trial.authorize("connect", selection, permissions);
    await trial.verify({ selection, permissions });
    await trial.authorize("start_recording", selection, permissions);
    clips.push([name, trial.mode, trial.durationMs]);
    return { durationVerified: true };
  }, () => device);
  assert.deepEqual(approvals, [{ action: "comparison_batch" }, ...Array(18).fill(undefined)]);
  assert.deepEqual(clips, [["paired", 45000], ["video", 45000], ["paired", 600000]].flatMap(([mode, ms]) =>
    ["Shipped", "Candidate", "Accelerated"].map((name) => [name, mode, ms])));
});

test("denial, failed preflight and failed verification never advance", async () => {
  for (const fail of ["deny", "disabled", "duration"]) {
    let calls = 0;
    await assert.rejects(runBatch((request) => {
      if (fail === (request ? "deny" : "disabled")) throw Error(fail);
    }, async (_, trial) => {
      calls++;
      await trial.authorize("connect", paired, granted);
      await trial.authorize("start_recording", paired, granted);
      return { durationVerified: false };
    }, () => device), fail === "duration" ? /stopped/ : new RegExp(fail));
    assert.equal(calls, fail === "deny" ? 0 : 1);
  }
});

test("each disallowed operation fails on the first trial", async () => {
  const faults = {
    repeat: /Unexpected batch operation/,
    skip: /Unexpected batch operation/,
    expired: /expired/,
    instance: /changed/,
    audio: /changed/,
    video: /changed/,
    microphoneDenied: /permission/,
    cameraDenied: /permission/,
  };
  for (const [fault, expected] of Object.entries(faults)) {
    let now = 0, current = device, calls = 0;
    await assert.rejects(runBatch(() => {}, async (_, trial) => {
      calls++;
      if (fault !== "skip") await trial.authorize("connect", paired, granted);
      if (fault === "expired") now = 45 * 60000 - 46000;
      if (fault === "instance") current = { ...device, instance: "0xffffffffffffff02" };
      const selection = { ...paired }, permissions = { ...granted };
      if (fault === "audio") selection.audioDeviceId = "other";
      if (fault === "video") selection.videoDeviceId = "other";
      if (fault === "microphoneDenied") permissions.audio = "denied";
      if (fault === "cameraDenied") permissions.video = "denied";
      await trial.authorize(fault === "repeat" ? "connect" : "start_recording", selection, permissions);
      assert.fail("the faulty authorization succeeded");
    }, () => current, () => now), expected);
    assert.equal(calls, 1);
  }
});

test("a late final report cannot pass after the approval expires", async () => {
  let now = 0, clips = 0;
  await assert.rejects(runBatch(() => {}, async (_, trial) => {
    const selection = trial.mode === "paired" ? paired : { videoDeviceId: paired.videoDeviceId };
    await trial.authorize("connect", selection, granted);
    await trial.authorize("start_recording", selection, granted);
    if (++clips === 9) now = 45 * 60000;
    return { durationVerified: true };
  }, () => device, () => now), /expired/);
  assert.equal(clips, 9);
});
