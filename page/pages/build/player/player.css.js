import { MONO } from '#shared/styles/tokens.js'

export const INLINE_PLAYER_CSS = `
.cs-b-pc { animation: cs-b-in .2s ease-out; display: flex; flex: none; flex-direction: column; gap: 6px; max-width: 100%; position: relative; width: 208px; }
.cs-b-pc-screen { appearance: none; background: none; border: 0; border-radius: 8px; cursor: pointer; display: block; overflow: hidden; padding: 0; width: 100%; }
.cs-b-pc-screen:disabled { cursor: default; opacity: .62; }
.cs-b-pc-img { aspect-ratio: 160 / 144; display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-b-pc-go { align-items: center; appearance: none; backdrop-filter: blur(6px); background: color-mix(in srgb, black 62%, transparent); border: 0; border-radius: 999px; bottom: 8px; color: white; cursor: pointer; display: inline-flex; font: inherit; font-size: 12.5px; font-weight: 600; gap: 6px; left: 8px; padding: 6px 13px 6px 10px; position: absolute; transition: background .12s ease; }
.cs-b-pc-go:hover { background: color-mix(in srgb, black 78%, transparent); }
.cs-b-pc-wait { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-pc.compact { width: auto; }
.cs-b-pc.compact .cs-b-pc-go { background: var(--ui-accent); border-radius: 8px; color: var(--ui-bg-editor); font-size: 13px; padding: 9px 16px; position: static; }
.cs-b-pc.compact .cs-b-pc-go:hover { filter: brightness(1.1); }

.cs-ip { animation: cs-b-in .22s ease-out; background: color-mix(in srgb, var(--ui-bg-editor) 70%, black); border-radius: 12px; box-shadow: 0 0 0 1px var(--ui-stroke-tertiary); container-type: inline-size; display: flex; flex-direction: column; overflow: hidden; }
.cs-ip-bar { align-items: center; background: var(--ui-bg-secondary); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 4px; min-height: 40px; padding: 5px 8px 5px 12px; white-space: nowrap; }
.cs-ip-game .cs-ip-bar { background: none; border: 0; flex-wrap: wrap; justify-content: center; padding: 0 4px 8px; }
.cs-ip-game .cs-ip-pop { bottom: calc(100% + 6px); left: 50%; max-height: min(var(--cs-ip-height), 65vh); max-width: 95cqi; right: auto; top: auto; transform: translateX(-50%); }
.cs-ip-game .cs-ip-menu:first-child .cs-ip-pop { left: 0; transform: none; }
.cs-ip-game .cs-ip-lbl { max-width: 90px; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-bar.annotating { background: color-mix(in srgb, var(--ui-accent) 14%, var(--ui-bg-secondary)); }
.cs-ip-title { font-size: 12.5px; margin-left: 4px; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-hint { font-size: 12px; margin-left: 6px; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-hint.marked { color: var(--ui-accent); font-weight: 600; }
.cs-ip-ann-ic { color: var(--ui-accent); display: inline-flex; }
.cs-ip-btn { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: inline-flex; flex: none; font: inherit; font-size: 12px; gap: 5px; height: 28px; padding: 0 7px; }
.cs-ip-btn:hover:not(:disabled) { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-btn:disabled { cursor: default; opacity: .45; }
.cs-ip-btn[aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 18%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 55%, transparent); color: var(--ui-text-primary); }
.cs-ip-btn.primary { background: var(--ui-accent); color: white; }
.cs-ip-btn.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--ui-accent) 85%, white); color: white; }
.cs-ip-menu { flex: none; position: relative; }
.cs-ip-pop { background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 9px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary), 0 12px 30px color-mix(in srgb, black 35%, transparent); display: flex; flex-direction: column; max-height: 300px; min-width: 170px; overflow-y: auto; padding: 4px; position: absolute; right: 0; top: calc(100% + 6px); z-index: 20; }
.cs-ip-pop-row { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; font-size: 12.5px; gap: 8px; padding: 6px 8px; text-align: left; }
.cs-ip-pop-row:hover { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-pop-row > span { flex: 1; }
.cs-ip-swatch { border-radius: 4px; box-shadow: inset 0 0 0 1px color-mix(in srgb, white 25%, transparent); display: block; height: 14px; width: 14px; }
.cs-ip-body { display: flex; flex-wrap: wrap; min-height: 0; }
.cs-ip-game { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-ip.narrow .cs-ip-game { flex: 1 0 100%; order: -1; }
.cs-ip-feedback:not([hidden]) { display: flex; flex: 1 0 100%; min-width: 0; }
.cs-ip.testing .cs-ip-feedback { border-left: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; flex: 0 0 var(--cs-ip-rail); }
.cs-ip.testing:not(.narrow) .cs-ip-game { min-height: 440px; }
.cs-ip.testing:not(.narrow) .cs-ip-feedback { contain: size; overflow-y: auto; }
.cs-ip.narrow.testing .cs-ip-feedback, .cs-ip.narrow .cs-pc { border-top: 1px solid var(--ui-stroke-tertiary); flex: 1 1 145px; max-height: var(--cs-ip-below); overflow-y: auto; }
.cs-ip.narrow .cs-ip-aside { width: 100%; }
.cs-ip-aside { border-right: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; flex-direction: column; gap: 12px; overflow-y: auto; padding: 12px; width: 220px; }
.cs-ip-stage { align-items: center; background: radial-gradient(ellipse at center, color-mix(in srgb, var(--ui-bg-editor) 85%, black), color-mix(in srgb, var(--ui-bg-editor) 55%, black) 75%); display: flex; flex: 1; flex-direction: column; justify-content: center; min-width: 0; padding: 16px; }
.cs-ip-screen { flex: none; max-width: 100%; position: relative; }
.cs-ip-screen[data-view=screen] { border-radius: 4px; box-shadow: 0 0 0 1px color-mix(in srgb, white 8%, transparent), 0 20px 50px color-mix(in srgb, black 55%, transparent); overflow: hidden; }
.cs-ip-screen:fullscreen { align-items: center; background: black; border-radius: 0; display: flex; height: 100%; justify-content: center; width: 100%; }
.cs-ip-fit { flex: none; max-width: 100%; }
.cs-ip-fit > .cs-rp-stage { height: 100%; width: 100%; }
.cs-ip-panel { background: var(--ui-bg-secondary); border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; flex-direction: column; gap: 4px; font-size: 12.5px; overflow-y: auto; padding: 12px 14px; width: 300px; }
.cs-ip-panel.tabs { border-left: 0; border-top: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; min-width: 0; padding-top: 0; width: 100%; }
.cs-ip-sh { align-items: center; color: var(--ui-text-quaternary); display: flex; font: 700 10px ${MONO}; justify-content: space-between; letter-spacing: .08em; margin-top: 10px; text-transform: uppercase; }
.cs-ip-panel > .cs-ip-sh:first-child { margin-top: 0; }
.cs-ip-note { color: var(--ui-text-secondary); line-height: 1.45; margin: 0; }
.cs-ip-marks { display: flex; flex-direction: column; gap: 8px; list-style: none; margin: 0; padding: 0; }
.cs-ip-mark { border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 8px; padding: 8px; }
.cs-ip-mark-head { align-items: center; display: flex; gap: 8px; }
.cs-ip-n { background: var(--ui-accent); border-radius: 50%; color: white; display: grid; flex: none; font: 700 10.5px ${MONO}; height: 18px; place-items: center; width: 18px; }
.cs-ip-crop { border-radius: 5px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary); flex: none; height: 44px; image-rendering: pixelated; object-fit: contain; width: 44px; }
.cs-ip-mark-name { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-ip-mark-name span { font-size: 11px; }
.cs-ip-colors { align-items: center; display: flex; gap: 6px; }
.cs-ip-swatch-in { border-radius: 6px; cursor: pointer; display: block; height: 24px; position: relative; width: 24px; }
.cs-ip-swatch-in i { border-radius: 6px; box-shadow: inset 0 0 0 1px color-mix(in srgb, white 22%, transparent); display: block; height: 100%; width: 100%; }
.cs-ip-swatch-in.changed { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-ip-swatch-in input { cursor: pointer; height: 100%; inset: 0; opacity: 0; position: absolute; width: 100%; }
.cs-ip-mark-note { background: var(--ui-bg-editor); border: 1px solid var(--ui-stroke-secondary); border-radius: 7px; color: var(--ui-text-primary); font: inherit; font-size: 12.5px; padding: 6px 8px; resize: vertical; }
.cs-ip-mark-note:focus { border-color: var(--ui-accent); outline: none; }
@container (max-width: 640px) { .cs-ip-lbl, .cs-ip-hint { display: none; } }
@media (prefers-reduced-motion: reduce) { .cs-ip, .cs-b-pc { animation: none; } }
`

