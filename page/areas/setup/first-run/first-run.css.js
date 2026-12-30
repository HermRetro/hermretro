import { MONO } from '#shared/styles/tokens.js'

export const FIRST_RUN_CSS = `
.cs-pad.cs-fr-pad { padding: 0; gap: 0; }
.cs-fr, .cs-fr-draft { display: flex; flex: 1; min-width: 0; }
.cs-fr { align-items: center; justify-content: center; padding: 28px clamp(16px, 4cqi, 44px); }
.cs-fr-welcome { width: min(100%, 470px); text-align: center; }
.cs-fr-cart { display: block; margin: 0 auto 18px; width: clamp(96px, 19svh, 192px); image-rendering: pixelated; filter: drop-shadow(0 7px 8px color-mix(in srgb, black 32%, transparent)); }
.cs-fr-title { margin: 0 0 18px; font-size: clamp(27px, 7.5cqi, 46px); text-shadow: 0 2px 0 var(--cs-at-bg, var(--ui-bg-editor)), 0 0 16px var(--cs-at-bg, var(--ui-bg-editor)); }
.cs-fr-panel { text-align: left; padding: clamp(16px, 3cqi, 24px); background: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 82%, transparent); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border-radius: 16px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary), 0 0 0 1px color-mix(in srgb, var(--ui-accent) 45%, transparent); }
.cs-fr-intro section + section { margin-top: 12px; }
.cs-fr-intro h2, .cs-fr-state h2 { font-size: 14px; line-height: 1.35; font-weight: 600; margin: 0; }
.cs-fr-intro p, .cs-fr-state p { margin: 2px 0 0; color: var(--ui-text-secondary); line-height: 1.45; }
.cs-fr-spec { display: grid; justify-items: center; gap: 14px; border-top: 1px solid var(--ui-stroke-secondary); margin-top: 18px; padding-top: 16px; }
.cs-fr-spec span { font: 500 11px/1.5 ${MONO}; color: var(--ui-text-secondary); text-align: center; }
.cs-fr-state { display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap; text-align: center; }
.cs-fr-state :is(h2,p) { flex-basis: 100%; }
.cs-fr-state button, .cs-fr-spec button, .cs-fr-action, .cs-fr-issue button { display: inline-flex; justify-content: center; align-items: center; gap: 6px; background: transparent; border: 1px solid transparent; border-radius: 7px; color: var(--ui-text-secondary); font: inherit; font-weight: 600; min-height: 32px; padding: 5px 10px; cursor: pointer; }
.cs-fr-state button, .cs-fr-issue button { border-color: var(--ui-stroke-secondary); }
.cs-fr-spec button { font: 700 12px/1.2 ${MONO}; letter-spacing: .09em; min-height: 40px; width: 100%; text-transform: uppercase; }
.cs-fr-spec .cs-fr-primary, .cs-fr-action.cs-fr-primary { background: var(--ui-accent); color: var(--ui-bg-editor); }
:is(.cs-fr-panel, .cs-fr-controls) [role=alert] { color: var(--ui-yellow); overflow-wrap: anywhere; }
:is(.cs-fr-panel, .cs-fr-issue) button:disabled, .cs-fr-action:disabled { cursor: default; opacity: .55; }
:is(.cs-fr-panel, .cs-fr-controls) button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
:is(.cs-fr-panel, .cs-fr-controls) button:enabled:hover { border-color: var(--ui-accent); }
.cs-fr-primary:enabled:hover { filter: brightness(1.1); }
.cs-fr-draft[hidden] { display: none; }
.cs-fr-draft .cs-b-new { overflow: visible; }
.cs-fr-draft .cs-b-mp-name, .cs-fr-draft .cs-b-mp-dot { display: inline; }
.cs-fr-models .cs-b-mp-effort { overflow-y: auto; scrollbar-width: thin; }
.cs-fr-models .cs-b-mp-levels button { padding-block: 3px; }
.cs-fr-models .cs-b-mp-pop.tiny .cs-b-mp-body { overflow-y: auto; scrollbar-width: thin; }
.cs-fr-models .cs-b-mp-pop.tiny :is(.cs-b-mp-rail, .cs-b-mp-models) { height: clamp(100px, 24svh, 210px); }
.cs-fr-controls { font-size: 12px; color: var(--ui-text-secondary); }
.cs-fr-controls h2, .cs-fr-controls p { margin: 0; font: inherit; padding: 6px 0; }
.cs-fr-controls h2.cs-sr { padding: 0; }
.cs-fr-controls [role=timer] { font-family: ${MONO}; }
.cs-fr-models fieldset, .cs-fr-choice, .cs-fr-issue { display: flex; align-items: center; gap: 6px; min-width: 0; }
.cs-fr-models fieldset { border: 0; margin: 0; padding: 0; flex-wrap: wrap; justify-content: space-between; }
.cs-fr-models fieldset > span { flex-basis: 100%; }
.cs-fr-choice:first-of-type { flex: 1 1 170px; }
.cs-fr-choice:last-child { flex-wrap: wrap; justify-content: end; margin-left: auto; }
.cs-fr-choice > button { flex-shrink: 0; }
.cs-fr-choice > button:enabled:not(.cs-fr-primary):hover { background: var(--ui-bg-quaternary); }
.cs-fr-issue { justify-content: space-between; flex-wrap: wrap; margin-top: 8px; }
.cs-fr-install .cs-fr-chip { background: linear-gradient(var(--ui-accent), var(--ui-accent)) left bottom / var(--cs-fr-percent, 0%) 2px no-repeat, var(--ui-bg-editor); }
.cs-fr-panel .cs-fr-install { margin-top: 12px; text-align: center; }
.cs-fr-panel .cs-fr-install section { position: static; width: 100%; text-align: left; background: transparent; box-shadow: none; border: 0; padding: 12px 0 0; }
@container (max-width: 490px) {
  .cs-fr-models fieldset > .cs-fr-choice:has(.cs-b-mp) { flex-basis: 100%; justify-content: space-between; }
  .cs-fr-choice:last-child:has(.cs-fr-primary) { flex: 1 0 100%; justify-content: space-between; }
}
@media (max-height: 600px) {
  .cs-fr-cart { width: 84px; margin-bottom: 10px; }
}
.cs-fr-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.cs-fr-providers h2 { font:700 17px/1.3 system-ui,sans-serif; margin:0; }
.cs-fr-providers p { margin:.25em 0 .75em; color:var(--ui-text-secondary); line-height:1.45; }
.cs-fr-providers :is(button,select,input) { font:inherit; color:var(--ui-text-primary); background:var(--ui-bg-secondary); border:1px solid var(--ui-stroke-secondary); border-radius:3px; }
.cs-fr-providers button { cursor:pointer; padding:7px 12px; font-weight:650; }.cs-fr-providers button:disabled { opacity:.52; cursor:default; }
.cs-fr-providers button.cs-fr-primary { background:var(--ui-accent); color:var(--ui-bg-editor); }
.cs-fr-providers :is(button,select,input):focus-visible { outline:2px solid var(--ui-accent); outline-offset:2px; }
.cs-fr-providers { min-width:0; container:provider / inline-size; }.cs-maintenance .cs-fr-providers { margin-block:14px; }
.cs-fr-providers select { max-width:100%; font-size:12px; }.cs-fr-providers input { margin-top:8px; width:100%; padding:5px; }
.cs-fr-providers fieldset { padding:0; border:0; margin:0; min-width:0; }
.cs-fr-providers .cs-fr-field { display:grid; gap:6px; margin-block:15px; font-weight:600; }
.cs-fr-providers .cs-fr-field select { width:100%; font-size:14px; padding:10px; }
.cs-fr-efforts { display:flex; gap:4px; flex-wrap:wrap; }
.cs-fr-providers .cs-fr-efforts button { padding:8px; flex:auto; font-size:12px; }
.cs-fr-efforts button[aria-pressed=true] { color:var(--ui-accent); border-color:var(--ui-accent); }
.cs-fr-providers .cs-fr-actions { margin-top:14px; }
.cs-fr-providers .cs-fr-actions button { flex:1 1 auto; min-height:38px; }
.cs-fr-providers .cs-fr-actions .cs-fr-primary:last-child { flex-basis:100%; }
@container provider (max-width:475px) {
  .cs-fr-efforts:has(:nth-child(7)) button { flex-basis:21%; }
  .cs-fr-providers .cs-fr-actions { gap:6px; }
  .cs-fr-providers .cs-fr-actions button { padding-inline:8px; }
}
@container provider (max-width:365px) {
  .cs-fr-providers .cs-fr-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:stretch; }
  .cs-fr-actions button:last-child:nth-child(odd) { grid-column:1/-1; }
  .cs-fr-providers .cs-fr-efforts button { padding-inline:4px; }
}
.cs-opt-body:has(.cs-fr-providers) .cs-opt-list:empty { display:none; }
`
