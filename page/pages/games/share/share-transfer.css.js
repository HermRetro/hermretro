import { MONO } from '#shared/styles/tokens.js'

export const TRANSFER_CSS = `
.cs-share-inner:has(.cs-share-transfer) {
  --share-glow: color-mix(in srgb, var(--ui-accent) 70%, var(--ui-text-primary));
  --share-complete: color-mix(in srgb, var(--ui-green) 70%, var(--ui-text-primary));
  --share-fill: color-mix(in srgb, var(--ui-accent) 50%, var(--ui-bg-editor));
  --share-sky: color-mix(in srgb, var(--ui-accent) 6%, var(--ui-bg-editor));
  --share-dots: radial-gradient(color-mix(in srgb, var(--ui-accent) 20%, transparent) 1px, transparent 1px) center top / 14px 14px;
}
.cs-share .cs-share-inner:has(.cs-share-transfer) .cs-share-header {
  background: var(--share-dots), var(--share-sky); border: 0; padding: 20px 0 14px; --share-heading: 29px;
}
.cs-share-transfer { overflow: auto; overflow-wrap: anywhere; }
.cs-share-scene {
  background: radial-gradient(ellipse at bottom, color-mix(in srgb, var(--ui-accent) 22%, transparent), transparent 80%), var(--share-dots), var(--share-sky);
  padding: 4px 16px 16px; text-align: center;
}
.cs-share .cs-share-scene h3 { font-size: 20px; line-height: 1.25; margin: 14px 0 0; }
.cs-share-scene h3 span { color: var(--share-glow); font: bold 19px/1 system-ui; margin: 0 6px; }
.cs-share-flight {
  align-items: center; display: flex; gap: 16px; justify-content: center; margin: auto;
  max-width: 422px; width: 85%; position: relative; pointer-events: none;
}
.cs-share-flight::before, .cs-share-flight::after {
  color: var(--share-glow); content: '+'; position: absolute; font: 700 15px/1 ${MONO};
  left: -10%; top: 55%; text-shadow: 106px -62px, 182px 36px;
}
.cs-share-flight::after { left: auto; right: -9%; top: 23%; text-shadow: -134px 65px, -180px -19px; }
.cs-share-flight > :first-child {
  display: grid; place-items: center; position: relative; width: 80px; aspect-ratio: 299/340;
  transform: rotate(-7deg); filter: drop-shadow(0 6px 4px color-mix(in srgb, black 35%, transparent));
}
.cs-share-flight .cs-cart { width: 100%; }
.cs-share-flight .nocover { display: none; }
.cs-share-target { display: grid; place-items: center; position: relative; width: 100px; color: var(--share-glow); }
.cs-share-target > * { grid-area: 1/1; }
.cs-share-target > svg:first-child { width: 100%; filter: drop-shadow(0 0 12px color-mix(in srgb, var(--ui-accent) 35%, transparent)); }
.cs-share-target > :last-child { position: relative; color: var(--ui-text-primary); }
.cs-share-route { flex: 1; position: relative; display: grid; place-items: center; height: 46px; overflow: hidden; }
.cs-share-route::before {
  content: ''; width: 100%; height: 3px; background: repeating-linear-gradient(to right, var(--share-fill) 0 5px, transparent 5px 11px);
}
.cs-share-gear { position: absolute; color: var(--ui-yellow); width: 26px; background: var(--share-sky); }
.cs-share-file { width: 26px; position: absolute; left: 50%; transform: translateX(-50%); }
.cs-share-file:not(:first-child) { opacity: 0; }
.cs-share-transfer[data-step=done] .cs-share-route::before { background: var(--share-complete); }
.cs-share-transfer[data-step=done] .cs-share-target { color: var(--share-complete); }
.cs-share-transfer .cs-share-stages {
  display: flex; list-style: none; text-align: center; padding: 20px 10px; margin: 0;
  border-top: 1px solid var(--ui-stroke-secondary); color: var(--ui-text-secondary);
}
.cs-share-meter { display: flex; align-items: center; gap: 12px; padding: 0 16px; font-variant-numeric: tabular-nums; }
.cs-share-meter progress { min-width: 0; flex: 1; height: 8px; accent-color: var(--ui-accent); }
.cs-share-stages li { flex: 1; min-width: 0; position: relative; font-weight: 500; }
.cs-share-stages li + li::before {
  content: ''; position: absolute; top: 10px; right: 50%; width: 100%; height: 2px;
  background: var(--ui-stroke-secondary);
}
.cs-share-stages li + li:not([data-phase=next])::before { background: var(--share-complete); }
.cs-share-stages li > span {
  display: grid; place-items: center; position: relative; z-index: 1; width: 21px; height: 21px; margin: 0 auto 8px;
  font: 700 12px/1 ${MONO}; border: 1px solid var(--ui-stroke-secondary);
  background: var(--ui-bg-secondary); box-shadow: 0 0 0 7px var(--ui-bg-editor);
}
.cs-share-stages [data-phase=complete] > span { background: var(--share-complete); color: var(--ui-bg-editor); }
.cs-share-stages [data-phase=current] { color: var(--share-glow); font-weight: 700; }
.cs-share-stages [data-phase=current] > span { background: var(--share-sky); border-color: currentColor; }
.cs-share-stages [data-phase=current] > span::after { content: ''; width: 9px; height: 9px; background: currentColor; }
.cs-share-transfer .cs-share-result { padding-top: 0; }
.cs-share-transfer .cs-share-result > code { text-align: center; }
.cs-share-transfer > .cs-share-actions { justify-content: flex-end; }
.cs-share .cs-share-transfer > [role=alert] { padding-inline: var(--share-pad); }
@media (prefers-reduced-motion: no-preference) {
  .cs-share-transfer[data-step=checking] .cs-share-flight > :first-child::after,
  .cs-share-transfer[data-step=creating] .cs-share-target::after {
    content: ''; position: absolute; width: 94%; height: 3px; background: var(--share-glow);
    box-shadow: 0 0 10px var(--ui-accent); animation: cs-share-scan 1.55s steps(19) infinite alternate;
  }
  .cs-share-gear { animation: cs-share-spin 5s steps(24) infinite; }
  .cs-share-file { animation: cs-share-send 3.9s linear infinite; }
  .cs-share-file:nth-child(2) { animation-delay: -1.3s; }
  .cs-share-file:nth-child(3) { animation-delay: -2.6s; }
  .cs-share-stages [data-phase=current] > span::after { animation: cs-share-pulse 1s ease-in-out infinite alternate; }
}
@keyframes cs-share-pulse { to { opacity: .4; scale: .7; } }
@keyframes cs-share-spin { to { transform: rotate(360deg); } }
@keyframes cs-share-scan { from { top: 15%; } to { top: 82%; } }
@keyframes cs-share-send {
  0% { left: 0; opacity: 0; }
  16%, 84% { opacity: 1; }
  100% { left: 100%; opacity: 0; }
}
@media (max-width: 530px), (max-height: 520px) {
  .cs-share-flight { width: 93%; gap: 9px; }
  .cs-share-flight > :first-child { width: 64px; }
  .cs-share-target { width: 78px; }
  .cs-share-flight::before, .cs-share-flight::after { display: none; }
  .cs-share .cs-share-scene h3 { font-size: 17px; }
  .cs-share-transfer .cs-share-stages { padding: 14px 4px; font-size: 11px; }
  .cs-share-stages li { padding-inline: 3px; }
}
`
