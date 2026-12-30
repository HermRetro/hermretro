import { MONO } from '#shared/styles/tokens.js'

// The chat's header and the helper panel's are this tall, so the lines under them meet.
const HEAD_HEIGHT = 50

export const TRANSCRIPT_CSS = `
.cs-b-chat { display: flex; flex-direction: column; min-height: 0; min-width: 0; position: relative; }
.cs-b-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; gap: 10px; height: ${HEAD_HEIGHT}px; padding: 8px clamp(14px, 3cqi, 28px); width: 100%; }
.cs-b-head .cs-word { font-size: 22px; }
.cs-top-profile { align-items: center; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-tertiary); cursor: default; display: inline-flex; font-size: 11px; gap: 5px; margin-left: 10px; min-width: 0; overflow: hidden; padding: 1px 9px 1px 7px; white-space: nowrap; }
.cs-top-profile > .codicon { flex: none; }
.cs-b-body { display: flex; flex: 1; flex-direction: column; min-height: 0; position: relative; }
.cs-b-txwrap { display: flex; flex: 1; flex-direction: column; min-height: 0; position: relative; }
.cs-b-tx { flex: 1; -webkit-mask-image: linear-gradient(transparent, black 18px); mask-image: linear-gradient(transparent, black 18px); min-height: 0; overflow-anchor: none; overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; }
.cs-b-chat { --cs-b-width: 56rem; }
.cs-b-chat:not(.cs-b-attract) { --cs-b-width: 75rem; }
.cs-b-col { box-sizing: border-box; display: flex; flex-direction: column; margin: 0 auto; max-width: calc(var(--cs-b-width) + 2 * clamp(14px, 3cqi, 28px)); padding: 22px clamp(14px, 3cqi, 28px) 18px; width: 100%; }
.cs-b-earlier { display: flex; justify-content: center; }
.cs-b-turn { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.cs-b-turn + .cs-b-turn, .cs-b-turn + .cs-b-user, .cs-b-earlier { margin-block-start: 18px; }
.cs-b-turn:not([data-live]) { contain: layout style; }
.cs-b-user { align-self: flex-end; animation: cs-b-in .18s ease-out; background: var(--ui-bg-quaternary); border-radius: 16px 16px 4px 16px; display: flex; flex-direction: column; gap: 6px; line-height: 1.55; max-width: min(78%, 640px); overflow-wrap: anywhere; padding: 9px 14px; white-space: pre-wrap; }
.cs-b-user.queued { box-sizing: border-box; min-width: min(78%, 276px); background: transparent; border: 1px dashed var(--ui-stroke-secondary); color: var(--ui-text-secondary); }
.cs-b-user.queued + .cs-b-user.queued { margin-top: 8px; }
.cs-b-qlabel { align-items: center; color: var(--ui-text-quaternary); display: flex; flex-wrap: wrap; font-size: 11px; gap: 4px 8px; }
.cs-b-qlabel button { background: var(--ui-bg-quaternary); border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; flex: none; font: inherit; font-weight: 600; margin-left: auto; padding: 3px 8px; }
.cs-b-qlabel button:hover:not(:disabled) { color: var(--ui-text-primary); background: var(--ui-stroke-secondary); }
.cs-b-qlabel button:disabled { cursor: default; opacity: .6; }
.cs-b-qlabel button + button { margin-left: 0; }
.cs-b-qactions { display: inline-flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 4px; margin-inline-start: auto; }
.cs-b-qactions:empty { display: none; }
.cs-b-qlabel button[aria-label] { display: inline-flex; align-items: center; padding: 6px; }
.cs-b-qlabel button:focus-visible, .cs-b-user.queued textarea:focus-visible { outline: 2px solid var(--ui-text-primary); outline-offset: 2px; }
.cs-b-resume { align-self: flex-end; margin-top: 10px; }
.cs-b-resume button, .cs-b-user.queued form button { min-height: 28px; padding-inline: 12px; }
.cs-b-user.queued:has(form) { width: min(78%, 460px); }
.cs-b-user.queued form textarea { box-sizing: border-box; display: block; margin-bottom: 10px; min-width: 0; width: 100%; resize: vertical; field-sizing: content; min-height: 4.5em; max-height: 12em; font: inherit; color: inherit; background: var(--ui-bg-editor); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; padding: 8px; }
.cs-b-her { animation: cs-b-in .2s ease-out; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.cs-b-who { color: var(--ui-text-quaternary); font-size: 11.5px; }
.cs-b-agent { max-width: 65rem; color: var(--ui-text-primary); line-height: 1.65; min-width: 0; overflow-wrap: anywhere; }
/* Hermes Desktop turns selection off for its whole window and back on only in its own chat: the words here are the
   user's to copy too. Buttons inside stay unselectable (Desktop's own rule on them). */
.cs-b-user, .cs-b-agent, .cs-b-card p, .cs-b-qt { -webkit-user-select: text; user-select: text; }
/* The app un-does Typography's margins only inside its own chat.
   Here its \`.prose :where(img) { margin: 2em 0 }\` would slide a MEDIA: image down out of its reserved frame,
   over the next paragraph, and \`.prose :where(p)\` would space paragraphs looser than the chat. */
.cs-b-agent .aui-md :where(p, [data-tool-media-paragraph]) { margin-block: var(--paragraph-gap, 0.7rem) 0; }
.cs-b-agent .aui-md > :first-child { margin-top: 0; }
.cs-b-agent .aui-md img { margin: 0; }
@keyframes cs-b-in { from { opacity: 0; transform: translateY(4px); } }

.cs-b-wk { container-type: inline-size; display: flex; flex-direction: column; }
.cs-b-wk-row { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; }
.cs-b-wk-head { align-items: center; align-self: flex-start; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; flex-wrap: wrap; font: inherit; font-size: 12px; gap: 7px; margin-left: -6px; max-width: 100%; padding: 4px 8px 4px 6px; transition: background .12s ease, color .12s ease; }
.cs-b-wk-head:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-secondary); }
.cs-b-wk-head b { color: var(--ui-text-secondary); font-weight: 600; }
.cs-b-ico { align-items: center; color: var(--ui-green); display: inline-flex; flex: none; height: 14px; justify-content: center; width: 14px; }
.cs-b-ico.interrupted { color: var(--ui-text-tertiary); } .cs-b-ico.error { color: var(--ui-red); }
.cs-b-wk-body { border-left: 2px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 3px; margin: 6px 0 2px 6px; padding-left: 10px; }
/* the fold: a trace that opens or closes in view moves; one that is there when its turn is drawn does not */
.cs-b-wk-fold { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .18s ease; }
.cs-b-wk-fold[data-open='false'] { grid-template-rows: 0fr; }
.cs-b-wk-fold > div { min-height: 0; overflow: hidden; }
@starting-style { .cs-b-wk-fold.moved { grid-template-rows: 0fr; } }
.cs-b-wk.live .cs-b-wk-body { border-left-color: color-mix(in srgb, var(--ui-accent) 55%, transparent); }
.cs-b-tr { align-items: start; display: grid; gap: 0 10px; grid-template-columns: 5ch minmax(0, 1fr); }
@container (max-width: 520px) {
  .cs-b-tr .cs-b-tool-line:not(.cs-b-said) { flex-wrap: wrap; row-gap: 0; }
  .cs-b-tr .cs-b-tool-detail { flex-basis: 100%; order: 1; padding-left: 22px; }
}
.cs-b-tr-at { color: var(--ui-text-quaternary); font: 10.5px/20px ${MONO}; font-variant-numeric: tabular-nums; padding-top: 3px; text-align: right; white-space: nowrap; }
.cs-b-tool { animation: cs-b-in .16s ease-out; color: var(--ui-text-tertiary); display: flex; flex-direction: column; font-size: 12.5px; gap: 5px; padding: 3px 0; }
/* a note was the reply's own words until a step followed them: it is already there */
.cs-b-note { animation: none; }
.cs-b-tool-line { align-items: center; display: flex; gap: 8px; min-height: 20px; min-width: 0; }
.cs-b-tool[data-state='running'] { color: var(--ui-text-primary); }
.cs-b-tool[data-state='running'] .cs-b-ico { color: var(--ui-accent); }
.cs-b-tool[data-state='failed'] .cs-b-ico { color: var(--ui-red); }
.cs-b-tool[data-state='stopped'] .cs-b-ico { color: var(--ui-text-quaternary); }
.cs-b-tool-name { flex: none; }
.cs-b-tr .cs-b-tool-name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-tool-id { color: var(--ui-text-quaternary); flex: none; font: 11px ${MONO}; }
.cs-b-said { align-items: flex-start; }
.cs-b-said .cs-b-ico { color: var(--ui-text-quaternary); height: 20px; }
.cs-b-said-text { line-height: 20px; min-width: 0; overflow-wrap: anywhere; -webkit-user-select: text; user-select: text; white-space: pre-wrap; }
.cs-b-said-text[data-open='false'] { -webkit-box-orient: vertical; display: -webkit-box; -webkit-line-clamp: 2; overflow: hidden; }
.cs-b-said-text[role='button'] { border-radius: 4px; cursor: pointer; }
.cs-b-said-text[role='button']:hover { color: var(--ui-text-secondary); }
.cs-b-said-text[role='button']:focus-visible { outline: 1px solid var(--ui-accent); outline-offset: 2px; }
/* a note is a reply at the trace's size: the host's Markdown reads its size and leading from these two */
.cs-b-note .cs-b-agent { --conversation-text-font-size: 12.5px; --dt-line-height: 20px; flex: 1; }
.cs-b-note .aui-md { color: var(--ui-text-secondary); }
.cs-b-note .aui-md > * > :first-child { margin-top: 0; }
.cs-b-tool-detail { color: var(--ui-text-quaternary); flex: 0 1 auto; font-size: 11.5px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-tr .cs-b-tool-detail { font: 11px ${MONO}; }
.cs-b-tool[data-state='failed'] .cs-b-tool-detail { color: var(--ui-red); font-family: inherit; white-space: normal; }
.cs-b-dur { color: var(--ui-text-quaternary); flex: none; font: 600 10.5px ${MONO}; font-variant-numeric: tabular-nums; }
.cs-b-bar { background: var(--ui-bg-quaternary); border-radius: 2px; height: 3px; margin-left: 22px; max-width: 220px; overflow: hidden; }
.cs-b-bar i { background: var(--ui-accent); display: block; height: 100%; transition: width .3s ease; }
.cs-b-shimmer { animation: cs-b-sheen 2.2s linear infinite; background: linear-gradient(90deg, var(--ui-text-secondary) 0%, var(--ui-text-primary) 40%, var(--ui-text-secondary) 60%) 0 0 / 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; }
@keyframes cs-b-sheen { to { background-position: -200% 0; } }
.cs-b-wk-assets { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-accent); cursor: pointer; display: inline-flex; font: inherit; font-size: 12px; gap: 7px; padding: 3px 7px 3px 4px; transition: background .12s ease; }
.cs-b-wk-assets:hover { background: var(--ui-bg-quaternary); }
.cs-b-stack { align-items: center; display: inline-flex; }
.cs-b-stack-i { background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-secondary) 0 50%) 0 0 / 6px 6px; border-radius: 4px; box-shadow: 0 0 0 1.5px var(--ui-bg-editor); display: inline-flex; height: 20px; overflow: hidden; width: 20px; }
.cs-b-stack-i + .cs-b-stack-i { margin-left: -6px; }
.cs-b-stack-i img { height: 100%; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-b-rimgs { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 4px; }
.cs-b-rchip { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: inherit; cursor: zoom-in; display: inline-flex; font: inherit; gap: 9px; max-width: 280px; min-width: 0; padding: 5px 12px 5px 5px; text-align: left; transition: box-shadow .15s ease; }
.cs-b-rchip:hover { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-rchip .cs-col { gap: 0; line-height: 1.35; min-width: 0; }
.cs-b-rchip b { font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-rchip .cs-col > span { color: var(--ui-text-tertiary); font-size: 11px; }
.cs-b-rchip.loading { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); height: 50px; width: 180px; }
.cs-b-rchip .cs-b-th { pointer-events: none; }
.cs-b-turn[data-flash] .cs-b-her { animation: cs-b-flash 1.6s ease-out; border-radius: 10px; }
@keyframes cs-b-flash { 0%, 40% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--ui-accent) 16%, transparent); background: color-mix(in srgb, var(--ui-accent) 6%, transparent); } }

.cs-b-strip { align-items: center; display: inline-flex; flex-wrap: wrap; gap: 6px; }
.cs-b-more { color: var(--ui-text-quaternary); font-size: 11px; }
.cs-b-th { align-items: center; appearance: none; background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px; border: 0; border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); cursor: zoom-in; display: inline-flex; flex: none; height: 40px; justify-content: center; overflow: hidden; padding: 0; transition: box-shadow .15s ease, transform .15s ease; width: 40px; }
.cs-b-th:hover { box-shadow: inset 0 0 0 1px var(--ui-accent); transform: translateY(-1px); }
.cs-b-th img { height: 100%; image-rendering: pixelated; object-fit: contain; width: 100%; }
.cs-b-spr { display: block; height: 100%; image-rendering: pixelated; max-height: 100%; max-width: 100%; object-fit: contain; width: 100%; }
.cs-b-th.xs { border-radius: 4px; height: 20px; width: 20px; }
.cs-b-th.lg { border-radius: 8px; height: 84px; width: 112px; }
.cs-b-th.screen { aspect-ratio: 160 / 144; border-radius: 4px; height: auto; width: 100%; }
.cs-b-th.fresh { animation: cs-b-pop .35s ease-out; box-shadow: inset 0 0 0 1px var(--ui-accent), 0 0 0 3px color-mix(in srgb, var(--ui-accent) 22%, transparent); }
.cs-b-th.loading { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); cursor: default; }
@keyframes cs-b-pop { from { opacity: 0; transform: scale(.85); } }
@keyframes cs-b-skel { 50% { opacity: .45; } }
`

