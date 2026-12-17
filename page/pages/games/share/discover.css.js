import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const DISCOVER_CSS = `
.cs-share-listing { border-block: 1px solid var(--ui-stroke-secondary); }
.cs-share-check { display: flex; align-items: center; gap: 10px; cursor: pointer; padding: 4px 0; }
.cs-share-check input { flex: none; width: 17px; height: 17px; margin: 0; accent-color: var(--ui-accent); cursor: pointer; }
.cs-share-opt { padding-block: 13px; font: 700 18px/1.1 ${DISPLAY}; text-transform: uppercase; }
.cs-share-opt:has(:checked) { color: var(--ui-accent); }
.cs-share-form, .cs-share-preview, .cs-share-status { display: grid; min-width: 0; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 14px; background: var(--ui-bg-secondary); border-left: 3px solid var(--ui-accent); margin-block: 0 14px; }
.cs-share-status { margin: 8px 0; padding-block: 10px; gap: 7px; }
.cs-share-fields { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; }
.cs-share-form label:not(.cs-share-check), .cs-share-bar > strong, .cs-share-checks summary { font: 700 12px/1.4 ${MONO}; color: var(--ui-text-secondary); }
.cs-share-form :is(input:not([type]),select,textarea) {
  display: block; width: 100%; min-width: 0; margin-top: 5px; padding: 7px 9px; box-sizing: border-box;
  font: 400 13px/1.4 ${MONO}; color: var(--ui-text-primary); background: var(--ui-bg-editor);
  border: 1px solid var(--ui-stroke-secondary); border-radius: 0;
}
.cs-share-form textarea { resize: vertical; min-height: 56px; }
.cs-share-form textarea:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-share-bar { display: flex; gap: 6px 12px; align-items: center; flex-wrap: wrap; }
.cs-share-bar > :first-child { margin-right: auto; }
.cs-share-bar button {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 6px 9px; min-height: 30px;
  cursor: pointer; font: 700 11px/1.3 ${MONO}; background: var(--ui-bg-editor); color: var(--ui-accent); border: 1px solid var(--ui-stroke-secondary); border-radius: 0;
}
.cs-share-bar button:enabled:hover, .cs-share-shots button:enabled:hover { border-color: var(--ui-accent); }
.cs-share-bar button:disabled, .cs-share-shots button:disabled { opacity: .5; cursor: default; }
.cs-share-shots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.cs-share-form .cs-share-shots { margin-top: 8px; }
.cs-share-shots button { position: relative; padding: 2px; background: var(--ui-bg-editor); border-radius: 0; border: 2px solid var(--ui-stroke-secondary); cursor: pointer; }
.cs-share-shots button[aria-pressed=true] { border-color: var(--ui-accent); }
.cs-share-shots span { position: absolute; top: 0; left: 0; padding: 3px 6px; font: 700 16px/1 ${DISPLAY}; background: var(--ui-accent); color: var(--ui-bg-editor); }
.cs-share-shots img { display: block; width: 100%; aspect-ratio: 10/9; image-rendering: pixelated; }
.cs-share-checks { align-items: flex-start; padding-block: 8px; border-block: 1px solid var(--ui-stroke-secondary); }
.cs-share-checks > :first-child { flex: 1; min-width: min(100%, 150px); }
.cs-share-checks summary { padding-block: 7px; }
.cs-share-checks details > div { display: flex; gap: 6px; align-items: baseline; padding-block: 5px; }
.cs-share-checks [data-status=failed] { color: var(--ui-red); }
.cs-share-checks [data-status=warning] { color: var(--ui-yellow); }
.cs-share-checks [data-status=passed] { color: var(--ui-green); }
.cs-share-status [role=status] { color: var(--ui-accent); }
.cs-share-feedback { white-space: pre-wrap; line-height: 1.5; overflow-wrap: anywhere; }
.cs-share-preview .cs-share-bar > img { width: 58px; margin: 0; image-rendering: pixelated; }
.cs-share-preview .cs-share-bar > div { flex: 1; min-width: 0; }
@media (max-width: 480px) {
  .cs-share-fields { grid-template-columns: minmax(0, 1fr); }
  .cs-share-form, .cs-share-preview, .cs-share-status { padding: 10px; gap: 9px; }
  .cs-share-shots { gap: 5px; }
  .cs-share-checks > :first-child { min-width: 112px; }
  .cs-share-bar button { min-height: 36px; }
}
`
