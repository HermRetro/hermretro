# Record a HermRetro Engine test

Start with the built ROM. Omit outputPath for a new recording folder. Add `"includeImages":true` for the boot frame.

```text
chromatic_emulator_run {"romPath":"<outputPath>","restart":true,"initialFrames":120,"recording":{}}
chromatic_emulator_step {"inputs":"right:20 -:1 a:3"}
chromatic_emulator_recording {"action":"status"}
```

For a quick check, call `chromatic_emulator_step` once after boot.

```json
{"route":[{"inputs":"-:8"},{"inputs":"a:4 -:8","expect":{"lit":1}}],"feedback":true,"debug":{"variableNames":["lit"]},"includeImages":false}
```

Use your own globals. `changed` compares adjacent screens, starting before the route. `signalFrames` counts frames with changing audio among `measuredFrames`. Animation and background audio can contribute. Use a paired input check for causality. For a neutral wait send `{"frames":30}`. With inputs, `sampleCount` spaces frames evenly. With a route it selects endpoints.

Keep the returned `recordingPath`. For a named passing check use `chromatic_emulator_run` with just `romPath` and `verify` set to its name.

* **See the current frame** with `chromatic_emulator_observe`. Without vision use `chromatic_emulator_inspect {"view":"screen"}`. Add `"rect":[0,0,16,8]` for exact RGB pixels. Full-width strips work. For a large region, use `rect:next` until done.
* **Review an earlier interval** with `chromatic_emulator_review`. Copy `sessionId`, `branchId`, `fromActionIndex` and `toActionIndex` from the step's `recordingSpan`. Include `recordingPath` for a prior run. This works after close. Leave the recording folder to these tools.
* **Retry on this build** with `chromatic_emulator_checkpoint {"action":"save","label":"Gate"}` and later `{"action":"restore","checkpointId":"<id>"}`. A restore branches play. Keep continuous finish runs free of restores.
* **Stop** with `chromatic_emulator_recording {"action":"stop","outcome":"failed","reason":"Gate stayed closed"}`, substituting the observed outcome. Retain failures. Bind plan checks as described in hermretro:rom-debugging references/plan-replay.md.
* **Retest a new ROM** with `chromatic_emulator_replay` using its `romPath` and the old `recordingPath`. Inspect the first divergence. Use `toActionIndex` for a prefix. For input history use recording action `export` and page with `nextActionOffset`.

## Limits, archives, and sharing

Defaults are 36,000 frames, 64 MiB, 900 seconds of execution and one sample per four frames. Budgets span branches. For a GIF use `chromatic_emulator_clip` on existing evidence. Request one tool's full options with `tool_describe`.

After five idle minutes with the emulator closed, unbound attempts can expire. Bind or archive important evidence. Before maintenance close your own readers and writers and settle outstanding work. Use recording action `access_diagnostic` alone to diagnose access. For `archive`, `retrieve` or `restore` supply only the action and explicit `recordingPath`. Keep recordings local unless the user requests sharing.
