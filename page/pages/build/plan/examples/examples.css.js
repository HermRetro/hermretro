export const EXAMPLE_CSS = `
.cs-gd-picks { overflow: hidden; flex: 1; text-overflow: ellipsis; white-space: nowrap; }
.cs-gd-review.cs-gd-questions { padding-top: 0; gap: 17px; --gap: clamp(14px, 3cqi, 24px); background: color-mix(in srgb,var(--fg) 4%,var(--bg)); }
.cs-gd-questions header {
  position: sticky; top: 0; z-index: 1; background: inherit;
  margin: 0 calc(-1 * var(--gap)) -6px; padding: 14px var(--gap) 6px;
}
.cs-gd-questions header:only-child { padding-bottom: 14px; }
.cs-gd-prompt { display: flex; justify-content: space-between; align-items: center; gap: 6px 16px; flex-wrap: wrap; }
.cs-gd-questions .cs-gd-prompt button {
  color: var(--p); gap: 6px; border: 1px solid var(--p); padding: 7px 11px;
  font: 400 17px/1 var(--px); text-transform: uppercase; letter-spacing: .02em;
}
.cs-gd-questions .cs-gd-prompt button:hover { background: var(--tint); }
.cs-gd-questions h2 { text-wrap: balance; flex: 1 1 230px; margin-top: 5px; font-size: clamp(21px, 4cqi, 28px); }
.cs-gd-position, .cs-gd-steps { display: flex; align-items: center; gap: 9px; }
.cs-gd-position { letter-spacing: .08em; }
.cs-gd-position > svg { flex-shrink: 0; }
.cs-gd-position > span:first-of-type { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cs-gd-position > span.cs-gd-subject:first-of-type { white-space: normal; min-width: 0; }
.cs-gd-position > span:nth-of-type(3) { color: var(--sub); flex: none; }
.cs-gd-position .cs-gd-steps { gap: 3px; }
.cs-gd-steps i { height: 3px; width: 17px; background: var(--line); }
.cs-gd-steps i.on { background: var(--p); }
.cs-gd-questions .cs-gd-position button { padding: 6px; margin-right: -6px; }
.cs-gd-questions .cs-gd-position button:hover { background: var(--line); }
.cs-gd-options { display: grid; grid-auto-columns: minmax(0,1fr); grid-auto-flow: column; gap: 12px; }
.cs-gd-questions button.cs-gd-option {
  display: flex; position: relative; flex-direction: column; align-items: stretch; gap: 0;
  text-align: left; border: 1px solid var(--line); border-radius: 4px; overflow: hidden;
  background: color-mix(in srgb,var(--fg) 4%,transparent); min-width: 0;
}
.cs-gd-questions button.cs-gd-option:hover { border-color: color-mix(in srgb,var(--p) 70%,var(--line)); }
.cs-gd-questions button.cs-gd-option[aria-pressed=true] { border-color: var(--p); box-shadow: 0 0 0 1px var(--p); background: var(--tint); }
.cs-gd-questions button:focus-visible { outline: 2px solid var(--p); outline-offset: 3px; }
.cs-gd-art { display: grid; place-items: center; overflow: hidden; background: var(--bg); }
.cs-gd-art.sprite {
  padding: 15px;
  background: radial-gradient(circle at center, var(--tint), transparent 85%), var(--bg);
}
.cs-gd-art :is(canvas,img) { display: block; width: 100%; height: auto; max-height: 224px; object-fit: contain; image-rendering: pixelated; }
.cs-gd-art.sprite :is(canvas,img) { max-height: 144px; }
.cs-gd-quote {
  display: block; margin: 12px 12px 0; padding: 13px 14px;
  color: var(--fg); background: var(--bg); box-shadow: inset 0 0 0 1px var(--line);
  font: 400 21px/1.13 var(--px); white-space: pre-wrap; overflow-wrap: anywhere;
  text-transform: none; letter-spacing: .01em; text-wrap: pretty;
}
.cs-gd-questions button.cs-gd-refresh { align-self: start; color: var(--p); padding: 8px 0; }
.cs-gd-copy { padding: 14px; display: flex; flex: 1; flex-direction: column; gap: 8px; min-width: 0; }
.cs-gd-copy > span:first-child { display: flex; align-items: center; gap: 8px; color: var(--fg); }
.cs-gd-copy kbd { flex-shrink: 0; }
.cs-gd-option[aria-pressed=true] kbd { background: var(--p); color: var(--bg); }
.cs-gd-copy > span:first-child > .codicon { margin-left: auto; color: var(--p); }
.cs-gd-copy strong { font-size: 15px; line-height: 1.25; font-weight: 650; letter-spacing: -.015em; }
.cs-gd-copy > span:nth-child(2) { font-size: 13px; line-height: 1.48; color: var(--sub); text-wrap: pretty; }
.cs-gd-copy b {
  margin-top: auto; display: flex; align-items: center; gap: 5px;
  font: 600 10px/1.2 var(--mono); text-transform: uppercase; color: var(--p); letter-spacing: .045em;
}
.cs-gd-questions footer { gap: 18px; }
.cs-gd-questions footer button { min-height: 34px; }
.cs-gd-questions footer button[aria-pressed=true] { background: transparent; color: var(--p); box-shadow: none; }
.cs-gd-questions textarea { min-height: 64px; }
@container guided (max-width: 565px) {
  .cs-gd-position { font-size: 10px; gap: 7px; }
  .cs-gd-steps i { width: 11px; }
  .cs-gd-options { grid-auto-flow: row; gap: 8px; }
  .cs-gd-options.illustrated button.cs-gd-option { display: grid; grid-template-columns: min(34%,142px) 1fr; }
  .cs-gd-art.sprite { padding: 10px; }
  .cs-gd-quote { font-size: 18px; margin: 10px 10px 0; padding: 9px 11px; }
  .cs-gd-copy { padding: 10px 12px; gap: 5px; justify-content: center; }
  .cs-gd-copy strong { font-size: 14px; }
  .cs-gd-copy > span:nth-child(2) { font-size: 12px; line-height: 1.35; }
  .cs-gd-copy b { margin-top: 0; }
  .cs-gd-questions footer { gap: 9px; }
  .cs-gd-questions footer button { font-size: 15px; }
}
@container guided (max-width: 430px) {
  .cs-gd-steps, .cs-gd-questions footer button[aria-label=Back] span:not(.codicon), .cs-gd-questions footer button[aria-pressed] .codicon { display: none; }
  .cs-gd-questions footer button.go { padding: 9px 10px; gap: 6px; }
  .cs-gd-questions footer .cs-grow { display: none; }
  .cs-gd-questions footer button { font-size: 14px; }
  .cs-gd-questions footer { gap: 8px; }
}
@container guided (max-width: 350px) {
  .cs-gd-position > span:first-of-type:not(.cs-gd-subject) { max-width: 30%; }
  .cs-gd-copy { padding: 9px; }
  .cs-gd-questions footer button { font-size: 13px; }
  .cs-gd-questions footer .go .codicon, .cs-gd-copy kbd { display: none; }
  .cs-gd-copy b { font-size: 9px; }
}
/* Fit the question, examples and actions together on a short Desktop panel. */
@container (max-height: 735px) {
  .cs-gd-review.cs-gd-questions { gap: 12px; }
  .cs-gd-questions header { padding-top: 9px; }
  .cs-gd-questions h2 { font-size: 23px; margin-top: 2px; }
  .cs-gd-questions .cs-gd-copy { padding: 10px 12px; gap: 5px; }
  .cs-gd-questions .cs-gd-options .cs-gd-art :is(canvas,img) { max-height: clamp(84px, calc(100cqh - 485px), 170px); }
  .cs-gd-art.sprite { padding: 9px; }
  .cs-gd-questions footer { padding-block: 9px; }
}
@container (max-height: 620px) {
  .cs-b-col:has(> .cs-b-pm-tail .cs-gd-questions) { padding-bottom: 8px; }
  .cs-gd-review.cs-gd-questions { gap: 7px; }
  .cs-gd-questions header { padding-top: 7px; }
  .cs-gd-questions .cs-gd-copy { padding: 7px 10px; }
  .cs-gd-questions .cs-gd-copy > span:nth-child(2) { font-size: 12px; line-height: 1.35; }
  .cs-gd-questions h2 { font-size: 21px; }
  .cs-gd-questions footer { padding-block: 6px; }
  .cs-gd-questions footer .go { padding-block: 7px; }
}
`
