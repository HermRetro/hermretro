import { MONO } from '#shared/styles/tokens.js'

export const INSTALL_CSS = `
.cs-dl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.cs-dl-title { font: 700 13px/1 ${MONO}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-dl-findings { color: var(--ui-text-secondary); display: flex; flex-direction: column; font-size: 12px; gap: 4px; margin: 0; padding-left: 16px; }
.cs-dl-findings:empty { display: none; }
.cs-gline .cs-gst.change { line-height: 1.3; white-space: normal; }
.cs-gline .cs-gst.change i { flex: none; }
.cs-dl-conflict .cs-why { font-size: 11px; font-style: normal; margin-left: 8px; opacity: .8; }
.cs-delete .cs-share-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.cs-delete .cs-share-options button { min-width: 0; padding: 8px 3px; letter-spacing: normal; }
.cs-delete .cs-share-options button:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
.cs-dl-blocker { color: var(--ui-yellow); font-size: 13px; }
.cs-dl-changes { display: flex; flex-direction: column; gap: 14px; max-height: min(50vh, max(96px, 100vh - 252px)); overflow-y: auto; overscroll-behavior: contain; }
.cs-dl-changes h4 { align-items: center; display: flex; gap: 7px; font: 700 11px/1.3 ${MONO}; letter-spacing: .08em; margin: 0 0 4px; text-transform: uppercase; }
.cs-dl-changes ul { font-size: 13px; line-height: 1.55; list-style: none; margin: 0; overflow-wrap: anywhere; padding-left: 21px; }
.cs-dl-filelist ul { color: var(--ui-text-secondary); font: 12px/1.55 ${MONO}; }
.cs-download .cs-share-body {font-size:14px;}
.cs-download .cs-share-game {gap:24px; padding:22px 0;}
.cs-download .cs-share-game .cs-cart {width:132px;flex:none;}
.cs-download .cs-share-title h3 {font-size:30px;line-height:1.12;margin:0 0 6px;}
.cs-download .cs-share-title code {font-size:12px;}
.cs-download .cs-share-title p {font-size:14px;color:var(--ui-text-primary);line-height:1.5;margin:11px 0 0;max-width:370px;}
.cs-download .cs-share-title .meta {margin-top:11px;font:500 12px/1.45 ${MONO};color:var(--ui-text-secondary);}
.cs-download .cs-share-title {flex:1;min-width:0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}
.cs-download .dl-origin{padding:10px 12px;margin:20px 0 0; border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${MONO};}
.cs-download .dl-origin>span{flex:1}
.cs-download .dl-origin>button {color:var(--ui-accent);background:none;border:0;padding:0;font:600 12px/1 ${MONO};}
.cs-download .cs-share-review{position:static;background:transparent; padding:9px 0;}
.cs-download .cs-share-review button{font-size:12px;}
.cs-download .cs-share-review code {font-size:12px;}
.cs-download .cs-share-row{min-height:48px;}
.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px;}
.cs-download .dl-yes{color:var(--ui-green);font:600 12px/1.5 ${MONO};display:flex;align-items:center;gap:7px;}
.cs-download .dl-fs{font:12px/1.3 ${MONO};padding:5px 0;gap:9px;}
.cs-download .dl-fs span:first-of-type{flex:1;}
.cs-download .dl-fs:last-of-type{margin-bottom:16px}
.cs-download .dl-sources { display:flex; flex-wrap:wrap; gap:10px; margin-top:20px; }
.cs-download .dl-sources button { display:flex; align-items:center; justify-content:center; flex:1 1 185px; gap:7px; min-height:42px; border-radius:6px; border:1px solid var(--ui-stroke-secondary); background:var(--ui-bg-editor); color:var(--ui-text-primary); font-size:13px; cursor:pointer; }
.cs-download .dl-sources button[aria-pressed=true], .cs-download .dl-sources button:hover { border-color:var(--ui-accent); }
.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0;}
.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px;}
.cs-download .dl-drop .dl-buttons{margin-top:10px;}
.cs-download .dl-browse {font:600 12px/1.2 ${MONO};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);}
.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${MONO};color:var(--ui-green);}
.cs-download .dl-link-entry {padding:25px 0 4px;}
.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}
.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px;}
.cs-download .dl-files{padding:0 0 10px;}
.cs-download .dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}
.cs-download .dl-warn>span{flex:1;}
.cs-download .dl-buttons{justify-content:center;}
.cs-download .dl-label{font:12px/1.5 ${MONO};}
.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px;}
.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0;}
.cs-download .dl-hero h3{margin:0;font-size:28px;}
.cs-download .dl-hero .cs-cart{width:150px;}
.cs-download .dl-hero code{line-height:1;}
.cs-download .dl-buttons button{height:36px}
.cs-download .dl-origin input { flex: 1; min-width: 0; font: inherit; background: transparent; color: inherit; border: 0; }
.cs-download .dl-origin > button, .cs-download .dl-browse { cursor: pointer; }
.cs-download .dl-buttons { flex-wrap: wrap; }
.cs-download .dl-access { padding: 12px 0 22px; }
.cs-download .dl-warn, .cs-download [role=alert] { color: var(--ui-yellow); }
.cs-download .dl-hero .cs-cart { pointer-events: none; }
.cs-download .dl-fs span { min-width: 0; overflow-wrap: anywhere; }
.cs-download .dl-fs code { flex-shrink: 0; }
.cs-download button:disabled { cursor: default; }
@media (max-width: 530px), (max-height: 600px) {
  .cs-download .cs-share-game .cs-cart { width: 78px; }
  .cs-download .cs-share-game { gap: 12px; padding: 10px 0; }
  .cs-download .cs-share-game h3 { font-size: 22px; }
  .cs-download .cs-share-actions { flex-wrap: wrap; }
}
`
