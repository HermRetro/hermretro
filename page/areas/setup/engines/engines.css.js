export const ENGINES_CSS = `
.cs-engines, .cs-engine-input, .cs-engine-review { display:grid; gap:10px; min-width:0; overflow-wrap:anywhere; }
.cs-engines { align-content:start; font-size:13px; text-align:left; }
.cs-engines .cs-engine-line { display:flex; align-items:center; gap:10px; flex-wrap:wrap; text-align:left; }
.cs-engine-line > strong, .cs-engine-line > span:first-child { flex:1; }
.cs-engine-line small { display:block; margin-top:3px; color:var(--ui-text-secondary); }
.cs-engines :is(button, input, select) { font:inherit; color:inherit; background:var(--ui-bg-editor); border:1px solid var(--ui-stroke-secondary); padding:8px 10px; border-radius:5px; min-width:0; }
.cs-engines button { cursor:pointer; }
.cs-engines input[hidden] { display:none; }
.cs-engines button[aria-pressed=true], .cs-engines button:enabled:hover { border-color:var(--ui-accent); color:var(--ui-accent); }
.cs-engines button:disabled { opacity:.6; cursor:default; }
.cs-engine-input > div:not(.cs-engine-review), .cs-engine-review > div:last-child { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.cs-engine-review code { font-size:11px; user-select:text; }
.cs-engines [role=alert] { color:var(--ui-yellow); }
`
