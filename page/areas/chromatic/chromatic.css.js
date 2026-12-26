import { MONO } from '#shared/styles/tokens.js'

export const CHROMATIC_CSS = `
.cs-chroma { display: flex; flex-direction: column; inset: 0; position: absolute; z-index: 2; }
.cs-rp-stage:has(> .cs-chroma) > :not(.cs-chroma) { visibility: hidden; }
.cs-chroma-screen { display: grid; flex: 1; min-height: 0; overflow: hidden; place-items: center; }
.cs-chroma-screen video { background: black; display: block; image-rendering: pixelated; }
.cs-chroma-bar { border-bottom: 0; justify-content: center; }
.cs-chroma-time { color: var(--ui-red); font: 700 12px ${MONO}; }
.cs-chroma-devices { display: flex; flex-direction: column; gap: 6px; }
.cs-seg .live.cs-chroma-dot { background: var(--ui-red); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-red) 25%, transparent); }
`