export const CARDS_CSS = `
.cs-b-card { animation: cs-b-in .2s ease-out; border-radius: 12px; display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; }
.cs-b-comp .cs-b-card.ask, .cs-b-comp .cs-b-card.warn { animation: none; gap: 8px; padding: 2px 0; }
.cs-b-comp .cs-b-card > .cs-row:first-child { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-comp .cs-b-card > .cs-row:first-child b { font-weight: 500; }
.cs-b-card.warn > .cs-row:first-child > .codicon { color: var(--ui-yellow); }
.cs-b-card.bad, .cs-b-tx .cs-b-card.warn { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); border-radius: 0; gap: 6px; padding: 2px 0 2px 12px; }
.cs-b-tx .cs-b-card.warn { border-left-color: color-mix(in srgb, var(--ui-yellow) 70%, transparent); }
.cs-b-card.bad > .cs-row > .codicon { color: var(--ui-red); }
.cs-b-card p { margin: 0; }
.cs-b-qs { display: flex; flex-direction: column; gap: 14px; }
.cs-b-q { display: flex; flex-direction: column; gap: 7px; }
.cs-b-qt { font-weight: 600; margin: 0; }
.cs-b-choices { display: flex; flex-direction: column; gap: 2px; }
.cs-b-choice { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 8px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; gap: 10px; padding: 6px 8px; text-align: left; transition: background .12s ease, color .12s ease; }
.cs-b-choice:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice kbd { border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 3px; color: var(--ui-text-tertiary); font: 600 10px ${MONO}; padding: 0 4px; }
.cs-b-choice[aria-pressed='true'] { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-b-choice[aria-pressed='true'] kbd { border-color: var(--ui-text-secondary); color: var(--ui-text-primary); }
.cs-b-sugg { color: var(--ui-text-quaternary); flex: none; font-size: 11.5px; }
.cs-b-own { background: transparent; border: 0; color: var(--ui-text-primary); font: inherit; outline: none; padding: 6px 8px 2px 36px; }
.cs-b-own::placeholder { color: var(--ui-text-quaternary); }
.cs-b-own:focus-visible { border-radius: 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-b-cmd { background: var(--ui-bg-quaternary); border-radius: 6px; font: 11px/1.5 ${MONO}; margin: 0; overflow: auto; padding: 8px 10px; white-space: pre-wrap; }
.cs-b-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.cs-b-chip { align-items: center; background: var(--ui-bg-secondary); border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); display: inline-flex; font-size: 11.5px; gap: 5px; max-width: 100%; overflow: hidden; padding: 2px 9px; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-chip.pic { padding-left: 3px; }
.cs-b-chip.pic img { border-radius: 4px; display: block; flex: none; height: 20px; image-rendering: pixelated; object-fit: contain; width: 20px; }
.cs-b-tool .cs-b-chips { padding-left: 22px; }
.cs-b-stopped { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 10px; }

.cs-b-empty { align-content: center; display: grid; flex: 1; gap: 12px; justify-items: start; padding: 24px; }
.cs-b-hello { padding: 30px 0 4px; }
.cs-b-skel { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
.cs-b-skel i { animation: cs-b-skel 1.2s ease-in-out infinite; background: var(--ui-bg-quaternary); border-radius: 8px; display: block; height: 14px; }
.cs-b-skel i:nth-child(1) { align-self: flex-end; height: 34px; width: 46%; } .cs-b-skel i:nth-child(2) { width: 82%; } .cs-b-skel i:nth-child(3) { width: 64%; }
.cs-b-jump { align-items: center; appearance: none; background: var(--ui-bg-secondary); border: 0; border-radius: 999px; bottom: 12px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary), 0 6px 18px color-mix(in srgb, black 30%, transparent); color: var(--ui-text-primary); cursor: pointer; display: inline-flex; font: inherit; font-size: 12px; gap: 6px; left: 50%; padding: 5px 12px; position: absolute; transform: translateX(-50%); }
`

