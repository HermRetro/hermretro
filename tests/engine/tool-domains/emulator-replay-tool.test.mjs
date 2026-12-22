// The tool is registered on a stand-in server, its emulator a stand-in whose replay ends in a scene the expectation
// does not name.
import assert from "node:assert/strict";
import test from "node:test";

const { registerEmulatorTools } = await import("../../../engine/src/tool-domains/emulator.js");
const { toolResults } = await import("../../../engine/src/tool-domains/results.js");
const { MAX_EMULATOR_OUTCOME_REASON_LENGTH } = await import("../../../engine/src/emulator/emulator-limits.js");

/** The replay tool, its replay ending in the scene `scene` in `debugMode` with the selected game of `format`, and the
 * recording stops it asked for. */
function replayTool(scene, { debugMode = "source", format = "gbstudio", others = [] } = {}) {
  const current = { id: "current", name: scene, symbol: "scene_1" };
  const handlers = new Map();
  const stops = [];
  const emulator = {
    perform: (action) => action(new AbortController().signal),
    replay: async () => ({
      romSha256: "a".repeat(64),
      frame: 60,
      activeButtons: [],
      debugMode,
      replay: { status: "completed", replayedActions: 1, toActionIndex: 1 },
      recording: { recordingPath: "/recording", sessionId: "session", branchId: "replay" },
      samples: [],
    }),
    inspectReplay: async () => ({
      scene: current,
      variables: [],
      scenes: [current, { id: "title", name: "Title", symbol: "scene_title" }, ...others],
    }),
    service: {
      recordingStop: async (options) => {
        stops.push(options);
        return { status: "failed", outcome: options.outcome };
      },
    },
  };
  registerEmulatorTools(
    { registerTool: (name, _config, handler) => handlers.set(name, handler) },
    { emulator, selectedProject: async () => ({ format }), ...toolResults },
  );
  const replay = (input) => handlers.get("emulator_replay")(input, { signal: new AbortController().signal });
  return { replay, stops };
}

test("a replay stops its recording with its problems, cut to the bound before a character they would split", async () => {
  const problem = 'The replay ended in scene "';
  // The emoji's two halves fall on either side of the bound.
  const kept = problem + "x".repeat(MAX_EMULATOR_OUTCOME_REASON_LENGTH - problem.length - 1);
  const { replay, stops } = replayTool(`${kept.slice(problem.length)}😀 and on`);
  const result = await replay({ romPath: "game.gb", expect: { scene: "Title" }, finishRecording: true, includeImages: false });
  assert.notEqual(result.isError, true, JSON.stringify(result.structuredContent));
  assert.deepEqual(stops, [{ outcome: "failed", reason: kept }]);
  assert.equal(result.structuredContent.recording.outcome, "failed");
});

test("a reason within the bound is sent whole", async () => {
  const { replay, stops } = replayTool("Cave 😀");
  await replay({ romPath: "game.gb", expect: { scene: "Title" }, finishRecording: true, includeImages: false });
  assert.deepEqual(stops, [{ outcome: "failed", reason: 'The replay ended in scene "Cave 😀", not "Title".' }]);
});

test("a scene or variables unread in ROM debug mode name the rebuild for a GB Studio game, and a C game's real cause", async () => {
  for (const [format, unreadable] of [
    ["gbstudio", /^The scene and variables are read only on a ROM rom_build built in this session: rebuild it/],
    ["c", /^C games have no scene selector/],
  ]) {
    const { replay } = replayTool("Title", { debugMode: "rom", format });
    const result = await replay({ romPath: "game.gb", expect: { scene: "Title" }, includeImages: false });
    assert.equal(result.structuredContent.verdict.outcome, "needs-review", format);
    assert.match(result.structuredContent.verdict.unreadable, unreadable, format);
  }
});

test("a replay expecting a symbol fails in another scene named after that symbol", async () => {
  const { replay, stops } = replayTool("scene_title");
  const result = await replay({
    romPath: "game.gb", expect: { scene: "scene_title", frames: "ignore" }, finishRecording: true, includeImages: false,
  });
  assert.equal(result.structuredContent.verdict.outcome, "failed");
  assert.equal(result.structuredContent.verdict.observed.scene, "scene_title");
  assert.equal(stops[0].outcome, "failed");
  assert.match(stops[0].reason, /scene_1/);
});

test("replays accept a unique name or a symbol even when a different scene has that name", async () => {
  const { replay } = replayTool("Gate", { others: [{ id: "other", name: "scene_1", symbol: "scene_other" }] });
  for (const scene of ["Gate", "scene_1"]) {
    const result = await replay({ romPath: "game.gb", expect: { scene }, includeImages: false });
    assert.equal(result.structuredContent.verdict.outcome, "passed");
  }
});

test("an ambiguous or unknown replay selector needs review and still finishes the recording", async () => {
  for (const scene of ["Title", "Unknown"]) {
    const { replay, stops } = replayTool("Title");
    const result = await replay({ romPath: "game.gb", expect: { scene }, finishRecording: true, includeImages: false });
    assert.equal(result.structuredContent.verdict.outcome, "needs-review");
    assert.equal(stops[0].outcome, "needs-review");
    assert.match(stops[0].reason, scene === "Title" ? /Several scenes/ : /No scene/);
  }
});

test("a replay that checks nothing is refused without naming a scene, which only a C game's agent would read", async () => {
  const { replay } = replayTool("Title", { format: "c" });
  const result = await replay({ romPath: "game.gb", expect: { frames: "ignore" }, includeImages: false });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /expect checks nothing: give variables or audio, or leave frames as match/);
});

test("audio replay distinguishes silence, missing samples, mixed playback and channel activity", async () => {
  const { replayVerdict } = await import("../../../engine/src/tool-domains/replay-verdict.js");
  const observed = { frames: 10, signalFrames: 8, activeDuringSignal: { noise: 2, wave: 0 } };
  const judge = (audio, samples = observed) =>
    replayVerdict({}, { replay: { audio: samples, status: "matched", toActionIndex: 4, replayedActions: 4 } },
      { frames: "ignore", audio: { frames: 10, ...audio } });
  assert.equal((await judge({ minFrames: 8 })).outcome, "passed");
  assert.equal((await judge({}, { ...observed, signalFrames: 0 })).outcome, "failed");
  assert.equal((await judge({ channel: "wave" })).outcome, "failed");
  assert.equal((await judge({ channel: "noise", minFrames: 3 })).outcome, "failed");
  assert.equal((await judge({ channel: "noise", minFrames: 2 })).outcome, "passed");
  assert.equal((await judge({}, { ...observed, frames: 8 })).outcome, "needs-review");
  assert.equal((await judge({}, { ...observed, missing: true })).outcome, "needs-review");
  const { replay } = replayTool("Cave");
  const absent = await replay({ romPath: "game.gb", expect: { audio: { frames: 3 } } });
  assert.equal(absent.structuredContent.verdict.outcome, "needs-review");
  const invalid = await replay({ romPath: "game.gb", expect: { audio: { frames: 3, minFrames: 4 } } });
  assert.equal(invalid.isError, true);
});
