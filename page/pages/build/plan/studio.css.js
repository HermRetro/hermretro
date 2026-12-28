import {DISPLAY,MONO} from '#shared/styles/tokens.js'

export const STUDIO_CSS=`
.cs-b-pm-tail .cs-gd-review { max-width:832px; font-size:14px; line-height:1.45; }
.cs-gd-design,.cs-gd-receipt,.cs-gd-invite { --line:var(--ui-stroke-secondary); --sub:var(--ui-text-secondary); --fg:var(--ui-text-primary); --bg:var(--ui-bg-editor); --p:var(--ui-accent); }
.cs-gd-design button { color:inherit; appearance:none; border:0; background:none; padding:0; font:inherit; text-align:left; }
.cs-gd-design button:enabled { cursor:pointer; }
.cs-gd-design button:enabled:hover,.cs-gd-choice button:hover { color:var(--p); }
.cs-gd-design h3,.cs-gd-identity,.cs-gd-line,.cs-gd-choice,.cs-gd-receipt summary,.cs-gd-invite,.cs-gd-invite span,.cs-gd-feedback,.cs-gd-versions>div>div,.cs-gd-path,.cs-gd-path span,.cs-gd-choice>span,.cs-gd-mix,.cs-gd-cue,.cs-gd-deck { display:flex; align-items:center; gap:12px; }
.cs-gd-design img,.cs-gd-receipt img,.cs-gd-choice img,.cs-gd-versions img,.cs-gd-studio img,.cs-gd-invite img,.cs-gd-reveal img,.cs-gd-feedback img { image-rendering:pixelated; display:block; }
.cs-gd-design,.cs-gd-choice,.cs-gd-receipt,.cs-gd-invite {overflow-wrap:anywhere;}
.cs-gd-design p { color:var(--sub); line-height:1.45; margin:5px 0;}
.cs-gd-design section>b,.cs-gd-choice b,.cs-gd-versions b,.cs-gd-invite b,.cs-gd-studio b {display:block; font:600 11px/1.35 ${MONO};letter-spacing:.07em;color:var(--ui-text-tertiary);text-transform:uppercase;}
.cs-gd-design section>b {color:var(--p);margin-bottom:5px}
.cs-gd-identity strong,.cs-gd-invite strong,.cs-gd-versions strong,.cs-gd-deck strong { display:block;font:400 20px/1.2 ${DISPLAY};letter-spacing:.02em;text-transform:uppercase;}
.cs-gd-identity>img {width:93px;}
.cs-gd-identity .cs-gd-palette {width:100%; max-width:155px; margin-top:9px;}
.cs-gd-line {border-bottom:1px solid var(--line);color:var(--sub);min-height:32px;width:100%;}
.cs-gd-line:last-child {border:0;}
.cs-gd-line kbd {color:var(--fg);font:600 12px ${MONO};}
.cs-gd-line img {width:45px;height:41px;object-fit:contain;margin:3px 0;}
.cs-gd-map {width:100%;}
.cs-gd-sprites:not(:has(.cs-gd-cast)) {display:none}
.cs-gd-cast {display:flex;justify-content:space-between;gap:6px;color:var(--sub);font-size:12px;text-align:center;}
.cs-gd-cast span {min-width:0;}
.cs-gd-cast :is(img,canvas) {display:block;image-rendering:pixelated; width:58px; max-width:100%; height:58px; object-fit:contain;margin:auto;}
.cs-gd-tiles {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr));gap:14px;}
.cs-gd-tiles button.cs-b-pm-tile {display:grid;gap:12px;text-align:left;width:100%;}
.cs-gd-tiles .cs-b-pm-pic {aspect-ratio:auto;width:100%;height:136px;background:repeating-conic-gradient(var(--bg) 0 25%,color-mix(in srgb,var(--fg) 4%,var(--bg)) 0 50%) 50%/24px 24px;}
.cs-gd-tiles .cs-b-pm-pic :is(img,canvas) {width:90px;height:90px;object-fit:contain;}
.cs-gd-tiles .cs-b-pm-name {width:100%;font:400 19px ${DISPLAY};text-transform:uppercase;}
.cs-gd-tiles .cs-b-pm-name {display:flex;align-items:center;justify-content:space-between;}
.cs-gd-review button.cs-gd-all-art {margin:10px 0 0 auto;font-size:13px;color:var(--p);}
.cs-gd-review .cs-gd-levels {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(245px,100%),1fr));gap:20px;}
.cs-gd-levels button {flex-direction:column;min-width:0;align-items:stretch;}
.cs-gd-review .cs-gd-levels img {image-rendering:pixelated;background:var(--bg);width:100%;height:210px;object-fit:contain;}
.cs-gd-levels.zoom {grid-template-columns:1fr;}
.cs-gd-levels.zoom img {height:auto;max-height:52vh;}
.cs-gd-levels strong {font:400 19px/1.2 ${DISPLAY};text-transform:uppercase;color:var(--fg);}
.cs-gd-choice {min-height:68px;border-bottom:1px solid var(--line);flex-wrap:wrap;padding:6px 0;}
.cs-gd-choice.cs-gd-record { display:grid; grid-template-columns:16px minmax(0,1fr) auto; padding-block:12px; }
.cs-gd-record b { margin-bottom:4px; }
.cs-gd-record button { white-space:nowrap; }
.cs-gd-choice:last-child {border:0;}
.cs-gd-choice>span {font-size:12px;color:var(--p);gap:6px;}
.cs-gd-choice>img {width:56px;height:50px;object-fit:contain;}
.cs-gd-choice>.codicon,.cs-gd-receipt summary>.codicon:first-child {color:var(--ui-green);}
.cs-gd-choice .cs-gd-palette,.cs-gd-receipt .cs-gd-palette,.cs-gd-versions .cs-gd-palette {width:102px;gap:0;}
.cs-gd-versions {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(255px,100%),1fr));gap:20px;margin-bottom:25px;}
.cs-gd-versions img {width:100%;height:218px;object-fit:contain;background:var(--bg);margin-bottom:12px;}
.cs-gd-versions>div>div,.cs-gd-path {flex-wrap:wrap;}
.cs-gd-versions .cs-gd-palette {margin-left:auto;width:82px;}
.cs-gd-path {margin-top:9px;color:var(--sub);}
.cs-gd-receipt {width:min(100%,510px);font-size:13px;border:1px solid var(--line);background:var(--bg);color:var(--sub);box-sizing:border-box;}
.cs-gd-receipt+.cs-gd-receipt {margin-top:10px;}
.cs-gd-receipt summary {min-height:46px;padding:0 14px;cursor:pointer;flex-wrap:wrap;}
.cs-gd-receipt summary img {width:44px;height:40px;object-fit:contain;}
.cs-gd-receipt summary strong {color:var(--fg);}
.cs-gd-receipt[open] summary>.codicon:last-child {transform:rotate(180deg);}
.cs-gd-receipt .cs-b-user {margin:6px 12px 12px;max-width:none;}
.cs-gd-invite {gap:21px;border:1px solid var(--line);border-left:3px solid var(--ui-yellow);max-width:650px;padding:12px 22px 12px 12px;background:var(--bg);flex-wrap:wrap;}
.cs-gd-invite>img,.cs-gd-invite>canvas {width:130px;height:117px;object-fit:contain;image-rendering:pixelated;}
.cs-gd-invite b {color:var(--ui-yellow);white-space:pre-wrap;}
.cs-gd-invite strong {margin:10px 0;font-size:23px;}
.cs-gd-invite .cs-grow {min-width:130px;}
.cs-gd-invite .cs-grow span {display:flex;gap:5px;font-size:13px;color:var(--sub);}
.cs-gd-play-options {display:flex;align-items:center;flex-wrap:wrap;gap:12px;flex:0 0 100%;border-top:1px solid var(--line);padding-top:12px;}
.cs-gd-play-options:empty {display:none;}
.cs-gd-play-options .go {margin-left:auto;}
.cs-gd-feedback>div {position:relative;flex:none;}
.cs-gd-feedback img {width:102px;}
.cs-gd-ready.cs-b-pm-ready {padding:0;max-width:832px;}
.cs-gd-ready .cs-gd-review {border-top-color:var(--ui-green);}
.cs-gd-ready .cs-gd-meta {color:var(--ui-green);}
.cs-gd-reveal {display:grid;grid-template-columns:1.5fr 1fr;gap:42px;align-items:center;padding-right:36px;}
.cs-gd-shine {display:grid;place-items:center;isolation:isolate;position:relative;height:306px;background:radial-gradient(ellipse at center,color-mix(in srgb,var(--p) 27%,transparent),transparent 71%);}
.cs-gd-shine button.cs-cart {width:min(256px,85%);pointer-events:auto;transform:rotate(-8deg);filter:drop-shadow(-6px 14px 10px color-mix(in srgb,black 45%,transparent));}
.cs-gd-shine b {position:absolute;z-index:-1;font-size:16px;color:var(--ui-yellow);}
.cs-gd-shine b:nth-child(3n+1) {color:var(--p);}
.cs-gd-shine b:nth-child(3n+2) {color:var(--ui-green);}
.cs-gd-reveal>div+div>img {margin:0 auto 9px;width:min(208px,100%);}
.cs-gd-mix {font-size:12px;flex-wrap:wrap;}
.cs-gd-mix input {width:82px;accent-color:var(--p);}
.cs-gd-studio>.cs-gd-mix {margin:-5px 0 10px;}
.cs-gd-mix .cs-gd-tabs {margin:0;}
.cs-gd-deck {gap:18px;background:var(--bg);padding:10px 16px 10px 10px;margin-bottom:7px;}
.cs-gd-deck :is(img,canvas) {width:109px;height:98px;object-fit:contain;image-rendering:pixelated;}
.cs-gd-deck .cs-grow {min-width:0;}
.cs-gd-wave {margin:5px 0;height:38px;}
.cs-gd-wave i {background:var(--dim);}
.cs-gd-wave i.heard {background:var(--p);}
.cs-gd-playlist {max-height:260px;overflow-y:auto;}
.cs-gd-cue {min-height:43px;font-size:13px;border-bottom:1px solid var(--line);padding:0 12px;color:var(--sub);flex-wrap:wrap;}
.cs-gd-cue.current {background:var(--tint);}
.cs-gd-cue.current button:first-child .codicon {color:var(--p);}
.cs-gd-cue :is(img,canvas) {width:39px;height:35px;object-fit:contain;image-rendering:pixelated;}
.cs-gd-studio .cs-gd-cue button:first-child {width:205px;font-weight:600;color:var(--fg);text-align:left;}
.cs-gd-cue button:nth-last-child(3) {min-width:75px;}
.cs-gd-cue em {max-width:110px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-style:normal;color:var(--p);}
@container guided (max-width:640px) {
 .cs-gd-reveal {grid-template-columns:1fr;padding:0;gap:14px;}
 .cs-gd-shine {height:240px;}
 .cs-gd-shine button.cs-cart {max-width:190px;}
 .cs-gd-deck :is(img,canvas),.cs-gd-cue>span:first-of-type {display:none;}
 .cs-gd-cue {padding:6px;gap:8px;}
 .cs-gd-playlist {max-height:320px;}
}
`
