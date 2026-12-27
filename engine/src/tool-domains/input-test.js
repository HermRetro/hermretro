import { z } from "zod";
import { cChecks } from "../debug/c-checks.js";
import { frameHooks } from "../debug/c-symbols.js";
import { identifier } from "./schemas.js";
import { emulatorButton } from "./emulator-schemas.js";
import { readOnly } from "./annotations.js";

export function registerInputTest(server, { emulator, selectedProject, safely }) {
  server.registerTool(
    "emulator_input_test",
    {
      title: "Test tap response",
      description:
        "Profile frame pacing or test tap response on a neutral C game copy. Pass profileFrames alone for joypad, vsync and render calls. Or test button + ordinary WRAM variable (u8 or x:i16) against neutral or expected. Defaults: 16 offsets, hold 1, within 6. No live advance.",
      inputSchema: z
        .object({
          profileFrames: z.number().int().min(1).max(600).optional(),
          button: emulatorButton.optional(),
          variable: identifier.optional(),
          expected: z.number().int().min(-32768).max(65535).optional(),
          offsets: z.number().int().min(1).max(64).optional(),
          hold: z.number().int().min(1).max(8).optional(),
          within: z.number().int().min(1).max(60).optional(),
        })
        .strict(),
      annotations: readOnly,
    },
    async (input, extra) =>
      safely(() =>
        emulator.perform(async () => {
          const {
            profileFrames: frames,
            button,
            variable,
            expected,
            offsets = 16,
            hold = 1,
            within = Math.max(6, hold),
          } = input;
          if (frames !== undefined) {
            if (Object.keys(input).length !== 1) throw new Error("Pass profileFrames alone for a neutral profile.");
            const { romSha256, frame } = await emulator.service.status({ keepSession: true });
            const hooks = await frameHooks(await selectedProject(), romSha256);
            const result = await emulator.service.inputTest({ frames, hooks });
            return { frame, romSha256, ...result };
          }
          if (!button || !variable) throw new Error("Use button and variable for a tap test, or profileFrames alone.");
          if (within < hold) throw new Error("within must cover the entire hold.");
          const { romSha256, frame } = await emulator.service.status({ keepSession: true });
          const project = await selectedProject();
          const checks = await cChecks(project, romSha256);
          const { address, length, signed } = checks.variable(variable, expected);
          const result = await emulator.service.inputTest({
            hooks: await frameHooks(project, romSha256),
            button,
            probe: { address, length, signed },
            expected: expected ?? null,
            offsets,
            hold,
            within,
          });
          return { frame, romSha256, button, variable, hold, within, ...result };
        }, extra.signal),
      ),
  );
}