export const PLAYTEST_CSS = `
.cs-pc { background: var(--ui-bg-secondary); border-right: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; flex: 0 0 var(--cs-ip-rail); min-width: 0; overflow-y: auto; padding: 10px 12px; }
.cs-ip:not(.narrow) .cs-ip-body > .cs-pc { contain: size; }
.cs-ip-aside .cs-pc { border: 0; flex: none; padding: 0; }
.cs-pc-heading { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; font-size: 13px; font-weight: 600; gap: 5px; padding-bottom: 9px; }
.cs-pc-heading b { font-weight: inherit; }
.cs-pc-heading .cs-ip-btn { padding: 0 3px; }
.cs-pc-heading > .codicon, .cs-pc .cs-b-link { color: var(--ui-text-secondary); }
.cs-pc .cs-b-link { align-items: center; display: inline-flex; font-size: 12px; gap: 4px; margin-top: 8px; }
.cs-pc-row { align-items: center; display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 6px; justify-content: space-between; padding: 11px 0; }
.cs-pc-row + .cs-pc-row { border-top: 1px solid var(--ui-stroke-tertiary); }
.cs-pc-name { flex: 1 1 52px; line-height: 1.4; min-width: 0; overflow-wrap: anywhere; }
.cs-pc-name span { color: var(--ui-text-tertiary); display: block; font-size: 11.5px; }
.cs-pc-caps { display: grid; flex: none; gap: 4px; max-width: 100%; }
.cs-pc-caps > div { display: flex; flex-wrap: wrap; gap: 3px; }
.cs-pc-caps kbd { background: var(--ui-bg-tertiary); border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 5px; color: var(--ui-text-primary); display: inline-grid; font: 600 11px/1 ${MONO}; max-width: 100%; min-height: 23px; min-width: 21px; overflow-wrap: anywhere; padding: 0 4px; place-items: center; }
.cs-pc-caps kbd.held { background: var(--ui-accent); border-color: var(--ui-accent); color: white; transform: translateY(1px); }
.cs-pc-row:has(.cs-pc-pad) .cs-pc-name { flex-basis: 100%; }
.cs-pc-caps:has(.cs-pc-pad) { display: flex; flex-wrap: wrap; gap: 5px; }
.cs-pc-caps .cs-pc-pad { display: grid; gap: 2px; grid-template-columns: repeat(3,21px); }
.cs-pc-pad kbd:nth-child(2) { grid-area: 1 / 2; }
.cs-pc-pad kbd:first-child { grid-area: 2 / 1; }
.cs-pc-pad kbd:nth-child(3) { grid-area: 2 / 2; }
.cs-pc-pad kbd:last-child { grid-area: 2 / 3; }
.cs-pt-footer, .cs-pt-row, .cs-pt-entry { align-items: center; display: flex; gap: 8px; }
.cs-pt-footer, .cs-pt-row { flex-wrap: wrap; }
.cs-pt-footer, .cs-pt-panel { background: var(--ui-bg-secondary); border: 0; border-top: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; margin: 0; min-width: 0; padding: 10px 14px; width: 100%; }
.cs-pt-footer .cs-b-pm-btn, .cs-pt-panel .cs-b-pm-btn, .cs-pt-editor .cs-b-pm-btn, .cs-pt-panel .cs-b-link, .cs-pt-footer .cs-b-link { align-items: center; display: inline-flex; gap: 6px; }
.cs-pt-note { color: var(--ui-text-secondary); flex: 1 1 110px; font-size: 12px; overflow-wrap: anywhere; }
.cs-pt-note + .cs-grow { display: none; }
.cs-pt-badge { background: color-mix(in srgb, var(--ui-accent) 18%, transparent); border-radius: 5px; font: 600 11px ${MONO}; padding: 2px 5px; }
.cs-pt-panel { border: 0; display: flex; flex-direction: column; gap: 10px; padding: 10px 12px; scroll-margin-block: 12px; }
.cs-pt-panel > * { flex-shrink: 0; }
.cs-pt-panel .cs-b-link { color: var(--ui-text-secondary); font-size: 12px; }
.cs-pt-panel .cs-ip-btn { padding: 0 3px; }
.cs-pt-options { display: grid; gap: 7px; grid-template-columns: minmax(0, 1fr); }
.cs-pt-issue { align-self: flex-start; margin-top: auto; }
.cs-ip.narrow .cs-pt-panel { gap: 6px; }
.cs-ip.narrow .cs-pt-options { gap: 5px; grid-template-columns: repeat(auto-fit, minmax(min(108px, 100%), 1fr)); }
.cs-ip.narrow .cs-pt-options button { padding: 5px 8px; }
.cs-pt-progress { color: var(--ui-text-tertiary); font: 11px ${MONO}; }
.cs-pt-question { font-size: 13px; font-weight: 500; line-height: 1.4; overflow-wrap: anywhere; }
.cs-pt-panel .cs-b-sugg-chip { border-radius: 8px; border-style: solid; font-size: 12.5px; overflow-wrap: anywhere; padding: 6px 12px; }
.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 15%, transparent); border: 1px solid var(--ui-accent); color: var(--ui-text-primary); }
.cs-pt-entry { flex-wrap: wrap; background: var(--ui-bg-editor); border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); padding: 8px 10px; }
.cs-pt-entry:focus-within { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-pt-entry textarea { background: none; border: 0; color: inherit; flex: 1 1 90px; font: inherit; min-width: 0; outline: none; padding: 0; resize: vertical; }
.cs-pt-thumb { flex: none; position: relative; width: 50px; }
.cs-pt-thumb img, .cs-pt-image img { border-radius: 5px; display: block; image-rendering: pixelated; width: 100%; }
.cs-pt-answer { border-bottom: 1px solid var(--ui-stroke-tertiary); padding: 10px 0; }
.cs-pt-answer .cs-grow { min-width: 80px; overflow-wrap: anywhere; white-space: pre-wrap; }
.cs-pt-list { max-height: 260px; overflow-y: auto; }
.cs-pt-list .cs-b-pm-eyebrow { display: block; margin: 10px 0 5px; }
.cs-pt-check { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; gap: 8px; justify-content: space-between; overflow-wrap: anywhere; padding: 7px; text-align: left; width: 100%; }
.cs-pt-check:hover { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-stage.marking { position: relative; }
.cs-ip-stage.marking .cs-ip-screen { visibility: hidden; }
.cs-pt-editor { align-items: center; container-type: size; background: var(--ui-bg-editor); display: flex; flex-direction: column; gap: 12px; inset: 0; justify-content: center; padding: 12px; position: absolute; }
.cs-pt-image { aspect-ratio: 10 / 9; background: transparent; border: 0; cursor: crosshair; display: block; padding: 0; position: relative; width: min(100cqw, calc((100cqh - 48px) * 10 / 9)); }
.cs-pt-pin { background: color-mix(in srgb, var(--ui-accent) 15%, transparent); border: 2px solid white; border-radius: 4px; box-shadow: 0 0 0 2px var(--ui-accent); height: 8%; left: 50%; pointer-events: none; position: absolute; top: 50%; transform: translate(-50%,-50%); width: 7.2%; }
.cs-pt-pin .cs-ip-n { box-shadow: 0 0 0 1px white; position: absolute; right: -10px; top: -10px; }
.cs-pt-thumb .cs-pt-pin { background: var(--ui-accent); border-radius: 50%; height: 8px; width: 8px; }
.cs-pt-thumb .cs-ip-n { display: none; }
@container (max-width: 460px) {
  .cs-ip-bar { gap: 1px; padding-left: 8px; }
  .cs-ip-bar .cs-ip-btn { padding: 0 5px; }
  .cs-pt-panel, .cs-pt-footer { padding: 10px; }
  .cs-pt-row, .cs-pt-footer { gap: 5px; }
  .cs-pt-panel .cs-b-sugg-chip { font-size: 11.5px; padding: 5px 8px; }
  .cs-pt-panel .cs-b-pm-btn { padding: 8px; }
}
`
