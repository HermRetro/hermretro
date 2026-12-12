import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const CONTRIBUTIONS_CSS = `
.cs-pr { color: var(--ui-text-primary); font-size: 13px; overflow-wrap: anywhere; }
.cs-pr.cs-b-her { max-width: 650px; align-items: flex-start; }
.cs-pr.cs-b-her:not(:empty) { margin: 16px 0; }
.cs-pr.cs-share-body { padding-block: 18px; }
.cs-pr-card { box-sizing: border-box; width: 100%; padding: 16px; border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; background: color-mix(in srgb, var(--ui-text-primary) 4%, var(--ui-bg-editor)); }
.cs-pr-card + .cs-pr-card, .cs-pr > details, .cs-pr h3 { margin-top: 12px; }
.cs-pr h3 { font: 700 23px/1.15 ${DISPLAY}; text-transform: uppercase; margin-bottom: 8px; }
.cs-pr-card h3 { margin-top: 0; }
.cs-pr-row, .cs-pr-line, .cs-pr-foot { display: flex; align-items: center; gap: 10px; }
.cs-pr-row { gap: 15px; }
.cs-pr-row img { width: min(22%,92px); aspect-ratio: 10/9; image-rendering: pixelated; border: 1px solid var(--ui-stroke-secondary); border-radius: 5px; }
.cs-pr-info { min-width: 0; }
.cs-pr-info button { white-space: normal; text-align: left; height: auto; font-size: 17px; font-weight: 600; color: var(--ui-text-primary); margin: 6px 0; justify-content: start; }
.cs-pr-line, .cs-pr code, .cs-pr time, .cs-pr-files { font: 12px/1.6 ${MONO}; color: var(--ui-text-secondary); }
.cs-pr-line, .cs-pr-foot { flex-wrap: wrap; }
.cs-pr code { display: block; }
.cs-pr-chip { font-size: 11px; color: var(--ui-green); border: 1px solid color-mix(in srgb,currentColor 28%,transparent); background: color-mix(in srgb,currentColor 9%,transparent); padding: 1px 9px; border-radius: 12px; }
.cs-pr [data-state=merged] .cs-pr-chip { color: var(--ui-accent); }
.cs-pr [data-state=closed] .cs-pr-chip, .cs-pr i { color: var(--ui-red); }
.cs-pr [data-state=merged] .cs-pr-info button { font: 700 23px/1 ${DISPLAY}; text-transform: uppercase; }
.cs-pr-foot { border-top: 1px solid var(--ui-stroke-secondary); margin-top: 14px; padding-top: 10px; font-size: 12px; color: var(--ui-text-secondary); }
.cs-pr-foot > :first-child { margin-right: auto; }
.cs-pr-files[open] { width: 100%; }
.cs-pr b { color: var(--ui-green); }
.cs-pr strong { display: block; color: var(--ui-yellow); }
.cs-pr summary { cursor: pointer; padding: 4px 0; }
.cs-pr > details > summary { font: 700 21px/1.35 ${DISPLAY}; text-transform: uppercase; }
.cs-pr-text h4 { margin: 9px 0 3px; font-weight: 600; }
.cs-pr-text { margin: 10px 0; white-space: pre-wrap; max-height: 210px; overflow: auto; }
.cs-pr-news { border-left: 2px solid var(--ui-accent); padding-left: 12px; line-height: 1.6; }
.cs-pr-dot { background: var(--ui-yellow); width: 7px; height: 7px; border-radius: 50%; }
`
