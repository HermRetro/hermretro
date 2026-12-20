# C game checks

Use global variables in fixed work RAM (0xC000–0xCFFF). Match the declaration exactly.
A bare name means uint8_t. Append :i8, :u16 or :i16 for other types. Symbols carry addresses only.

`chromatic_emulator_step {"route":[{"inputs":[{"buttons":["start"],"frames":60}],"until":{"variable":"state","equals":1}},{"inputs":[{"buttons":["right"],"frames":30}],"expect":{"variables":{"hp":3,"score:u16":100}}}],"includeImages":false}`

Each wait stops on a newly true comparison. A missed wait or assertion stops the route and includes the actual state.
Completed routes give each ending frame and recorded action index. Request `"detail":"full"` up front
for individual observations. Use route alone with image options or detail. Do not repeat live inputs for details.
For a single step use `"until":[{"variable":"hp","below":3}]`, `"watch":{"variableNames":["hp"]}`
for changes or `"debug":{"variableNames":["hp"]}` for the final value. Use images to judge visuals.

To [bind a replay](plan-replay.md) use `"expect":{"variables":{"score:u16":500,"hp":3}}` for
state alone. Add `"frames":"match"` inside expect to require both. Replay repeats recorded inputs
at their original timing, including where a wait stopped.
