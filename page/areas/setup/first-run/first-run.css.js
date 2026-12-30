export const FIRST_RUN_CSS = `
.cs-pad.cs-fr-pad { padding:0; gap:0; min-height:100%; }
.cs-fr { color:var(--ui-text-primary); container-type:inline-size; display:flex; flex:1; min-height:min(530px,100dvh); isolation:isolate; }
.cs-fr[hidden] { display:none; }
.cs-fr-heading { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; border-bottom:3px solid var(--ui-text-secondary); padding-bottom:clamp(12px,2cqi,26px); }
.cs-fr button.cs-fr-demo { display:inline-flex; align-items:center; gap:6px; min-height:36px; white-space:nowrap; }
.cs-fr-demo .codicon { color:var(--ui-accent); }
.cs-fr button:not(:disabled):hover, .cs-fr-providers button:not(:disabled):hover { border-color:var(--ui-accent); }
.cs-fr-manual { width:100%; min-width:0; display:flex; flex-direction:column; margin:0 auto; padding:clamp(20px,4cqi,52px); position:relative; isolation:isolate; }
.cs-fr-manual:before { content:""; position:absolute; inset:0; z-index:-1; pointer-events:none; opacity:var(--cs-fr-veil,1); transition:opacity 1.3s linear; background:linear-gradient(to bottom,color-mix(in srgb,var(--ui-bg-editor) 97%,transparent) 5%,color-mix(in srgb,var(--ui-bg-editor) 83%,transparent) 64%,transparent); }
.cs-fr-title { font:700 clamp(25px,4.5cqi,52px)/1 system-ui,sans-serif; letter-spacing:-.055em; display:flex; align-items:baseline; gap:.21em; margin:0; }
.cs-fr-title span { background:currentColor; image-rendering:pixelated; mask-repeat:no-repeat; mask-size:contain; mask-position:left bottom; width:5.35em; height:1.06em; }
.cs-fr-heading:not(:has(.cs-fr-demo)):after { font-size:clamp(25px,4.5cqi,52px); content:''; margin-left:auto; align-self:center; width:1.6em; height:.46em; background:repeating-linear-gradient(120deg,var(--ui-accent) 0 4px,transparent 4px 8px); }
.cs-fr-columns { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.15fr); gap:clamp(16px,4cqi,50px); align-items:center; flex:1; padding-block:24px; }
.cs-fr-cart { display:block; margin:auto; width:clamp(112px,27cqi,340px); max-height:37vh; object-fit:contain; image-rendering:pixelated; }
:is(.cs-fr,.cs-fr-providers) h2 { font:700 17px/1.3 system-ui,sans-serif; margin:0; }
:is(.cs-fr,.cs-fr-providers) p { margin:.25em 0 .75em; color:var(--ui-text-secondary); line-height:1.45; }
.cs-fr-idea { display:grid; gap:10px; min-width:0; font:700 17px/1.3 system-ui,sans-serif; }
.cs-fr-idea label { display:grid; gap:10px; min-width:0; }
.cs-fr-modes { display:flex; gap:6px; flex-wrap:wrap; font:600 13px system-ui,sans-serif; }
.cs-fr-idea textarea { box-sizing:border-box; width:100%; resize:vertical; min-height:88px; padding:12px; color:var(--ui-text-primary); background:var(--ui-bg-secondary); border:1px solid var(--ui-stroke-secondary); border-radius:4px; font:400 14px/1.5 system-ui,sans-serif; }
.cs-fr-idea textarea:focus-visible { outline:2px solid var(--ui-accent); outline-offset:2px; }
.cs-fr-intro section { border-bottom:1px solid var(--ui-stroke-secondary); margin-bottom:10px; }
.cs-fr-spec,.cs-fr-actions,.cs-fr-progress { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.cs-fr-spec { justify-content:space-between; }.cs-fr-spec span,:is(.cs-fr,.cs-fr-providers) small { font-size:11px; color:var(--ui-text-secondary); }
:is(.cs-fr,.cs-fr-providers) :is(button,select,input) { font:inherit; color:var(--ui-text-primary); background:var(--ui-bg-secondary); border:1px solid var(--ui-stroke-secondary); border-radius:3px; }
:is(.cs-fr,.cs-fr-providers) button { cursor:pointer; padding:7px 12px; font-weight:650; }:is(.cs-fr,.cs-fr-providers) button:disabled { opacity:.52; cursor:default; }
:is(.cs-fr,.cs-fr-providers) button.cs-fr-primary { background:var(--ui-accent); color:var(--ui-bg-editor); }
:is(.cs-fr,.cs-fr-providers) :is(button,select,input):focus-visible { outline:2px solid var(--ui-accent); outline-offset:2px; }
.cs-fr .cs-fr-modes button[aria-pressed=true] { border-color:var(--ui-accent); color:var(--ui-accent); background:color-mix(in srgb,var(--ui-accent) 12%,var(--ui-bg-secondary)); }
.cs-fr-providers { min-width:0; container:provider / inline-size; }.cs-maintenance .cs-fr-providers { margin-block:14px; }
:is(.cs-fr,.cs-fr-providers) select { max-width:100%; font-size:12px; }:is(.cs-fr,.cs-fr-providers) input { margin-top:8px; width:100%; padding:5px; }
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
.cs-fr-progress { border-top:1px solid var(--ui-stroke-secondary); padding-top:12px; }.cs-fr-progress div { flex:1; min-width:min(185px,100%); display:grid; gap:5px; grid-template-columns:minmax(0,1fr) auto; font:12px monospace; }
.cs-fr-progress [role=alert] { flex-basis:100%; overflow-wrap:anywhere; }
.cs-fr-progress span { overflow-wrap:anywhere; }
.cs-fr progress { grid-column:1/-1; width:100%; height:6px; accent-color:var(--ui-accent); }
.cs-fr[data-scene=checking] { align-items:center; justify-content:center; }
@container(max-width:520px) { .cs-fr-columns {grid-template-columns:minmax(0,1fr);align-content:center;gap:24px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px} }
`
