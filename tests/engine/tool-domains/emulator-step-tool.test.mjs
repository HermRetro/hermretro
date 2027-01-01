// The tool is registered on a stand-in server, its emulator a stand-in whose step returns two genuine-looking samples.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";
import { withToolProfile } from "../../../engine/src/shared/offered.js";
import { emulatorWithStandIn } from "../emulator/emulator-fixture.mjs";

const { registerEmulatorTools } = await import("../../../engine/src/tool-domains/emulator.js");
const { toolResults } = await import("../../../engine/src/tool-domains/results.js");
const modretro = { "hermretro/modretro": true };

test("ModRetro boots without sound except for playtest recordings and requires the exact checkpoint ROM", async (t) => {
  const { emulator: service, root } = await emulatorWithStandIn(t);
  const romPath = path.join(root, "game.gb");
  await writeFile(romPath, "game");
  const handlers = new Map();
  const emulator = { service, perform: (action) => action(), run: (rom, options) => service.run(rom, options) };
  registerEmulatorTools(
    { registerTool: (name, _config, handler) => handlers.set(name, handler) },
    { emulator, ...toolResults },
  );
  async function boot(meta, recording) {
    const result = await withToolProfile(meta, () =>
      handlers.get("emulator_run")({ romPath, restart: true, recording }, { _meta: meta }),
    );
    assert.notEqual(result.isError, true, JSON.stringify(result.structuredContent));
    return result.structuredContent.params;
  }
  const playtest = { ...modretro, "hermretro/audio": true };
  assert.equal((await boot(modretro)).soundEmulated, false);
  assert.equal((await boot(modretro, {})).soundEmulated, false);
  assert.equal((await boot(playtest)).soundEmulated, false);
  assert.equal((await boot(playtest, {})).soundEmulated, undefined);
  assert.equal((await boot({})).soundEmulated, undefined);

  const restore = () => service.checkpointRestore({ checkpointId: "checkpoint-" + "1".repeat(32) });
  assert.equal((await withToolProfile(modretro, restore)).params.exactRom, true);
  assert.equal((await restore()).params.exactRom, undefined);
});

test("a boot image that cannot be scaled keeps the successful run and asks for an observation", async () => {
  const handlers = new Map();
  const boots = [];
  const emulator = {
    perform: (action) => action(),
    run: (romPath, options) => {
      boots.push({ romPath, ...options });
      return { frame: 120 };
    },
    service: { observe: () => ({ samples: [{ frame: 120, pngBase64: "broken" }] }) },
  };
  registerEmulatorTools(
    { registerTool: (name, _config, handler) => handlers.set(name, handler) },
    { emulator, ...toolResults },
  );
  const start = { romPath: "game.gbc", restart: true };
  const extra = { _meta: { "hermretro/runtime": 3 } };
  const result = await handlers.get("emulator_run")({ ...start, includeImages: true, scale: 4 }, extra);
  assert.deepEqual(boots, [start]);
  assert.notEqual(result.isError, true);
  assert.deepEqual(result.structuredContent, {
    frame: 120,
    imageDelivery: { status: "unavailable", recovery: "Use emulator_observe." },
  });
  assert.ok(!result.content.some((item) => item.type === "image"));
});

const SPAN = {
  recordingPath: "/game/artifacts/playtests/session-1",
  sessionId: "a".repeat(32),
  branchId: "branch-0001",
  fromActionIndex: 4,
  toActionIndex: 8,
  fromFrame: 100,
  toFrame: 130,
  fromPrefixPin: { eventCount: 4 },
  prefixPin: { eventCount: 8 },
  emptyInterval: false,
};

/** A sample of frame `frame`: a blank frame with its first pixel set to the frame number, and its real hash. */
function sample(frame, inputIndex) {
  const image = new PNG({ width: 160, height: 144 });
  image.data[0] = frame;
  const png = PNG.sync.write(image);
  return {
    frame,
    inputIndex,
    sha256: createHash("sha256").update(png).digest("hex"),
    sampledButtons: [],
    pngBase64: png.toString("base64"),
  };
}

