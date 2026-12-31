import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const SHARE_FLOW_CSS = `
.cs-share .cs-share-header { padding-bottom: 0; }
.cs-share .cs-share-header .cs-share-options button { padding-bottom: 10px; }
.cs-share .cs-share-section { margin: 18px 0; }
.cs-share .cs-share-body > .cs-share-actions { position: sticky; bottom: 0; margin: 0 calc(-1 * var(--share-pad)); background: var(--ui-bg-editor); z-index: 2; }
.cs-share .cs-share-actions > :first-child { margin-right: auto; }
.cs-share .cs-share-actions .cs-share-fix { color: var(--ui-accent); border-color: var(--ui-accent); }
.cs-share .cs-share-actions .cs-share-primary { min-width: 132px; }
.cs-share .cs-share-hero {
  display: flex; justify-content: center; align-items: center; gap: 14px; margin: 0 calc(-1 * var(--share-pad));
  padding: 22px var(--share-pad); border-bottom: 1px solid var(--ui-stroke-secondary);
  background: radial-gradient(color-mix(in srgb, var(--ui-accent) 25%, transparent) 1px, transparent 1px) center/14px 14px,
    color-mix(in srgb, var(--ui-accent) 8%, var(--ui-bg-editor));
}
.cs-share .cs-share-hero h3 { font-size: 25px; margin: 0; }
.cs-share .cs-share-hero .cs-cart { width: 76px; transform: rotate(-5deg); }
.cs-share-intro { display: flex; align-items: flex-start; gap: 16px; font-size: 14px; padding: 14px 0; color: var(--ui-text-secondary); line-height: 1.55; border-bottom: 1px solid var(--ui-stroke-secondary); }
.cs-share-intro > :first-child { color: var(--ui-accent); margin-top: 2px; }
.cs-share-intro h3, .cs-share-note h3 { font-size: 19px; }
.cs-share-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 14px 18px; margin: 14px 0; }
.cs-share-grid.cs-share-export { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); }
.cs-share-grid.cs-share-export .cs-share-options button { flex: auto; }
.cs-share-grid.single { grid-template-columns: minmax(0,1fr); }
.cs-share-grid .cs-share-row { display: grid; grid-template-columns: minmax(0,1fr); border: 0; gap: 6px; padding: 0; align-content: start; }
.cs-share-grid .cs-share-row > span { font: 700 16px/1.15 ${DISPLAY}; text-transform: uppercase; }
.cs-share-grid .cs-share-row :is(input,select,.cs-share-path) { box-sizing: border-box; width: 100%; height: 34px; }
.cs-share-grid .cs-share-row > code { min-height: 32px; display: flex; align-items: center; }
.cs-share-grid .cs-share-path button { height: 34px; }
.cs-share-grid .cs-share-options button { flex: 1; padding: 8px 3px; }
.cs-share .cs-share-menu { display: flex; align-items: center; width: 100%; padding: 17px 0; text-align: left; color: var(--ui-accent); border: none; background: transparent; cursor: pointer; gap: 13px; }
.cs-share .cs-share-menu + .cs-share-menu { border-top: 1px solid var(--ui-stroke-secondary); }
.cs-share-menu b { font: 700 17px/1.15 ${DISPLAY}; color: var(--ui-text-primary); margin-right: auto; text-transform: uppercase; }
.cs-share-menu:hover b { color: var(--ui-accent); }
.cs-share-note { display: flex; align-items: center; gap: 13px; margin: 16px 0 6px; background: var(--ui-bg-secondary); border-left: 3px solid currentColor; padding: 15px; color: var(--ui-accent); }
.cs-share-note > div { flex: 1; min-width: 0; color: var(--ui-text-secondary); line-height: 1.5; }
.cs-share-note p { margin-bottom: 0; }
.cs-share-note button, .cs-share-report .cs-share-bar button { cursor: pointer; color: var(--ui-accent); background: transparent; border: none; padding: 0; min-height: 0; font: 700 11px/1.5 ${MONO}; text-transform: uppercase; letter-spacing: .08em; }
.cs-share-note button { float: right; }
.cs-share [data-tone=error] { color: var(--ui-red); }
.cs-share [data-tone=warning] { color: var(--ui-yellow); }
.cs-share [data-tone=pass] { color: var(--ui-green); }
.cs-share-report > .cs-share-bar { margin-top: 15px; }
.cs-share-report .cs-share-note h3 { color: inherit; }
.cs-share-report .cs-share-note > div { color: inherit; }
.cs-share-report summary { color: inherit; font: 700 17px/1.1 ${DISPLAY}; text-transform: uppercase; }
.cs-share-report summary small { float: right; color: var(--ui-text-secondary); font: 11px/1.5 ${MONO}; text-transform: none; }
.cs-share-finding, .cs-share-passed { display: flex; gap: 10px; padding: 6px 0 12px 20px; align-items: baseline; }
.cs-share-passed { padding-block: 5px; color: var(--ui-text-secondary); }
.cs-share-passed > :first-child { color: var(--ui-green); }
.cs-share-finding > div { flex: 1; min-width: 0; color: var(--ui-text-secondary); line-height: 1.55; }
.cs-share-finding b { font-size: 14px; color: var(--ui-text-primary); }
.cs-share-finding code { font-size: 11px; }
.cs-share-finding + .cs-share-finding, .cs-share-report details + details { border-top: 1px solid var(--ui-stroke-secondary); }
.cs-share .cs-share-more {
  display: block; margin: 6px 0; min-height: 32px; padding: 6px 10px; cursor: pointer;
  background: transparent; color: var(--ui-accent); border: 1px solid var(--ui-stroke-secondary);
  font: 700 11px/1.3 ${MONO}; text-transform: uppercase; letter-spacing: .06em;
}
.cs-share [tabindex="-1"]:focus-visible, .cs-share :is(button,summary):focus-visible {
  outline: 2px solid var(--ui-accent); outline-offset: -2px; scroll-margin-block: 52px;
}
.cs-share .cs-share-review button { max-width: 100%; white-space: normal; overflow-wrap: anywhere; }
.cs-share .cs-share-path input { min-width: 0; }
@media (max-width: 550px) {
  .cs-share .cs-share-header .cs-share-options { gap: 14px; }
  .cs-share .cs-share-header .cs-share-options button { font-size: 14px; gap: 4px; }
  .cs-share-grid, .cs-share-grid.cs-share-export { grid-template-columns: minmax(0,1fr); }
  .cs-share .cs-share-actions { gap: 6px; flex-wrap: wrap; }
  .cs-share .cs-share-options button { min-width: 0; white-space: normal; overflow-wrap: anywhere; }
  .cs-share .cs-share-header .cs-share-options { flex-wrap: wrap; justify-content: center; }
  .cs-share .cs-share-actions button { font-size: 10px; }
  .cs-share .cs-share-actions .cs-share-primary { min-width: 0; font-size: 14px; }
  .cs-share .cs-share-actions button .codicon { display: none; }
  .cs-share-finding { padding-left: 0; }
  .cs-share .cs-share-hero h3 { font-size: 20px; }
}
`
