import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const OPTIONS_CSS = `
.cs-opt-gear { align-items: center; appearance: none; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; font: 700 10.5px/1 ${MONO}; gap: 8px; height: 28px; letter-spacing: .12em; padding: 0 12px; text-transform: uppercase; }
.cs-opt-gear:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-opt-gear:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-opt-gear[aria-pressed=true] { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
/* The sticky header anchors the overlay. Measure its remaining height against the studio scroll area. */
.cs-opt { -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); background: color-mix(in srgb, black 38%, transparent); height: calc(100cqh - 100%); inset: 100% 0 auto; overflow-y: auto; overscroll-behavior: contain; padding: 34px 0; position: absolute; }
.cs-opt-box { background: color-mix(in srgb, var(--ui-bg-editor) 94%, transparent); box-shadow: inset 0 0 0 3px var(--ui-accent), 0 0 0 4px color-mix(in srgb, var(--ui-bg-editor) 70%, transparent); margin: 0 auto; max-width: 820px; outline: none; padding: 22px 34px 18px; position: relative; width: calc(100% - 48px); }
.cs-opt-box h2 { color: var(--ui-text-primary); font: 700 34px/1 ${DISPLAY}; margin: 0 0 6px; text-align: center; text-transform: uppercase; }
.cs-opt-subhead { align-items: center; display: grid; grid-template-columns: 1fr minmax(0, 4fr) 1fr; margin-bottom: 18px; }
.cs-opt-subhead h2 { margin: 0; overflow-wrap: anywhere; }
.cs-opt-subhead button { appearance: none; background: none; border: 0; color: var(--ui-accent); cursor: pointer; font: 700 16px/1 ${MONO}; justify-self: start; padding: 6px; text-transform: uppercase; }
.cs-opt-subhead button:hover { color: var(--ui-text-primary); }
.cs-opt-tabs { display: flex; flex-wrap: wrap; gap: 4px 12px; justify-content: center; margin: 12px 0 18px; }
.cs-opt-tabs button { appearance: none; background: none; border: 0; color: var(--ui-text-tertiary); cursor: pointer; font: 700 16px/1 ${DISPLAY}; min-height: 32px; padding: 0 6px; text-transform: uppercase; }
.cs-opt-tabs button:hover { color: var(--ui-text-primary); }
.cs-opt-tabs button[aria-selected=true] { color: var(--ui-accent); text-decoration: underline; text-underline-offset: 6px; }
.cs-opt-tabs.at button[aria-selected=true] { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--ui-accent) 14%, transparent); }
.cs-opt-body { display: grid; gap: 28px; grid-template-columns: minmax(0, 1fr); }
.cs-opt-body.aside { align-items: center; grid-template-columns: minmax(0, 1fr) 190px; }
.cs-opt-heading { align-items: center; color: var(--ui-accent); display: flex; font: 700 11px/1.3 ${MONO}; gap: 12px; letter-spacing: .095em; margin: 20px 9px 6px; text-transform: uppercase; }
.cs-opt-heading:first-child { margin-top: 0; }
.cs-opt-heading::after { background: var(--ui-stroke-secondary); content: ''; flex: 1; height: 1px; }
.cs-opt-list:has(.cs-opt-heading) { max-height: max(205px, 100cqh - 320px); scroll-snap-type: none; }
.cs-opt-gap { height: 14px; }
.cs-opt-list { max-height: calc(41px * 12); min-height: 41px; overflow-y: auto; overscroll-behavior: contain; position: relative; scroll-snap-type: y mandatory; }
.cs-opt-list > .cs-opt-row { scroll-snap-align: start; }
.cs-opt-row { --cs-opt-mark: 21px; align-items: center; cursor: default; display: grid; font: 700 18px/1 ${DISPLAY}; grid-template-columns: var(--cs-opt-mark) minmax(36%, 1fr) minmax(0, max-content); height: 41px; padding: 0 6px; text-transform: uppercase; white-space: nowrap; }
.cs-opt-row[data-interactive] { cursor: pointer; }
.cs-opt-row.preview { grid-template-columns: var(--cs-opt-mark) minmax(0, 1fr) max-content 190px; height: auto; padding-block: 4px; }
.cs-opt-row.pick { grid-template-columns: var(--cs-opt-mark) minmax(50%, 1fr) minmax(0, max-content); }
.cs-opt-row > i { color: transparent; font-style: normal; }
.cs-opt-row > b { color: var(--ui-text-secondary); font-weight: 700; overflow: hidden; text-overflow: ellipsis; }
.cs-opt-row:has(> b > small) { height: auto; min-height: 41px; padding-block: 6px; }
.cs-opt-row > b > small { color: var(--ui-text-tertiary); display: block; font: 700 10.5px/1.3 ${MONO}; letter-spacing: .12em; margin-top: 4px; white-space: normal; }
.cs-opt-row > span { align-items: center; color: var(--ui-text-primary); display: inline-flex; gap: 6px; min-width: 0; padding-left: 10px; }
.cs-opt-row > span:has(button + button) { justify-content: space-between; min-width: 170px; }
.cs-opt-row > span:empty { padding: 0; }
.cs-opt-row button { appearance: none; background: none; border: 0; color: var(--ui-text-quaternary, var(--ui-text-tertiary)); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 32px; min-height: 34px; font: inherit; padding: 0 5px; text-transform: inherit; }
.cs-opt-row button:only-child { padding-inline: 8px; }
.cs-opt-row button > span { color: var(--ui-text-primary); overflow: hidden; text-overflow: ellipsis; }
.cs-opt-row > span:is(.cs-opt-danger, .cs-opt-good, .cs-opt-warn) button > span { color: inherit; }
.cs-opt-row > span:is(.cs-opt-good, .cs-opt-warn) button { color: inherit; }
.cs-opt-row button:hover, .cs-opt-tabs button:active { background: var(--ui-bg-quaternary); }
.cs-opt-row button:active { background: color-mix(in srgb, currentColor 20%, transparent); }
.cs-opt-box button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: -2px; }
.cs-opt-row > span.cs-opt-dim, .cs-opt-row > span.cs-opt-picked { display: block; overflow: hidden; text-overflow: ellipsis; }
.cs-opt-row > span.cs-opt-dim { color: var(--ui-text-tertiary); }
.cs-opt-row > span.cs-opt-picked, .cs-opt-row > span.cs-opt-good { color: var(--ui-green); }
.cs-opt-row > span.cs-opt-warn { color: var(--ui-yellow); }
.cs-opt-row.on { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); }
.cs-opt-row.on > i, .cs-opt-row.on button { color: var(--ui-accent); }
.cs-opt-row.on > b { color: var(--ui-text-primary); }
.cs-opt-row > span.cs-opt-danger, .cs-opt-row > span.cs-opt-danger button, .cs-opt-row:has(> span.cs-opt-danger) > b, .cs-opt-row.on:has(> span.cs-opt-danger) > i { color: var(--ui-red); }
.cs-opt-row.on:has(> span.cs-opt-danger) { background: color-mix(in srgb, var(--ui-red) 14%, transparent); }
.cs-opt-main { display: contents; }
.cs-opt-dlg { align-items: center; background: color-mix(in srgb, var(--ui-bg-editor) 55%, transparent); display: flex; inset: 0; justify-content: center; position: absolute; z-index: 1; }
.cs-opt-dlg-box[data-danger] { --cs-dialog-tone: var(--ui-red); }
.cs-opt-dlg-box { background: var(--ui-bg-editor); box-shadow: inset 0 0 0 3px var(--cs-dialog-tone, var(--ui-accent)), 0 0 0 4px color-mix(in srgb, var(--ui-bg-editor) 70%, transparent); display: grid; gap: 22px; max-height: 100%; overflow-y: auto; overscroll-behavior: contain; overflow-wrap: anywhere; padding: 28px clamp(16px, 5cqi, 40px); text-align: center; width: min(440px, calc(100% - 32px)); }
.cs-opt-dlg h3 { color: var(--ui-text-primary); font: 700 26px/1 ${DISPLAY}; margin: 0; text-transform: uppercase; }
.cs-opt-dlg p { color: var(--ui-text-secondary); font: 13px/1.5 ${MONO}; margin: 0; }
.cs-opt-dlg form { display: grid; gap: 14px; }
.cs-opt-dlg input[type=checkbox] { accent-color: var(--ui-accent); height: 16px; width: 16px; }
.cs-opt-dlg input:not([type=checkbox]) { background: var(--ui-bg-tertiary); border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: 700 22px/1 ${DISPLAY}; letter-spacing: .12em; outline: none; padding: 12px; text-align: center; text-transform: uppercase; width: 100%; }
.cs-opt-dlg input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-opt-dlg input[type=password] { font: 15px/1 ${MONO}; letter-spacing: normal; text-transform: none; }
.cs-opt-dlg-acts { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.cs-opt-dlg-acts button { appearance: none; background: none; border: 0; color: var(--ui-text-primary); cursor: pointer; font: 700 19px/1 ${DISPLAY}; padding: 10px 18px; text-transform: uppercase; }
.cs-opt-dlg-acts button:enabled:hover, .cs-opt-dlg-acts button:focus-visible { background: color-mix(in srgb, var(--ui-accent) 16%, transparent); }
.cs-opt-dlg-acts button.danger:enabled:hover, .cs-opt-dlg-acts button.danger:focus-visible { background: color-mix(in srgb, var(--ui-red) 16%, transparent); outline-color: var(--ui-red); }
.cs-opt-dlg-acts button.danger { color: var(--ui-red); }
.cs-opt-dlg-acts button:disabled { cursor: default; opacity: .45; }
.cs-opt-foot { border-top: 1px solid var(--ui-stroke-secondary); padding-top: 18px; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1 ${MONO}; gap: 20px; justify-content: center; letter-spacing: .12em; margin-top: 24px; text-transform: uppercase; }
.cs-opt-foot kbd { background: var(--ui-bg-tertiary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: inherit; margin-right: 6px; padding: 3px 6px; }
.cs-opt-aside { align-items: center; display: flex; justify-content: center; }
.cs-opt-game { aspect-ratio: 10 / 9; image-rendering: pixelated; object-fit: contain; width: 160px; }
.cs-opt-game[data-scale="2"] { width: 108px; }
.cs-opt-game[data-scale="3"] { width: 132px; }
.cs-opt-device { aspect-ratio: 850 / 1440; filter: drop-shadow(0 6px 0 color-mix(in srgb, black 35%, transparent)); overflow: hidden; position: relative; width: 166px; }
.cs-opt-shell { left: -44.7059%; max-width: none; position: absolute; top: -5.20833%; width: 188.235%; }
.cs-opt-screen { aspect-ratio: 10 / 9; image-rendering: pixelated; left: 18.3529%; object-fit: contain; position: absolute; top: 11.5278%; width: 62.1177%; }
.cs-opt-device[data-skin^=transparent-] .cs-opt-screen { top: 10.75%; }
.cs-opt-device[data-skin=supply-co] .cs-opt-shell { height: 135.02%; left: -66.3%; top: -16.37%; width: 230.55%; }
.cs-opt-preview { aspect-ratio: 1230 / 776; box-shadow: 0 0 0 3px var(--ui-accent); overflow: hidden; width: 168px; justify-self: end; }
.cs-opt-preview.blank { background: var(--ui-bg-editor); }
.cs-bg-frame { height: 100%; overflow: hidden; width: 100%; }
.cs-bg-preview { height: 776px; isolation: isolate; overflow: hidden; position: relative; transform-origin: 0 0; width: 1230px; }
@media (max-height: 820px) { .cs-opt-list { max-height: calc(41px * 8); } }
@media (max-height: 640px) { .cs-opt-list { max-height: calc(41px * 6); } }
@container (max-width: 730px) {
  .cs-opt-body.aside { gap: 12px; grid-template-columns: minmax(0, 1fr) 144px; }
  .cs-opt-device, .cs-opt-game { max-width: 140px; }
  .cs-opt-row { font-size: 16px; }
  .cs-opt-row.preview { grid-template-columns: var(--cs-opt-mark) minmax(0, 1fr) max-content 150px; }
  .cs-opt-preview { width: 132px; }
}
@container (max-width: 600px) {
  .cs-opt-gear { padding: 0 7px; }
  .cs-opt-gear-label { display: none; }
  .cs-opt-box { padding: 24px 16px; width: calc(100% - 24px); }
  .cs-opt-box h2 { font-size: 30px; }
  .cs-opt-subhead h2 { font-size: 22px; }
  .cs-opt-subhead button { font-size: 11px; padding-inline: 0; }
  .cs-opt-body.aside { align-items: center; grid-template-columns: minmax(0, 1fr); }
  .cs-opt-tabs { gap: 8px; justify-content: space-between; margin: 14px 0 20px; }
  .cs-opt-tabs button { font-size: clamp(11px, 3.4cqi, 15px); padding: 0 2px; }
  .cs-opt-row { --cs-opt-mark: 17px; font-size: clamp(13px, 4cqi, 15px); padding-inline: 3px; }
  .cs-opt-row.preview { grid-template-columns: var(--cs-opt-mark) minmax(0, 1fr) max-content; min-height: 41px; padding-block: 10px; }
  .cs-opt-preview { grid-column: 1 / -1; justify-self: center; margin-top: 14px; width: 160px; }
  .cs-opt-device { width: 100px; }
  .cs-opt-heading { font-size: 10px; margin-inline: 4px; }
  .cs-opt-foot { font-size: 10px; gap: 10px; }
  .cs-opt-row > span:has(button + button) { min-width: 140px; }
  .cs-opt-row > span { gap: 2px; padding-left: 4px; }
}
`
