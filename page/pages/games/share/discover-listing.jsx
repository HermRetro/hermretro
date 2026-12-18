import { Codicon, useEffect, useRef, useState } from '#sdk'
import { GENRES } from './discover.js'
import { Rights } from './discover-status.jsx'

const png = data => 'data:image/png;base64,' + data

async function readScreenshot(file) {
  if (file.size > 512 * 1024) throw new Error('Choose a PNG up to 512 KB.')
  const bytes = new Uint8Array(await file.arrayBuffer())
  const header = new DataView(bytes.buffer)
  if (bytes.length < 24 || header.getUint32(0) !== 0x89504e47 || header.getUint32(4) !== 0x0d0a1a0a ||
      header.getUint32(16) !== 160 || header.getUint32(20) !== 144) throw new Error('Choose a 160×144 PNG.')
  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  const encoded = btoa(binary)
  const image = document.createElement('img')
  image.src = png(encoded)
  await image.decode().catch(() => { throw new Error('Choose a readable PNG.') })
  return encoded
}

function Screenshots({ editor }) {
  const input = useRef(null)
  const [error, setError] = useState('')
  const { captured, listing: { screenshots }, edit, reading } = editor
  const options = [...new Set([...captured, ...screenshots])]

  async function add(event) {
    const files = [...event.target.files]
    event.target.value = ''
    if (!files.length) return
    if (screenshots.length + files.length > 3) {
      setError('Choose up to three screenshots.')
      return
    }
    setError('')
    editor.setReading(true)
    try {
      const added = await Promise.all(files.map(readScreenshot))
      if (!input.current) return
      const next = [...screenshots, ...added]
      if (new Set(next).size !== next.length) throw new Error('Choose different screenshots.')
      edit({ screenshots: next })
    } catch (reason) {
      setError(reason.message)
    } finally {
      editor.setReading(false)
    }
  }

  function toggle(shot) {
    setError('')
    edit({ screenshots: screenshots.includes(shot) ? screenshots.filter(item => item !== shot) : [...screenshots, shot] })
  }

  if (editor.loading) return <strong role="status">Loading screenshots…</strong>
  return <div role="group" aria-label="Screenshots">
    {editor.galleryError ? <div className="cs-share-bar">
      <span role="alert">{editor.galleryError}</span>
      <button type="button" disabled={reading} onClick={editor.retry}>Retry screenshots</button>
    </div> : null}
    <div className="cs-share-bar">
      <strong>Screenshots · {screenshots.length}/3</strong>
      <input type="file" hidden multiple accept="image/png,.png" ref={input} onChange={add} />
      <button type="button" disabled={reading || screenshots.length === 3} onClick={() => input.current.click()}>
        <Codicon name="add" size={13} />{reading ? 'Reading…' : 'Add PNG'}
      </button>
    </div>
    <div className="cs-share-shots">
      {options.map((shot, i) => {
        const position = screenshots.indexOf(shot) + 1
        return <button type="button" key={i} disabled={reading || (!position && screenshots.length === 3)}
          aria-label={'Screenshot ' + (i + 1) + (position ? ', selected ' + position : '')}
          aria-pressed={!!position} onClick={() => toggle(shot)}>
          <img alt="" src={png(shot)} />
          {position ? <span>{position}</span> : null}
        </button>
      })}
    </div>
    {error ? <div role="alert">{error}</div> : null}
    {!error && !editor.galleryError && editor.local?.ok && !screenshots.length ? <div role="alert">Select a screenshot or add a 160×144 PNG.</div> : null}
  </div>
}

function Checks({ local, recheck }) {
  if (!local) return <strong role="status">Checking game…</strong>
  const checks = local.checks || []
  const failed = checks.filter(item => item.status === 'failed').length
  const warnings = checks.filter(item => item.status === 'warning').length
  const summary = [failed && failed + ' failed', warnings && warnings + (warnings === 1 ? ' warning' : ' warnings')]
    .filter(Boolean).join(' · ')
  return <div className="cs-share-bar cs-share-checks">
    {local.error ? <div role="alert">{local.error}</div> : <details open={!!failed}>
      <summary data-status={failed ? 'failed' : warnings ? 'warning' : 'passed'}>
        {summary || checks.length + ' checks passed'}
      </summary>
      {checks.map(({ name, status, message }, i) => <div key={i} data-status={status}>
        <Codicon name={status === 'passed' ? 'check' : status === 'warning' ? 'warning' : 'error'} size={14} />
        <span><strong>{name}</strong>{message ? ' · ' + message : ''}</span>
      </div>)}
    </details>}
    <button type="button" onClick={recheck}><Codicon name="refresh" size={13} />Recheck</button>
  </div>
}

export function DiscoverListing({ editor }) {
  const { enabled, toggle, listing, edit, local, recheck } = editor
  const section = useRef(null)
  useEffect(() => {
    if (enabled) {
      section.current?.scrollIntoView?.({ block: 'start' })
      section.current?.querySelector('[aria-label=Title]')?.focus({ preventScroll: true })
    }
  }, [enabled])

  return <section className="cs-share-listing" ref={section}>
    <label className="cs-share-check cs-share-opt">
      <input type="checkbox" checked={enabled} onChange={event => toggle(event.target.checked)} />
      Submit to Discover
    </label>
    {enabled ? <div className="cs-share-form">
      <div className="cs-share-fields">
        <label>Title
          <input aria-label="Title" required value={listing.title} maxLength={64} onChange={event => edit({ title: event.target.value })} />
        </label>
        <label>Genre
          <select aria-label="Genre" value={listing.genre} onChange={event => edit({ genre: event.target.value })}>
            {GENRES.map(genre => <option key={genre}>{genre}</option>)}
          </select>
        </label>
      </div>
      <label>Description
        <textarea aria-label="Description" required rows={3} maxLength={500} value={listing.description} onChange={event => edit({ description: event.target.value })} />
      </label>
      {listing.title.length > 64 ? <div role="alert">Shorten the title to 64 characters.</div> : null}
      {listing.description.length > 500 ? <div role="alert">Shorten the description to 500 characters.</div> : null}
      <Screenshots editor={editor} />
      <Checks local={local} recheck={recheck} />
      <Rights checked={listing.rights} onChange={rights => edit({ rights })} />
      {editor.hosting && <label className="cs-share-check">
        <input type="checkbox" checked={!!listing.mirror} onChange={event => edit({ mirror: event.target.checked })} />
        Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No AI training.
      </label>}
    </div> : null}
  </section>
}

export function DiscoverPreview({ listing, report }) {
  const { cover, screenshots } = report.discoverPreview
  const preview = useRef(null)
  useEffect(() => {
    preview.current?.scrollIntoView?.({ block: 'nearest' })
  }, [])

  return <section className="cs-share-preview" aria-label="Discover preview" ref={preview}>
    <div className="cs-share-bar">
      <img alt="" src={png(cover)} />
      <div>
        <h3>{listing.title}</h3>
        <code>@{report.github.login} · {listing.genre} · v{report.version}</code>
      </div>
    </div>
    <div className="cs-share-feedback">{listing.description}</div>
    {listing.mirror ? <strong>Temporary Discover hosting enabled</strong> : null}
    <div className="cs-share-shots">
      {screenshots.map((shot, i) => <img key={i} alt={'Screenshot ' + (i + 1)} src={png(shot)} />)}
    </div>
  </section>
}
