import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const INLINE_PLAYER_CSS = `
.cs-b-pc.unplayable { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-ip { animation: cs-b-in .16s ease-out; background: var(--ui-bg-editor); border: 1px solid var(--ui-stroke-secondary); border-radius: 10px; box-shadow: 0 25px 85px color-mix(in srgb, black 45%, transparent); color: var(--ui-text-primary); container-type: inline-size; font: inherit; inset: 0; margin: auto; max-height: calc(100dvh - 24px); max-width: calc(100vw - 24px); overflow: auto; overscroll-behavior: contain; padding: 0; position: fixed; }
.cs-ip::backdrop { background: color-mix(in srgb, black 60%, transparent); }
.cs-ip-bar { align-items: center; background: var(--ui-bg-secondary); border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 8px; min-height: 58px; padding: 8px 14px; position: relative; white-space: nowrap; z-index: 2; }
.cs-ip-thumb { border-radius: 3px; height: 30px; image-rendering: pixelated; width: 33px; }
.cs-ip-thumb.ph { display: none; }
.cs-ip-modes { display: flex; left: 50%; position: absolute; transform: translateX(-50%); }
.cs-ip-modes button { background: transparent; border: 1px solid var(--ui-stroke-secondary); color: var(--ui-text-secondary); cursor: pointer; font: 700 11px ${MONO}; letter-spacing: .09em; padding: 7px 15px; text-transform: uppercase; }
.cs-ip-modes button[aria-pressed=true] { background: var(--ui-accent); border-color: var(--ui-accent); color: var(--ui-bg-editor); }
.cs-ip-bar .cs-ip-note { max-width: 12%; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-bar .cs-ip-lbl { max-width: 90px; overflow: hidden; text-overflow: ellipsis; }
@container (max-width: 920px) {
  .cs-ip-modes { justify-content: center; order: 1; position: static; transform: none; width: 100%; }
  .cs-ip-bar .cs-ip-note { display: none; }
  .cs-ip-bar .cs-ip-title { max-width: 38%; }
}
.cs-ip-bar.annotating { background: color-mix(in srgb, var(--ui-accent) 14%, var(--ui-bg-secondary)); }
.cs-ip-title { font: 400 19px/1.15 ${DISPLAY}; letter-spacing: .03em; margin-left: 4px; max-width: 18%; text-transform: uppercase; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-hint { font-size: 12px; margin-left: 6px; overflow: hidden; text-overflow: ellipsis; }
.cs-ip-hint.marked { color: var(--ui-accent); font-weight: 600; }
.cs-ip-ann-ic { color: var(--ui-accent); display: inline-flex; }
.cs-ip-btn { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: inline-flex; flex: none; font: inherit; font-size: 12px; gap: 5px; height: 28px; padding: 0 7px; }
.cs-ip-btn:hover:not(:disabled) { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-btn:disabled { cursor: default; opacity: .45; }
.cs-ip-btn[aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 18%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 55%, transparent); color: var(--ui-text-primary); }
.cs-ip-btn.primary { background: var(--ui-accent); color: var(--ui-bg-editor); }
.cs-ip-btn:focus-visible, .cs-ip-pop-row:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: -2px; }
.cs-ip-btn.primary:focus-visible { outline-color: currentColor; }
.cs-ip-btn:enabled:active, .cs-ip-pop-row:enabled:active { box-shadow: inset 0 0 0 1px currentColor; }
.cs-ip-btn.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--ui-accent) 85%, var(--ui-text-primary)); color: var(--ui-bg-editor); }
.cs-ip-menu { flex: none; position: relative; }
.cs-ip-pop { background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 9px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary), 0 12px 30px color-mix(in srgb, black 35%, transparent); display: flex; flex-direction: column; max-height: 300px; min-width: 170px; overflow-y: auto; padding: 4px; position: absolute; right: 0; top: calc(100% + 6px); z-index: 20; }
.cs-ip-pop-row { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; font-size: 12.5px; gap: 8px; padding: 6px 8px; text-align: left; }
.cs-ip-pop-row:disabled { opacity: .45; cursor: default; }
.cs-ip-pop-row:enabled:hover { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-pop-row > span { flex: 1; }
.cs-ip-swatch { border-radius: 4px; box-shadow: inset 0 0 0 1px color-mix(in srgb, white 25%, transparent); display: block; height: 14px; width: 14px; }
.cs-ip-body { display: flex; }
.cs-ip.testing:not(.narrow) .cs-ip-body { min-height: min(510px, 100dvh - 130px); }
.cs-ip-game { display: flex; flex: 1; flex-direction: column; min-width: 0; outline: none; }
.cs-ip.testing .cs-ip-feedback:not([hidden]) { background: var(--ui-bg-secondary); border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; flex-direction: column; overflow-y: auto; width: var(--cs-ip-rail); }
.cs-ip:not(.testing,.narrow) .cs-ip-body { flex-wrap: wrap; }
.cs-ip:not(.testing) .cs-ip-feedback:not([hidden]):not(:empty) { flex-basis: 100%; padding: 4px 12px 10px; text-align: right; }
.cs-ip:not(.testing) .cs-ip-feedback .cs-b-link { background: var(--ui-bg-secondary); border-radius: 5px; padding: 6px 10px; }
.cs-ip.testing:not(.narrow) .cs-ip-feedback, .cs-ip:not(.narrow) .cs-ip-panel { contain: size; }
.cs-ip.narrow .cs-ip-body { flex-direction: column; }
.cs-ip.narrow .cs-ip-feedback { border-left: 0; border-top: 1px solid var(--ui-stroke-tertiary); width: 100%; }
.cs-ip-stage { align-items: center; background: color-mix(in srgb, var(--ui-bg-editor) 70%, black); display: flex; flex: 1; flex-direction: column; justify-content: center; min-height: 200px; min-width: 0; padding: 22px 12px; }
.cs-ip-screen { flex: none; max-width: 100%; position: relative; }
.cs-ip-screen[data-view=screen] { border-radius: 4px; box-shadow: 0 0 0 1px color-mix(in srgb, white 8%, transparent), 0 20px 50px color-mix(in srgb, black 55%, transparent); overflow: hidden; }
.cs-ip-screen:fullscreen { align-items: center; background: black; border-radius: 0; display: flex; height: 100%; justify-content: center; width: 100%; }
.cs-ip-fit { position:relative; flex: none; max-width: 100%; }
.cs-ip-fit > .cs-rp-stage { height: 100%; width: 100%; }
.cs-ip-panel { background: var(--ui-bg-secondary); border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; flex-direction: column; gap: 4px; font-size: 12.5px; overflow-y: auto; padding: 12px 14px; width: var(--cs-ip-rail); }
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
.cs-b-pm-eyebrow { color: var(--ui-text-tertiary); font: 700 10px/1 ${MONO}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-card { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; font-size: 13.5px; gap: 12px; padding: 14px 16px; position: relative; }
.cs-b-pm-row { align-items: center; display: flex; gap: 8px; }
.cs-b-pm-btn { appearance: none; background: transparent; border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); cursor: pointer; font: inherit; font-size: 12.5px; font-weight: 600; line-height: 1; padding: 8px 13px; }
.cs-b-pm-btn.go { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
.cs-b-pm-btn:disabled { cursor: default; opacity: .45; }
.cs-b-pm-ready { align-items: center; border-radius: 5px; flex-flow: row wrap; gap: 16px; padding: 12px 18px 12px 12px; width: 100%; }
.cs-b-pm-ready > .cs-grow { display: grid; flex: 1 1 160px; gap: 8px; overflow-wrap: anywhere; }
.cs-b-pm-ready .cs-b-pm-row { flex-wrap: wrap; margin-left: auto; }
.cs-b-pm-ready .cs-b-pc-go { align-items: center; border-radius: 5px; display: inline-flex; gap: 7px; padding: 10px 16px; }
.cs-b-pm-ready .cs-cart { flex: none; pointer-events: none; width: 80px; }
.cs-pc { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-wrap: wrap; gap: 10px 18px; justify-content: center; max-height: 180px; min-height: 54px; overflow-y: auto; padding: 10px 12px; }
.cs-pc-heading { align-items: center; display: flex; gap: 6px; }
.cs-pc-heading b { font: 400 18px/1.2 ${DISPLAY}; letter-spacing: .03em; text-transform: uppercase; }
.cs-pc .cs-b-link { align-items: center; color: var(--ui-text-secondary); display: inline-flex; font-size: 12px; gap: 4px; }
.cs-pc-row { align-items: center; color: var(--ui-text-secondary); display: flex; flex-direction: row-reverse; font-size: 13px; gap: 7px; max-width: 100%; }
.cs-pc-name { line-height: 1.4; max-width: 180px; min-width: 0; overflow-wrap: anywhere; }
.cs-pc-name span { color: var(--ui-text-tertiary); display: block; font-size: 11.5px; }
.cs-pc-caps { display: grid; flex: none; gap: 4px; max-width: 100%; }
.cs-pc-caps > div { display: flex; flex-wrap: wrap; gap: 3px; }
.cs-pc-caps kbd { background: var(--ui-bg-tertiary); border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 5px; color: var(--ui-text-primary); display: inline-grid; font: 600 11px/1 ${MONO}; max-width: 100%; min-height: 23px; min-width: 21px; overflow-wrap: anywhere; padding: 0 4px; place-items: center; }
.cs-pc-caps kbd.held { background: var(--ui-accent); border-color: var(--ui-accent); color: white; transform: translateY(1px); }
.cs-pt-row, .cs-pt-entry { align-items: center; display: flex; flex-wrap: wrap; gap: 10px; }
.cs-pt-panel { border: 0; display: flex; flex: 1; flex-direction: column; font-size: 14px; gap: 17px; margin: 0; min-width: 0; padding: 22px clamp(14px, 2cqi, 26px) 14px; width: 100%; }
.cs-pt-panel > * { flex-shrink: 0; }
.cs-pt-panel .cs-b-link, .cs-pt-panel .cs-b-pm-btn, .cs-pt-editor .cs-b-pm-btn { align-items: center; display: inline-flex; gap: 8px; }
.cs-pt-panel .cs-b-pm-btn { border-radius: 5px; padding: 11px 17px; }
.cs-pt-panel .cs-b-link { color: var(--ui-text-secondary); font-size: 12px; }
.cs-pt-panel .cs-ip-btn { padding: 0 3px; }
.cs-pt-options { display: grid; gap: 9px; grid-template-columns: minmax(0, 1fr); }
.cs-pt-bottom { border-top: 1px solid var(--ui-stroke-tertiary); margin-top: auto; padding-top: 13px; }
.cs-pt-progress { color: var(--ui-accent); font: 700 13px ${MONO}; }
.cs-pt-meter { display: flex; gap: 4px; }
.cs-pt-meter i { background: var(--ui-stroke-secondary); flex: 1; height: 4px; }
.cs-pt-meter .on { background: var(--ui-accent); }
.cs-pt-question { font-size: 18px; font-weight: 600; line-height: 1.4; overflow-wrap: anywhere; }
.cs-pt-panel .cs-b-sugg-chip { align-items: center; border-radius: 5px; border-style: solid; display: flex; font-size: 14px; gap: 12px; min-height: 44px; overflow-wrap: anywhere; padding: 9px 14px; }
.cs-pt-panel .cs-b-sugg-chip::before { border: 1px solid var(--ui-text-tertiary); border-radius: 50%; content: ''; flex: none; height: 14px; width: 14px; }
.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true]::before { background: var(--ui-accent); border-color: var(--ui-accent); box-shadow: inset 0 0 0 3px var(--ui-bg-secondary); }
.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 15%, transparent); border: 1px solid var(--ui-accent); color: var(--ui-text-primary); }
.cs-pt-entry { flex-wrap: wrap; background: var(--ui-bg-editor); border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); padding: 8px 10px; }
.cs-pt-entry:focus-within { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-pt-entry textarea { background: none; border: 0; color: inherit; flex: 1 1 90px; font: inherit; min-width: 0; outline: none; padding: 0; resize: vertical; }
.cs-pt-thumb { flex: none; position: relative; width: 74px; }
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
  .cs-pt-panel { gap: 12px; padding: 14px; }
  .cs-pt-row { gap: 5px; }
  .cs-pt-panel .cs-b-sugg-chip { font-size: 11.5px; padding: 5px 8px; }
  .cs-pt-panel .cs-b-pm-btn { padding: 8px; }
}
`