export const BUILD_CARD_CSS = `
.cs-b-bc { align-items: center; animation: cs-b-in .2s ease-out; display: flex; flex-wrap: wrap; gap: 14px 18px; min-width: 0; }
.cs-b-bc.bad { border-left: 2px solid color-mix(in srgb, var(--ui-red) 70%, transparent); padding-left: 12px; }
.cs-b-bc-info { align-items: center; display: flex; flex: 1 1 auto; flex-wrap: wrap; gap: 8px; min-width: 0; }
.cs-b-bc-title { color: var(--ui-text-primary); font-size: 14.5px; font-weight: 600; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
.cs-b-bc.bad .cs-b-bc-title { color: var(--ui-red); }
.cs-b-bc-meta { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font-size: 12px; gap: 4px 10px; }
.cs-b-bn { border-radius: 5px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); flex: none; font: 700 10.5px/1 ${MONO}; padding: 4px 6px; }
.cs-b-bn.old { color: var(--ui-text-tertiary); }
.cs-b-bn.bad { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-red) 55%, transparent); color: var(--ui-red); }
.cs-b-bc-unfinished { border-radius: 5px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 45%, transparent); color: var(--ui-yellow); flex: none; font-size: 11px; font-weight: 600; padding: 2px 6px; }
.cs-b-bc-unfinished-why .cs-eyebrow { color: var(--ui-yellow); }
.cs-b-bc-note { color: var(--ui-text-secondary); font-size: 12.5px; line-height: 1.45; margin: 0; }
.cs-b-bc .cs-b-cmd { align-self: stretch; }
.cs-b-bc-counts, .cs-b-bc-lines { color: var(--ui-text-tertiary); display: grid; gap: 6px 20px; list-style: none; margin: 0; padding: 0; }
.cs-b-bc-counts { display: flex; flex-wrap: wrap; font-size: 13px; }
.cs-b-bc-counts li, .cs-b-bc-lines li { align-items: flex-start; display: flex; gap: 8px; min-width: 0; }
.cs-b-bc-counts b { color: var(--ui-text-primary); font-weight: 600; margin-right: -3px; }
.cs-b-bc-lines { color: var(--ui-text-secondary); grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr)); line-height: 20px; margin-top: 6px; }
.cs-b-bc-lines.one { grid-template-columns: 1fr; }
.cs-b-bc-ico { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; flex: none; height: 20px; justify-content: center; width: 14px; }
.cs-b-bc-ico.ok { color: var(--ui-green); } .cs-b-bc-ico.bad { color: var(--ui-red); } .cs-b-bc-ico.warn { color: var(--ui-yellow); }
.cs-b-bc .cs-b-bc-more { color: var(--ui-text-secondary); align-items: center; display: inline-flex; font-size: 13px; gap: 3px; }
.cs-b-bc-details { align-self: stretch; border-left: 2px solid var(--ui-stroke-tertiary); display: grid; flex: 1 1 100%; font-size: 12.5px; gap: 14px 20px; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); margin-left: 2px; padding: 2px 0 2px 14px; }
.cs-b-bc-wide, .cs-b-bc-details .cs-b-next-steps { grid-column: 1 / -1; }
.cs-b-bc-details p { color: var(--ui-text-secondary); line-height: 1.5; margin: 6px 0 0; }
.cs-b-bc-details .cs-b-bc-sum { margin: 0; }
.cs-b-bc-changes { display: flex; flex-wrap: wrap; font-size: 12.5px; gap: 8px 20px; list-style: none; margin: 6px 0 0; padding: 0; }
.cs-b-bc-changes li { align-items: center; color: var(--ui-text-secondary); display: flex; gap: 8px; min-width: 0; }
.cs-b-bc-mark { color: var(--ui-yellow); flex: none; font: 700 12px ${MONO}; text-align: center; width: 10px; }
.cs-b-bc-changes li[data-kind='added'] .cs-b-bc-mark { color: var(--ui-green); }
.cs-b-bc-changes li[data-kind='removed'] .cs-b-bc-mark { color: var(--ui-red); }
.cs-b-ba { display: flex; flex-direction: column; gap: 8px; }
.cs-b-ba-pair { align-items: center; display: flex; flex-wrap: wrap; gap: 8px 10px; }
.cs-b-ba-side { align-items: center; appearance: none; background: repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px; border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-tertiary); box-sizing: border-box; cursor: zoom-in; display: flex; flex: none; height: 52px; justify-content: center; padding: 4px; width: 52px; }
.cs-b-ba-side.cover { aspect-ratio: 10 / 9; height: auto; max-width: 100%; overflow: hidden; padding: 0; width: 160px; }
.cs-b-ba-side:not(.now) { opacity: .72; }
.cs-b-ba-side img, .cs-b-ba-side .cs-b-spr { height: 100%; image-rendering: pixelated; max-height: 100%; max-width: 100%; object-fit: contain; width: auto; }
.cs-b-ba-cap { color: var(--ui-text-secondary); font-size: 12px; }
.cs-b-ba-arrow { color: var(--ui-text-quaternary); flex: none; font-size: 15px; }
.cs-b-ba-side.now + button { margin-left: 8px; }
.cs-b-replay { align-items: center; display: flex; flex-wrap: wrap; gap: 16px; max-width: 565px; }
.cs-b-replay .cs-b-th { aspect-ratio: 160 / 144; height: auto; max-width: 100%; padding: 0; width: 160px; }
.cs-b-replay .cs-b-th img { image-rendering: pixelated; object-fit: contain; }
.cs-b-replay .cs-b-link { align-items: center; align-self: flex-start; display: inline-flex; gap: 4px; }
.cs-b-replay input { accent-color: var(--ui-accent); max-width: 120px; }
.cs-b-bc.bad .cs-b-bc-info { align-items: flex-start; flex-direction: column; }
.cs-b-bc.line { gap: 10px; }
.cs-b-next-steps { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
.cs-b-sugg-chip { appearance: none; background: transparent; border: 1px dashed var(--ui-stroke-secondary); border-radius: 14px; color: var(--ui-text-secondary); cursor: pointer; font: inherit; font-size: 13px; line-height: 1.4; padding: 6px 13px; text-align: left; transition: border-color .12s ease, color .12s ease; }
.cs-b-sugg-chip:hover:not(:disabled) { border-color: var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-sugg-chip:disabled { cursor: default; opacity: .5; }
`

