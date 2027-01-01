import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const FIRST_RUN_CSS = `
.cs-pad.cs-fr-pad { padding: 0; gap: 0; }
.cs-fr { display:flex; flex:1; min-width:0; flex-direction:column; align-items:center; padding:22px clamp(12px,4cqi,44px) 38px; }
.cs-fr-map { width:min(100%,490px); margin:0 auto 24px; padding-top:40px; color:var(--ui-text-secondary); }
.cs-fr-map ol { display:flex; padding:0; list-style:none; margin:0; }
.cs-fr-map li { position:relative; display:grid; justify-items:center; gap:9px; width:25%; font:700 clamp(9px,2.4cqi,11px)/1.2 ${MONO}; letter-spacing:.09em; text-transform:uppercase; text-shadow:0 1px 5px var(--ui-bg-editor); }
.cs-fr-map li + li::before { content:""; position:absolute; top:10px; right:calc(50% + 20px); width:calc(100% - 40px); border-bottom:3px dotted color-mix(in srgb,currentColor 55%,transparent); }
.cs-fr-map li span { display:grid; place-items:center; width:24px; height:24px; background:var(--ui-bg-editor); border:2px solid color-mix(in srgb,currentColor 50%,transparent); border-radius:4px; font:700 15px/1 ${DISPLAY}; }
.cs-fr-map li[aria-current] { color:var(--ui-text-primary); }
.cs-fr-map li[aria-current] span { background:var(--ui-accent); color:var(--ui-bg-editor); border-color:color-mix(in srgb,var(--ui-accent) 60%,white); box-shadow:0 2px var(--ui-accent),0 0 20px color-mix(in srgb,var(--ui-accent) 65%,transparent); text-shadow:none; }
.cs-fr-map [data-done=true], .cs-fr [data-state=done] { color:var(--ui-green); }
.cs-fr-actor { position:absolute; top:0; width:30px; transform:translateX(-50%); transition:left .32s ease-out; }
.cs-fr-actor svg { width:100%; filter:drop-shadow(0 0 1px white); animation:cs-fr-leap .32s ease-out; }
@keyframes cs-fr-leap { 50% { transform:translateY(-13px); } }
.cs-fr-welcome { width:min(100%,480px); margin:auto 0; text-align:center; }
.cs-fr[data-step="0"] .cs-fr-welcome { max-width:424px; }
.cs-fr-hero { width:clamp(76px,15svh,136px); margin:0 auto 24px; position:relative; }
.cs-fr-hero::before, .cs-fr-hero::after { content:""; position:absolute; width:16%; aspect-ratio:1; background:var(--ui-yellow); clip-path:polygon(40% 0,60% 0,60% 30%,70% 30%,70% 40%,100% 40%,100% 60%,70% 60%,70% 70%,60% 70%,60% 100%,40% 100%,40% 70%,30% 70%,30% 60%,0 60%,0 40%,30% 40%,30% 30%,40% 30%); left:-38%; top:30%; }
.cs-fr-hero::after { left:126%; top:66%; }
.cs-fr-hero img { display:block; width:100%; image-rendering:pixelated; transform:rotate(11deg); filter:drop-shadow(0 8px 5px color-mix(in srgb,black 40%,transparent)) drop-shadow(0 0 30px color-mix(in srgb,var(--ui-accent) 42%,transparent)); animation:cs-fr-float 3s ease-in-out infinite; }
@keyframes cs-fr-float { 50% { transform:translateY(-5px) rotate(8deg); } }
.cs-fr-title { outline:none; margin:0 0 22px; font-size:clamp(25px,7.3cqi,46px); text-shadow:0 3px 0 var(--cs-at-bg,var(--ui-bg-editor)),0 0 16px var(--cs-at-bg,var(--ui-bg-editor)); }
.cs-fr-panel { display:grid; grid-template-columns:minmax(0,1fr); text-align:left; gap:10px; padding:clamp(14px,3cqi,22px); background:color-mix(in srgb,var(--ui-bg-editor) 90%,transparent); -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px); border-radius:16px; box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 40%,transparent),0 12px 35px color-mix(in srgb,black 18%,transparent); overflow-wrap:anywhere; }
.cs-fr-panel button, .cs-fr-panel input { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:8px 10px; min-height:36px; background:transparent; border:1px solid transparent; border-radius:8px; color:var(--ui-text-secondary); font:inherit; font-weight:600; cursor:pointer; }
.cs-fr-panel button:enabled:hover, .cs-fr-panel input:focus { border-color:var(--ui-accent); color:var(--ui-text-primary); }
.cs-fr-panel button:enabled:active, .cs-fr-providers button:enabled:active { box-shadow: inset 0 0 0 2px currentColor; }
.cs-fr-panel button:disabled { cursor:default; opacity:.55; }
.cs-fr-panel :is(button,summary,input):focus-visible { outline:2px solid var(--ui-accent); outline-offset:2px; }
.cs-fr-panel .cs-fr-primary { width:100%; margin-top:5px; background:var(--ui-accent); color:var(--ui-bg-editor); box-shadow:0 3px color-mix(in srgb,var(--ui-accent) 75%,black); font:700 12px/1.3 ${MONO}; letter-spacing:.09em; min-height:42px; text-transform:uppercase; }
.cs-fr-panel .cs-fr-primary:enabled:hover { color:var(--ui-bg-editor); filter:brightness(1.1); }
.cs-fr-panel .cs-fr-secondary, .cs-fr-state button, .cs-fr-install button { border-color:var(--ui-stroke-secondary); }
.cs-fr-panel input { min-width:0; width:100%; cursor:text; border-color:var(--ui-stroke-secondary); font-size:13px; }
.cs-fr-panel input[type=search] + .cs-fr-list { align-content:start; height:clamp(130px,30svh,310px); scrollbar-gutter:stable; }
.cs-fr-panel .cs-fr-list button:focus-visible { outline-offset:-2px; }
.cs-fr-list [role=status] { color:var(--ui-text-secondary); padding:10px 12px; }
.cs-fr-option > span, .cs-fr-between strong { min-width:0; overflow-wrap:anywhere; }
.cs-fr-panel [role=alert], .cs-fr-panel [data-state=failed] { color:var(--ui-yellow); margin:0; }
.cs-fr-state { display:flex; align-items:center; justify-content:center; gap:10px; flex-wrap:wrap; text-align:center; }
.cs-fr-state :is(h2,p) { flex-basis:100%; font-size:14px; margin:0; }
.cs-fr-line, .cs-fr-between, .cs-fr-between strong, .cs-fr-detail { display:flex; align-items:center; gap:10px; }
.cs-fr-between { justify-content:space-between; flex-wrap:wrap; }
.cs-fr-line { padding:8px 1px; min-height:38px; font-weight:600; }
.cs-fr-line + .cs-fr-line, .cs-fr-line + details, .cs-fr-parts + .cs-fr-line { border-top:1px solid var(--ui-stroke-secondary); padding-top:13px; }
.cs-fr-line + details { padding-top:5px; }
.cs-fr-icon { width:24px; height:24px; flex:none; }
.cs-fr-option .cs-fr-icon { width:22px; height:22px; }
.cs-fr-detail { font:500 12px/1.4 ${MONO}; text-align:right; margin-left:auto; justify-content:end; color:var(--ui-text-secondary); gap:6px; }
.cs-fr-panel summary { cursor:pointer; }
.cs-fr-parts summary:has(.cs-fr-line) { list-style:none; }
.cs-fr-parts summary::-webkit-details-marker { display:none; }
.cs-fr-parts[open] summary .codicon-chevron-down { transform:rotate(180deg); }
.cs-fr-parts > div { display:flex; justify-content:space-between; padding:4px; gap:8px; font-size:12px; color:var(--ui-text-secondary); }
.cs-fr-reason { margin:4px; color:var(--ui-text-secondary); }
.cs-fr-reason b { float:right; color:var(--ui-text-primary); }
.cs-fr-panel .cs-fr-actions { align-items:center; flex-wrap:nowrap; }
.cs-fr-actions button { flex:none; }
.cs-fr-actions button.cs-fr-primary { flex:1; margin-top:0; }
.cs-fr-list { display:grid; grid-template-columns:minmax(0,1fr); gap:6px; max-height:clamp(130px,30svh,310px); overflow-y:auto; scrollbar-width:thin; padding:3px; margin:-3px; }
.cs-fr-panel .cs-fr-option { display:flex; justify-content:flex-start; min-height:46px; width:100%; padding:10px 12px; border-color:var(--ui-stroke-secondary); color:var(--ui-text-primary); text-align:left; }
.cs-fr-panel .cs-fr-option small { margin-left:auto; color:var(--ui-text-secondary); font-weight:500; flex:none; }
.cs-fr-option > .codicon:last-child { margin-left:auto; color:var(--ui-text-tertiary); }
.cs-fr-option small + .codicon:last-child { margin-left:0; }
.cs-fr-panel .cs-fr-option:is([aria-pressed=true],[data-preferred=true]) { border-color:var(--ui-accent); background:color-mix(in srgb,var(--ui-accent) 12%,transparent); }
.cs-fr-radio { flex:none; border-radius:50%; height:14px; width:14px; border:1px solid var(--ui-text-tertiary); }
[aria-pressed=true] > .cs-fr-radio { border:4px solid var(--ui-accent); }
.cs-fr-mark { width:22px; height:22px; font:700 16px/1 ${MONO}; display:inline-grid; flex:none; place-items:center; }
.cs-fr-mark img { max-width:100%; max-height:22px; }
.cs-fr-spinner { flex:none; width:12px; height:12px; border:2px solid var(--ui-stroke-secondary); border-top-color:var(--ui-accent); border-radius:50%; animation:cs-fr-spin 1s linear infinite; }
@keyframes cs-fr-spin { to { transform:rotate(360deg); } }
.cs-fr-install { border-top:1px solid var(--ui-stroke-secondary); margin-top:4px; padding-top:10px; color:var(--ui-text-secondary); font-size:12px; }
.cs-fr-install button { padding:5px 9px; min-height:30px; }
.cs-fr-install progress { display:block; margin:8px 0 4px; width:100%; height:6px; accent-color:var(--ui-accent); }
.cs-fr-install details { margin-top:6px; }
@media (max-height:600px) {
  .cs-fr { padding-block:14px 24px; }
  .cs-fr-map { margin-bottom:16px; }
  .cs-fr-hero { width:64px; margin-bottom:12px; }
  .cs-fr-title { font-size:clamp(24px,6cqi,36px); margin-bottom:14px; }
}
@media (prefers-reduced-motion:reduce) {
  .cs-fr-actor { transition:none; }
  .cs-fr-hero img, .cs-fr-actor svg, .cs-fr-spinner { animation:none; }
}
.cs-fr-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.cs-fr-providers h2 { font:700 17px/1.3 system-ui,sans-serif; margin:0; }
.cs-fr-providers p { margin:.25em 0 .75em; color:var(--ui-text-secondary); line-height:1.45; }
.cs-fr-providers :is(button,select,input) { font:inherit; color:var(--ui-text-primary); background:var(--ui-bg-secondary); border:1px solid var(--ui-stroke-secondary); border-radius:3px; }
.cs-fr-providers button { cursor:pointer; padding:7px 12px; font-weight:650; }.cs-fr-providers button:disabled { opacity:.52; cursor:default; }
.cs-fr-providers :is(button,select):enabled:hover { border-color:var(--ui-accent); }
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
