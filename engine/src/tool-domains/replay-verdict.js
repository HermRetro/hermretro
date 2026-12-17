import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import { replayBytes } from "../debug/c-symbols.js";

const MAX_REPLAY_EXPECTED_VARIABLES = 8;
export const replayExpectSchema = z
  .object({
    frames: z
      .enum(["match", "ignore"])
      .optional()
      .describe(
        "match (default): a frame that differs from the recording fails; ignore: only the final state decides (replay with onDivergence:'continue').",
      ),
    scene: utf16Max(z.string().trim().min(1), 256)
      .optional()
      .describe("The scene's name or symbol where the replay ends, read in source debug mode."),
    variables: z
      .record(utf16Max(z.string().trim().min(1), 256), z.number().int().min(-32_768).max(65_535))
      .optional()
      .describe(
        `Up to ${MAX_REPLAY_EXPECTED_VARIABLES} variable names or symbols and their values where the replay ends, read in source debug mode.`,
      ),
    symbols: z
      .preprocess(
        // Zod drops __proto__ from records. Never let a requested comparison silently disappear.
        (input) => (input && Object.hasOwn(input, "__proto__") ? null : input),
        z.record(z.string().regex(/^[A-Za-z_][A-Za-z0-9_]{0,255}$/), z.number().int().min(0).max(255)),
      )
      .optional()
      .describe(
        "C only: 1 to 8 C identifiers (up to 256 characters) mapped to expected unsigned byte values (0..255) at replay end. Reads one byte per name from the matching build. Use instead of scene or variables.",
      ),
  })
  .strict();
const SOURCE_EXPECT_UNREADABLE =
  "The scene and variables are read only on a ROM rom_build built in this session: rebuild it and replay again.";
const C_GAME_EXPECT_UNREADABLE =
  "This game is written in C: a replay reads no GB Studio scene or variables, and no rebuild changes that. Replay the same recording, branch and toActionIndex again with expect {frames:'match'} so the frames decide, and read a variable by its C name with emulator_inspect {view:'memory', symbol, length}.";

export function validateReplayExpect(expect) {
  if (expect?.symbols !== undefined) {
    if (expect.scene !== undefined || expect.variables !== undefined)
      throw new EmulatorError("expect.symbols cannot be combined with GB Studio scene or variables");
    const count = Object.keys(expect.symbols).length;
    if (count < 1 || count > 8) throw new EmulatorError("expect.symbols names 1 to 8 C variables");
    return;
  }
  if (expect?.frames === "ignore" && expect.scene === undefined && expect.variables === undefined)
    throw new EmulatorError("expect checks nothing: give a scene, variables or symbols, or leave frames as match");
  if (
    expect?.variables !== undefined &&
    !(
      Object.keys(expect.variables).length >= 1 && Object.keys(expect.variables).length <= MAX_REPLAY_EXPECTED_VARIABLES
    )
  )
    throw new EmulatorError(`expect.variables names 1 to ${MAX_REPLAY_EXPECTED_VARIABLES} variables`);
}

export async function replayVerdict(replayed, expect, { emulator, selectedProject }) {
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
  const names = Object.keys(expect.variables ?? {});
  const judged = (unreadable, observed) => ({
    outcome: problems.length ? "failed" : unreadable === undefined ? "passed" : "needs-review",
    problems,
    ...(unreadable === undefined ? {} : { unreadable }),
    ...(observed === undefined ? {} : { observed }),
  });
  if (expect.symbols !== undefined) {
    try {
      const observed = await replayBytes(
        emulator.service,
        await selectedProject(),
        replayed.romSha256,
        Object.keys(expect.symbols),
      );
      for (const [name, value] of Object.entries(observed.symbols)) {
        if (value !== expect.symbols[name])
          problems.push(`${name} is ${value} where the replay ended, not ${expect.symbols[name]}.`);
      }
      return judged(undefined, observed);
    } catch (error) {
      return judged(error instanceof Error ? error.message : String(error));
    }
  }
  if (expect.scene === undefined && names.length === 0) return judged();
  if (replayed.debugMode !== "source") {
    const project = await selectedProject().catch(() => undefined);
    return judged(project?.format === "c" ? C_GAME_EXPECT_UNREADABLE : SOURCE_EXPECT_UNREADABLE);
  }
  let state;
  try {
    state = await emulator.inspectSource({
      includeScene: expect.scene !== undefined,
      referenceLimit: 0,
      ...(names.length ? { variableNames: names } : { variableIds: [] }),
    });
  } catch (error) {
    return judged(error instanceof Error ? error.message : String(error));
  }
  const observed = {};
  if (expect.scene !== undefined) {
    observed.scene = state.scene?.name ?? null;
    if (expect.scene !== state.scene?.name && expect.scene !== state.scene?.symbol)
      problems.push(
        `The replay ended in scene ${JSON.stringify(observed.scene)}, not ${JSON.stringify(expect.scene)}.`,
      );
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
  return judged(undefined, observed);
}