export const HELPERS_CSS = `
.cs-b-hp-group { border: 1px solid var(--ui-stroke-tertiary); border-radius: 10px; display: flex; flex-direction: column; transition: opacity .2s; }
.cs-b-hp-group[data-settled] { opacity: .6; }
.cs-b-hp-group[data-settled]:hover, .cs-b-hp-group[data-settled]:focus-within { opacity: 1; }
.cs-b-hp-item { position: relative; }
/* The open card stays over what follows the group (a faded group is a layer of its own). */
.cs-b-hp-group:has(.cs-b-hp-card) { opacity: 1; position: relative; z-index: 2; }
.cs-b-hp-head, .cs-b-hp-row { align-items: center; appearance: none; background: none; border: 0; border-radius: 9px; color: inherit; cursor: pointer; display: flex; font: inherit; gap: 10px; padding: 8px 12px; text-align: start; width: 100%; }
.cs-b-hp-head:hover, .cs-b-hp-row:hover:not(:disabled) { background: color-mix(in srgb, var(--ui-text-primary) 4%, transparent); }
.cs-b-hp-row:disabled { cursor: default; }
.cs-b-hp-row:disabled .cs-b-hp-chev { visibility: hidden; }
.cs-b-hp-head + .cs-b-hp-item, .cs-b-hp-item + .cs-b-hp-item { border-top: 1px solid var(--ui-stroke-tertiary); }
.cs-b-hp-head[aria-expanded='true'] { border-radius: 9px 9px 0 0; }
.cs-b-hp-head + .cs-b-hp-item .cs-b-hp-row, .cs-b-hp-item + .cs-b-hp-item .cs-b-hp-row { border-radius: 0; }
.cs-b-hp-item:last-child .cs-b-hp-row { border-end-end-radius: 9px; border-end-start-radius: 9px; }
.cs-b-hp-row[aria-pressed='true'] { background: color-mix(in srgb, var(--ui-accent) 9%, transparent); }
.cs-b-hp-stack { display: flex; flex: none; }
.cs-b-hp-stack .cs-b-hp-av + .cs-b-hp-av { margin-left: -7px; }
.cs-b-hp-av { align-items: center; background: var(--ui-bg-quaternary); border-radius: 50%; box-shadow: 0 0 0 2px var(--ui-bg-editor); color: var(--ui-text-secondary); display: inline-flex; flex: none; height: 24px; justify-content: center; position: relative; width: 24px; }
.cs-b-hp-logo.cs-b-logo { height: 14px; width: 14px; }
.cs-b-hp-logo.cs-b-logo.plate { box-sizing: border-box; height: 16px; width: 16px; }
.cs-b-hp-dot { border-radius: 50%; bottom: -1px; box-shadow: 0 0 0 2px var(--ui-bg-editor); height: 7px; position: absolute; right: -1px; width: 7px; background: var(--ui-text-quaternary); }
.cs-b-hp-dot[data-status='working'] { animation: cs-b-hp-pulse 1.4s ease-in-out infinite; background: var(--ui-accent); }
.cs-b-hp-dot[data-status='done'] { background: var(--ui-green); }
.cs-b-hp-dot[data-status='failed'] { background: var(--ui-red); }
@keyframes cs-b-hp-pulse { 50% { opacity: .35; } }
.cs-b-hp-main { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cs-b-hp-title { color: var(--ui-text-primary); font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-hp-line, .cs-b-hp-sum { color: var(--ui-text-tertiary); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-hp-sum b { color: var(--ui-accent); font-weight: 600; }
.cs-b-hp-word { color: var(--ui-text-tertiary); flex: none; font-size: 11px; }
.cs-b-hp-word[data-status='working'] { color: var(--ui-accent); }
.cs-b-hp-word[data-status='done'] { color: var(--ui-green); }
.cs-b-hp-word[data-status='failed'] { color: var(--ui-red); }
.cs-b-hp-time { color: var(--ui-text-quaternary); flex: none; font-size: 11px; font-variant-numeric: tabular-nums; min-width: 44px; text-align: right; }
.cs-b-hp-chev { color: var(--ui-text-quaternary); display: inline-flex; flex: none; }
.cs-b-hp-card { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 10px; box-shadow: 0 10px 30px color-mix(in srgb, var(--ui-bg-editor) 60%, transparent); display: flex; flex-direction: column; font-size: 11.5px; gap: 6px; padding: 10px 12px; pointer-events: none; position: absolute; right: 24px; top: calc(100% - 6px); width: min(300px, 80%); z-index: 3; }
.cs-b-hp-card dl { display: grid; gap: 3px 10px; grid-template-columns: auto 1fr; margin: 0; }
.cs-b-hp-card dt { color: var(--ui-text-quaternary); }
.cs-b-hp-card dd { color: var(--ui-text-secondary); margin: 0; }
.cs-b-hp-card pre { background: var(--ui-bg-quaternary); border-radius: 6px; color: var(--ui-text-secondary); font: 10.5px/1.5 var(--dt-font-mono, monospace); margin: 2px 0 0; overflow: hidden; padding: 6px 8px; white-space: pre-wrap; }
.cs-b-hp-wait { align-items: center; color: var(--ui-text-secondary); display: flex; font-size: 12px; gap: 8px; }
@media (prefers-reduced-motion: reduce) {
  .cs-b-hp-dot[data-status='working'] { animation: none; }
  .cs-b-hp-group { transition: none; }
}

.cs-b[data-helper] { grid-template-columns: minmax(0, 1fr) clamp(320px, var(--cs-hp-w, min(420px, 45%)), max(320px, calc(100% - 420px))); }
.cs-b-hp-panel { border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; min-height: 0; min-width: 0; position: relative; }
.cs-b-hp-edge { bottom: 0; cursor: col-resize; left: -4px; position: absolute; top: 0; touch-action: none; width: 7px; z-index: 2; }
.cs-b-hp-edge::after { background: var(--ui-accent); bottom: 0; content: ''; left: 3px; opacity: 0; position: absolute; top: 0; transition: opacity .12s; width: 2px; }
.cs-b-hp-edge:hover::after, .cs-b-hp-edge:focus-visible::after, .cs-b-hp-edge[data-dragging]::after { opacity: 1; }
.cs-b-hp-edge:focus-visible { outline: none; }
.cs-b:has(.cs-b-hp-edge[data-dragging]) { cursor: col-resize; user-select: none; -webkit-user-select: none; }
.cs-b-hp-panel-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); box-sizing: border-box; display: flex; flex: none; gap: 10px; height: ${HEAD_HEIGHT}px; padding: 4px 16px; }
.cs-b-hp-panel-head .cs-b-hp-main { gap: 1px; }
.cs-b-hp-x { align-items: center; appearance: none; background: none; border: 0; border-radius: 6px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; padding: 4px; }
.cs-b-hp-x:hover { color: var(--ui-text-primary); }
.cs-b-hp-panel-body { display: flex; flex: 1; flex-direction: column; gap: 12px; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 16px; }
.cs-b-hp-task { background: var(--ui-bg-quaternary); border-radius: 10px; color: var(--ui-text-secondary); font-size: 12px; line-height: 1.55; overflow-wrap: anywhere; padding: 9px 12px; white-space: pre-wrap; -webkit-user-select: text; user-select: text; }
.cs-b-hp-task b { color: var(--ui-text-tertiary); display: block; font-size: 10.5px; font-weight: 600; letter-spacing: .04em; margin-bottom: 3px; text-transform: uppercase; }
.cs-b-hp-steps { display: flex; flex-direction: column; gap: 2px; }
.cs-b-hp-panel-foot { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); display: flex; font-size: 11.5px; gap: 10px; padding: 10px 16px; }
@container (max-width: 760px) {
  .cs-b-queue-detail { display: none; }
  .cs-b[data-helper] { grid-template-columns: minmax(0, 1fr); }
  .cs-b[data-helper] > .cs-b-chat { display: none; }
  .cs-b-hp-panel { border-left: 0; }
  .cs-b-hp-edge { display: none; }
}
`
