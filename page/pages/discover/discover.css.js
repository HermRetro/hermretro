import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const DISCOVER_CSS = `
.cs-dis { display: grid; gap: clamp(18px, 2.3cqi, 32px); grid-template-columns: minmax(0, 1fr); }
.cs-dis-tools { display: grid; gap: 10px; grid-template-columns: minmax(140px, 1fr) repeat(2, minmax(130px, 15%)); }
.cs-dis-tools label, .cs-dis-tools select { background: var(--ui-bg-editor); border: 1px solid var(--ui-stroke-secondary); color: var(--ui-text-primary); font: 12px/1.4 ${MONO}; min-width: 0; padding: 0 12px; height: 38px; }
.cs-dis-tools label { align-items: center; display: flex; gap: 9px; color: var(--ui-text-tertiary); }
.cs-dis-tools input { background: transparent; border: none; color: var(--ui-text-primary); flex: 1; font: inherit; min-width: 0; outline: none; }
.cs-dis-tools select { cursor: pointer; }
.cs-dis-tools label:focus-within, .cs-dis-tools select:focus-visible { border-color: var(--ui-accent); outline: 1px solid var(--ui-accent); }
.cs-dis-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, clamp(178px, 16cqi, 280px)), 1fr)); gap: 28px clamp(14px, 1.7cqi, 26px); }
.cs-dis-cover { all: unset; cursor: pointer; min-width: 0; display: grid; align-content: start; gap: 7px; grid-template-columns: minmax(0, 1fr); }
.cs-dis-cover .cs-screen, .cs-dis-shots img { outline: 1px solid var(--ui-stroke-secondary); outline-offset: -1px; }
.cs-dis-cover .cs-screen { margin-bottom: 5px; }
.cs-dis-cover:hover .cs-screen, .cs-dis-cover:focus-visible .cs-screen { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-dis-cover strong { font: 700 20px/1.1 ${DISPLAY}; text-transform: uppercase; letter-spacing: .02em; }
.cs-dis-cover strong, .cs-dis-meta span { white-space: nowrap; text-overflow: ellipsis; overflow: hidden; }
.cs-dis-meta { display: flex; justify-content: space-between; gap: 8px; font: 11px/1.4 ${MONO}; color: var(--ui-text-secondary); }
.cs-dis-meta span + span { flex: none; color: var(--ui-accent); }
.cs-dis-back { all: unset; align-items: center; display: inline-flex; gap: 8px; cursor: pointer; color: var(--ui-text-secondary); font: 700 12px/1.4 ${MONO}; justify-self: start; scroll-margin-top: 85px; }
.cs-dis-back:hover { color: var(--ui-accent); }
.cs-dis-back:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 4px; }
.cs-dis-game { display: grid; align-items: center; grid-template-columns: minmax(160px, min(28%, 270px)) minmax(0, 1fr); gap: clamp(24px, 4cqi, 64px); }
.cs-dis-game .cs-cart { pointer-events: none; }
.cs-dis-info { display: flex; flex-direction: column; gap: 14px; overflow-wrap: anywhere; align-items: start; }
.cs-dis-author { color: var(--ui-accent); font: 13px/1.4 ${MONO}; }
.cs-dis .cs-lede { white-space: pre-wrap; overflow-wrap: anywhere; }
.cs-dis .cs-error { flex-basis: 100%; }
.cs-dis-shots { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); gap: clamp(12px, 2cqi, 24px); max-width: 1020px; }
.cs-dis-shots .cs-screen { max-width: 320px; }
@container (max-width: 620px) {
  .cs-dis-tools { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cs-dis-tools label { grid-column: 1 / -1; }
  .cs-dis-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cs-dis-cover strong { font-size: 16px; }
  .cs-dis-meta { flex-wrap: wrap; gap: 3px 8px; }
  .cs-dis-game { grid-template-columns: minmax(0, 1fr); }
  .cs-dis-game .cs-cart { width: min(52%, 184px); justify-self: center; }
  .cs-dis-shots { grid-template-columns: repeat(auto-fit, minmax(min(100%, 128px), 1fr)); }
}
`