/** The step tool, its stand-in step ending at frame 130 with samples at 115 and 130 and the recording span `span`. */
function stepTool(span = SPAN, meta) {
  const handlers = new Map();
  const observation = {
    romSha256: "c".repeat(64),
    frame: 130,
    startFrame: 100,
    advancedFrames: 30,
    activeButtons: [],
    appliedButtons: [],
    sampledButtons: [],
    samples: [sample(115, 0), sample(130, 1)],
    ...(span === undefined ? {} : { recordingSpan: span }),
  };
  const emulator = {
    perform: (action) => action(new AbortController().signal),
    service: { playStep: async () => observation },
  };
  registerEmulatorTools(
    { registerTool: (name, _config, handler) => handlers.set(name, handler) },
    { emulator, ...toolResults },
  );
  return (input) =>
    handlers.get("emulator_step")(
      { inputs: [{ buttons: ["right"], frames: 30, sample: true }], ...input },
      { signal: new AbortController().signal, _meta: meta },
    );
}

test("a compact step names each sample's frame and the recorded actions by session, branch and indices", async () => {
  const result = await stepTool()({ includeImages: false });
  assert.notEqual(result.isError, true, JSON.stringify(result.structuredContent));
  assert.deepEqual(result.structuredContent.samples, [
    { frame: 115, inputIndex: 0 },
    { frame: 130, inputIndex: 1 },
  ]);
  assert.deepEqual(result.structuredContent.recordingSpan, {
    sessionId: SPAN.sessionId,
    branchId: SPAN.branchId,
    fromActionIndex: 4,
    toActionIndex: 8,
  });
});

test("Guided step evidence stays private and leaves compact observations unchanged", async () => {
  const regular = await stepTool()({ includeImages: false });
  const guided = await stepTool(SPAN, { "hermretro/guided": true })({ includeImages: false });
  assert.deepEqual(guided.structuredContent, regular.structuredContent);
  assert.deepEqual(guided.content, regular.content);
  assert.equal(regular._meta?.["hermretro/guided"], undefined);
  const proof = guided._meta["hermretro/guided"];
  assert.equal(proof.romSha256, "c".repeat(64));
  assert.equal(proof.genuineEmulatorFrames, true);
  assert.equal(proof.inputPressed, true);
  assert.deepEqual(proof.samples, [115, 130].map((frame) => ({ sha256: sample(frame).sha256 })));
});

test("private input accounts for an early stop and a press followed by release", async () => {
  const step = stepTool(SPAN, { "hermretro/guided": true });
  const stopped = await step({ inputs: "-:30 a:1", includeImages: false });
  assert.equal(stopped._meta["hermretro/guided"].inputPressed, false);
  const full = await step({ inputs: "a:2 -:28", detail: "full", includeImages: false });
  assert.deepEqual(full._meta["hermretro/guided"], { inputPressed: true });
  assert.equal(full.structuredContent.inputPressed, undefined);
});

test("ModRetro returns the full sample evidence without the studio's input batch indices", async () => {
  const step = stepTool();
  const options = { detail: "full", includeImages: false };
  const result = await withToolProfile(modretro, () => step(options));
  assert.deepEqual(
    result.structuredContent.samples,
    [115, 130].map((frame) => ({ frame, sha256: sample(frame).sha256, sampledButtons: [] })),
  );
  assert.equal((await step(options)).structuredContent.samples[1].inputIndex, 1);
});

test("a compact step keeps a span's emptyInterval and drops its path, frames and pins", async () => {
  const result = await stepTool({ ...SPAN, toActionIndex: 4, emptyInterval: true })({ includeImages: false });
  assert.deepEqual(result.structuredContent.recordingSpan, {
    sessionId: SPAN.sessionId,
    branchId: SPAN.branchId,
    fromActionIndex: 4,
    toActionIndex: 4,
    emptyInterval: true,
  });
});

test("a compact contact sheet says only that it came or why not; full detail gives its layout and every hash", async () => {
  const step = stepTool();
  const compact = await step({ imageLayout: "contact-sheet" });
  assert.deepEqual(compact.structuredContent.contactSheet, { status: "available" });
  assert.equal(compact.content.filter((block) => block.type === "image").length, 1);
  const omitted = await step({ imageLayout: "contact-sheet", includeImages: false });
  assert.deepEqual(omitted.structuredContent.contactSheet, { status: "omitted", reason: "includeImages:false" });

  const full = await step({ imageLayout: "contact-sheet", detail: "full" });
  const sheet = full.structuredContent.contactSheet;
  assert.equal(sheet.provenance, "emulator-sample-contact-sheet");
  assert.deepEqual(
    sheet.tiles.map((tile) => tile.sha256),
    [sample(115).sha256, sample(130).sha256],
  );
  assert.deepEqual(sheet.sampleIndices, [0, 1]);
  assert.deepEqual(
    full.structuredContent.samples.map((item) => item.sha256),
    [sample(115).sha256, sample(130).sha256],
  );
  assert.deepEqual(full.structuredContent.recordingSpan, SPAN);
});
