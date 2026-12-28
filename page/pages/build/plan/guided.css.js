import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const GUIDED_CSS = `
.cs-gd-review,.cs-gd-viewer { --p: var(--ui-accent); --fg: var(--ui-text-primary); --sub: var(--ui-text-secondary); --line: var(--ui-stroke-secondary); --dim: var(--ui-text-tertiary); --bg: var(--ui-bg-editor); --tint: color-mix(in srgb,var(--p) 12%,transparent); --px: ${DISPLAY}; --mono: ${MONO}; }
.cs-gd-retry button { display:inline-flex; align-items:center; gap:7px; color:var(--ui-accent); background:var(--ui-bg-secondary); border:1px solid var(--ui-stroke-secondary); padding:8px 12px; font:600 12px/1.2 ${MONO}; cursor:pointer; }
.cs-gd-retry button:hover { border-color:currentColor; }
.cs-gd-review[hidden] { display: none; }
.cs-gd-review,.cs-gd-review * { box-sizing: border-box; }
.cs-gd-review { background: color-mix(in srgb,var(--ui-bg-secondary) 54%,var(--bg)); border: 1px solid var(--line); border-top: 2px solid var(--p); container: guided / inline-size; display: flex; flex-direction: column; gap: 20px; overflow-wrap: anywhere; padding: 22px var(--gap) 0; width: 100%; position: relative; color: var(--fg); --gap: 24px; }
.cs-gd-review header { position: relative; }
.cs-gd-review h2 { font: 400 25px/1.2 var(--px); text-transform: uppercase; letter-spacing: .02em; margin: 8px 0 0; }
.cs-gd-review button:where(:not(.cs-cart,.cs-b-pm-shot,.cs-b-pm-tile,.cs-b-pm-rail button)) { appearance: none; display: flex; align-items: center; gap: 8px; border: 0; background: transparent; color: var(--sub); padding: 0; font: inherit; cursor: pointer; }
.cs-gd-meta { color: var(--p); font: 700 11px/14px var(--mono); text-transform: uppercase; letter-spacing: .12em; }
.cs-gd-review footer { border-bottom: 0; flex-wrap: wrap; border-top: 1px solid var(--line); display: flex; gap: 22px; align-items: center; padding: 14px var(--gap); margin: auto calc(-1 * var(--gap)) 0; }
.cs-gd-review footer button { font: 400 17px/1 var(--px); text-transform: uppercase; letter-spacing: .02em; }
.cs-gd-review button.go { background: var(--p); color: var(--bg); padding: 10px 13px 10px 18px; gap: 10px; }
.cs-gd-answers { display: grid; gap: 7px; }
.cs-gd-review .cs-gd-answers button { font-size: 15px; background: var(--ui-bg-secondary); padding: 11px 14px; gap: 14px; border: 1px solid transparent; }
.cs-gd-review kbd { font: 600 12px/1 var(--mono); min-width: 23px; text-align: center; box-shadow: inset 0 0 0 1px var(--line); padding: 5px 6px; color: var(--sub); border-radius: 0; background: var(--bg); }
.cs-gd-review .cs-gd-answers button.chosen { border-color: var(--p); background: var(--tint); color: var(--fg); }
.cs-gd-review .chosen kbd { background: var(--p); color: var(--bg); }
.cs-gd-review .chosen .codicon { margin-left: auto; color: var(--p); }
.cs-gd-review button:not(:disabled):hover { color: var(--fg); }
.cs-ip-aside .cs-b-pm-rows button { background: transparent; color: var(--ui-accent); cursor: pointer; border: 0; padding: 0; font: inherit; }
.cs-gd-review button.go:hover { filter: brightness(1.12); color: var(--bg); }
.cs-gd-review button:disabled:not(.cs-cart) { cursor: default; opacity: .42; }
.cs-gd-review textarea { resize: vertical; min-height: 88px; width: 100%; padding: 12px; font: inherit; color: var(--fg); background: var(--bg); border: 1px solid var(--line); }
.cs-gd-answer { min-width:0; text-align:left; overflow-wrap:anywhere; }
.cs-gd-answer small { display:block; margin-top:4px; color:var(--sub); font-size:13px; line-height:1.4; }
.cs-gd-answer b,.cs-gd-review .cs-b-pm-shot .cs-gd-recommend { display:inline-block; color:var(--p); font:600 11px/1.4 var(--mono); letter-spacing:.03em; text-transform:uppercase; }
.cs-gd-answer b { margin-left:10px; }
.cs-gd-answers button i { width: 18px; height: 18px; }
.cs-gd-answers i:first-of-type { margin-left: auto; }
.cs-gd-answers i + i { margin-left: -14px; }
.cs-gd-row, .cs-gd-tabs, .cs-gd-toggle, .cs-gd-row > span, .cs-gd-meter, .cs-gd-palette, .cs-gd-wave { display: flex; align-items: center; gap: 12px; }
.cs-gd-row { padding: 12px 0; flex-wrap: wrap; border-bottom: 1px solid var(--line); }
.cs-gd-row:last-child { border: 0; }
.cs-gd-row > span { font-size: 13px; color: var(--sub); }
.cs-gd-row img { height: 48px; image-rendering: pixelated; }
.cs-gd-tabs, .cs-gd-toggle { gap: 0; flex-wrap: wrap; }
.cs-gd-tabs { margin-bottom: 16px; border-bottom: 1px solid var(--line); }
.cs-gd-tabs button, .cs-gd-toggle button, .cs-gd-sound button { padding: 8px 12px; font: 600 12px/1.2 var(--mono); }
.cs-gd-toggle button { border: 1px solid var(--line); }
.cs-gd-review button[aria-pressed=true]:not(.cs-b-pm-shot) { background: var(--tint); color: var(--p); box-shadow: inset 0 -2px var(--p); }
.cs-gd-sound .cs-gd-row button + button { flex: 1; }
.cs-gd-wave { flex: 1; height: 32px; gap: 2px; }
.cs-gd-wave i { background: currentColor; }
.cs-gd-review .cs-b-pm-card { padding: 0; background: none; box-shadow: none; }
.cs-gd-review .cs-b-pm-brief { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,270px),1fr)); gap: 22px; }
.cs-gd-review .cs-b-pm-brief > :is(p,dl) { grid-column: 1/-1; }
.cs-gd-review .cs-b-pm-brief dl { padding-top: 16px; border-top: 1px solid var(--line); }
.cs-gd-review .cs-b-pm-shot { position: relative; gap: 12px; }
.cs-gd-review .cs-b-pm-shot[aria-pressed] { cursor: pointer; }
.cs-gd-review .cs-b-pm-shot > .cs-cart { width: 100%; }
.cs-gd-review .cs-b-pm-shot > .codicon { position: absolute; right: 0; top: 0; padding: 4px; background: var(--p); color: var(--bg); }
.cs-gd-palette { gap: 0; width: 100%; }
.cs-gd-palette i { height: 8px; flex: 1; }
.cs-gd-viewer .cs-v { width: 100%; height: clamp(390px,56vh,600px); box-shadow: inset 0 0 0 1px var(--line); border-top: 2px solid var(--p); }
.cs-gd-compare { display: flex; gap: 14px; align-items: center; justify-content: center; width: 100%; }
.cs-gd-compare button { display: grid; gap: 10px; justify-items: center; background: transparent; color: var(--sub); border: 1px solid var(--line); padding: 12px; min-width: 0; cursor: pointer; }
.cs-gd-compare img { width: 100%; max-width: 240px; height: 140px; object-fit: contain; image-rendering: pixelated; }
.cs-gd-compare button:hover { border-color: var(--p); color: var(--fg); }
.cs-gd-meter { gap: 4px; }
.cs-gd-topics { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.cs-gd-steer > b { width: 100%; }
.cs-gd-design .cs-gd-steer > button { display: inline-flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.cs-gd-steer .cs-gd-add-topic { display: flex; align-items: center; flex: 1 1 140px; min-width: 0; }
.cs-gd-steer .cs-gd-add-topic input { width: 100%; min-width: 0; }
.cs-gd-topics .cs-gd-meta { width: 100%; margin-bottom: 2px; }
.cs-gd-steer > button, .cs-gd-review .cs-gd-topics > button, .cs-gd-add-topic { max-width: 100%; min-height: 34px; padding: 7px 11px; border: 1px solid var(--line); background: var(--bg); text-align: left; }
.cs-gd-review .cs-gd-topics > button { font-size: 13px; font-weight: 600; color: var(--fg); }
.cs-gd-review .cs-gd-topics > button[aria-pressed=false] { color: var(--sub); }
.cs-gd-review .cs-gd-topics > button[aria-pressed=true]:not(.cs-b-pm-shot) { border-color: var(--p); color: var(--fg); box-shadow: none; }
.cs-gd-topics .codicon { flex: none; color: var(--p); }
.cs-gd-steer > button:hover, .cs-gd-review .cs-gd-topics > button:hover, .cs-gd-add-topic:focus-within { border-color: var(--p); }
.cs-gd-add-topic { display: flex; padding: 0; border-style: dashed; }
.cs-gd-add-topic input { padding: 0 0 0 10px; background: transparent; color: var(--fg); border: 0; outline: 0; font: inherit; font-size: 13px; width: 112px; min-width: 0; }
.cs-gd-review .cs-gd-add-topic button { padding: 0 8px; }
.cs-gd-meter i { height: 8px; flex: 1; background: var(--line); }
.cs-gd-meter i.done { background: var(--p); }
.cs-gd-meter i.now { background: color-mix(in srgb,var(--p) 55%,transparent); }
.cs-gd-meter img, .cs-gd-meter canvas { max-height: 38px; max-width: 50px; image-rendering: pixelated; }
/* Keep three Guided actions clickable beside a long game name. */
.cs-b-pm-head:has(> .cs-gd-nav) { min-width: 88px; }
.cs-b-pm-head:has(> .cs-gd-nav) ~ .cs-b-swwrap { flex: none; }
.cs-b-head:has(.cs-gd-nav) .cs-b-sw > .codicon { flex: none; }
@container (max-width: 490px) {
  .cs-b-head:has(.cs-gd-nav) { flex-wrap: wrap; height: auto; row-gap: 5px; }
  .cs-b-head:has(.cs-gd-nav) > .cs-b-swwrap:first-child { flex: 1; }
  .cs-b-pm-head:has(> .cs-gd-nav) { flex-basis: 100%; order: 1; }
}
.cs-gd-nav { display:flex; flex:1; min-width:0; align-items:center; gap:12px; }
.cs-gd-nav .cs-b-pm-tag { margin-right:auto; }
.cs-gd-nav button { white-space:nowrap; }
.cs-gd-nav button[aria-pressed=true] { color:var(--ui-accent); }
.cs-gd-nav button .codicon { display:none; }
@container (max-width: 320px) {
  .cs-gd-nav { gap:4px; }
  .cs-gd-nav button { padding:6px; }
  .cs-gd-nav button .codicon { display:block; }
  .cs-gd-nav button span:not(.codicon) { display:none; }
}
@container (max-width: 155px) {
  .cs-gd-nav { justify-content:flex-end; gap:1px; }
  .cs-gd-nav .cs-b-pm-tag { display:none; }
}
.cs-b-pm-head .cs-gd-sheet-toggle:not(.guided) { display: none; }
.cs-b-pm-head .cs-b-pm-track li { padding-inline: 3px; gap: 3px; letter-spacing: .055em; }
@container (min-width: 810px) {
  .cs-b-pm-head .cs-b-pm-track li:not(.now) { display: flex; }
  .cs-b-pm-head .cs-b-pm-track li { font-size: 10px; padding-inline: 3px; }
}
@media (max-width: 1100px) {
  .cs-b-pm-head .cs-gd-sheet-toggle:not(.guided) { display: block; }
  .cs-b-plan { position: relative; }
  .cs-b-pm-sheet.open { display: flex; position: absolute; inset: 0 0 0 auto; max-width: 100%; z-index: 3; background: var(--ui-bg-editor); }
}
@container guided (max-width: 540px) {
  .cs-gd-review footer { gap: 12px; }
  .cs-gd-review footer .go { margin-left:auto; }
  .cs-gd-review footer button { font-size: 15px; }
  .cs-gd-review .cs-b-pm-shots { grid-template-columns: repeat(auto-fit,minmax(min(145px,100%),1fr)); }
  .cs-gd-review .cs-b-pm-rows { grid-template-columns: minmax(0,1fr) minmax(0,2fr); }
}
@container (max-width: 490px) { .cs-b-pm-head .cs-b-pm-track { display: none; } }
`
