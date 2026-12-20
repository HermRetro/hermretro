import { resolveStepScene } from "../debug/step-watch.js";
const SOURCE_EXPECT_UNREADABLE =
  "The scene and variables are read only on a ROM rom_build built in this session: rebuild it and replay again.";
const C_GAME_EXPECT_UNREADABLE = "C games have no scene selector. Check global variables or recorded frames.";
export async function replayVerdict({ emulator, selectedProject }, replayed, expect) {
  const { replay } = replayed;
  const problems = [];
  if ((expect.frames ?? "match") === "match" && replay.status === "diverged") {
    const at = replay.divergence;
    problems.push(
      `Frame ${at.frame} (action ${at.actionIndex}) differs from the recording; the last matching frame was ${at.lastMatchedFrame}.`,
    );
  } else if (replay.replayedActions !== replay.toActionIndex) {
    problems.push(`The replay played ${replay.replayedActions} of ${replay.toActionIndex} actions.`);
  }
  const audio = expect.audio && replay.audio;
  const names = Object.keys(expect.variables ?? {});
  const judged = (unreadable, observed) => ({
    outcome: problems.length ? "failed" : unreadable === undefined ? "passed" : "needs-review",
    problems,
    ...(unreadable === undefined ? {} : { unreadable }),
    ...(observed || audio ? { observed: { ...observed, ...(audio ? { audio } : {}) } } : {}),
  });
  if (expect.audio) {
    const { frames, channel, minFrames = 1 } = expect.audio;
    const count = channel ? audio?.activeDuringSignal?.[channel] : audio?.signalFrames;
    if (audio?.frames !== frames || audio.missing || !Number.isInteger(count) || count < 0 || count > frames)
      return judged("Incomplete audio samples. Replay the full window with sound emulation.");
    if (count < minFrames)
      problems.push(
        `Changing PCM${channel ? " with " + channel + " active" : ""} in ${count}/${frames} frames, expected at least ${minFrames}.`,
      );
  }
  if (expect.scene === undefined && names.length === 0) return judged();
  if (replayed.debugMode !== "source") {
    const project = await selectedProject().catch(() => undefined);
    if (project?.format !== "c") return judged(SOURCE_EXPECT_UNREADABLE);
    if (expect.scene !== undefined) return judged(C_GAME_EXPECT_UNREADABLE);
  }
  let state;
  try {
    state = await emulator.inspectReplay(
      {
        includeScene: expect.scene !== undefined,
        referenceLimit: 0,
        ...(names.length ? { variableNames: names } : { variableIds: [] }),
      },
      expect,
    );
  } catch (error) {
    return judged(error instanceof Error ? error.message : String(error));
  }
  const observed = {};
  let unreadable;
  if (expect.scene !== undefined) {
    observed.scene = state.scene?.name ?? null;
    try {
      const target = resolveStepScene(state.scenes, expect.scene);
      if (target.id !== state.scene?.id) {
        const actual = observed.scene === expect.scene ? state.scene.symbol : observed.scene;
        problems.push(`The replay ended in scene ${JSON.stringify(actual)}, not ${JSON.stringify(expect.scene)}.`);
      }
    } catch (error) {
      unreadable = error instanceof Error ? error.message : String(error);
    }
  }
  if (names.length) {
    if (state.variables.length !== names.length)
      return judged("expect.variables names one variable twice: name it once.", observed);
    observed.variables = {};
    names.forEach((name, index) => {
      const variable = state.variables[index];
      observed.variables[name] = variable.value;
      if (expect.variables[name] !== variable.value && expect.variables[name] !== variable.unsignedValue)
        problems.push(`${name} is ${variable.value} where the replay ended, not ${expect.variables[name]}.`);
    });
  }
  return judged(unreadable, observed);
}
