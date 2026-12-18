import { Codicon } from '#sdk'
import { ReleaseNotes } from './release-notes.js'

function ridge(layer) {
  let path = 'M0 70'
  for (let x = 0; x < 134; x++) {
    const y = 43 + 8 * layer + Math.sin(x / 7 + 4 * layer) * 4 + Math.sin(x / 12 + layer) * 6
    path += 'V' + Math.round(y) + 'h1'
  }
  return path + 'V70Z'
}

const ridges = ['#6862af', '#413f83', '#2b2b5d'].map((fill, index) => ({ fill, d: ridge(index) }))

export function Sunset() {
  return <svg aria-hidden="true" className="cs-upd-scene" viewBox="0 0 134 70" shapeRendering="crispEdges">
    <defs>
      <linearGradient id="cs-upd-sky" x2="0" y2="1">
        <stop stopColor="#252454" /><stop offset=".43" stopColor="#655ab3" />
        <stop offset=".78" stopColor="#ff9b98" /><stop offset="1" stopColor="#ffcf96" />
      </linearGradient>
    </defs>
    <path fill="url(#cs-upd-sky)" d="M0 0h134v70H0z" />
    <path fill="#fff" d="M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z" />
    <circle cx="91" cy="35" r="12" fill="#ffe2a3" />
    <path fill="#f9a59b" d="M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77z" />
    {ridges.map(({ fill, d }) => <path key={fill} fill={fill} d={d} />)}
    <path fill="#191937" d="M68 70V67H82V63H94V59H101V56H115V50H134V70Z" />
    <path fill="#ece1da" d="M102 56V35h1V56M102 34h2v2h-2z" />
    <path fill="#ff776c" d="M103 36h8v1h4v6h-6v-1h-6z" />
    <path fill="#191937" d="M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z" />
  </svg>
}

// Show one change from each of the newest releases first, then fill any remaining spaces.
export function Highlights({ releases }) {
  const shown = releases.filter(release => release.notes?.length)
  if (!shown.length) return null
  const items = shown.flatMap(release => release.notes)
  if (shown.length === 1 && items.length <= 3) return <ReleaseNotes releases={shown} />
  const highlights = [...shown.map(release => release.notes[0]), ...shown.flatMap(release => release.notes.slice(1))].slice(0, 3)
  return <div className="cs-upd-scroll">
    <section className="cs-upd-highlights">
      <h3 className="cs-eyebrow">Highlights</h3>
      {highlights.map((item, i) => <div key={i} className="cs-upd-highlight">
        <span><Codicon name={item.kind === 'fixed' ? 'tools' : 'sparkle'} size={17} /></span>{item.text}
      </div>)}
    </section>
    <details>
      <summary>All changes · {shown.length} {shown.length === 1 ? 'release' : 'releases'}<Codicon name="chevron-down" size={16} /></summary>
      <ReleaseNotes releases={shown} />
    </details>
  </div>
}
