import { useEffect, useRef, useState } from '#sdk'
import { formatBytes } from '#core/format.js'
import { stageFile, stageRelease } from './transfer.js'

function Review({ review, accept, cancel, busy }) {
  const { players, components, name, size, sha256, source, official } = review
  const [selected, select] = useState(players?.length === 1 ? '0' : '')
  return <div className="cs-engine-review">
    <strong>{name} · {size < 1024 ? `${size} B` : formatBytes(size, { unit: size < 1e6 ? 'KB' : null })}</strong>
    <span>{source || 'Local file'}</span>
    {components?.map(item => <div key={item.sha256}>
      {item.name} {item.version} · {item.kind}
      <div>{item.id}</div>
    </div>)}
    {components && <strong>{official ? 'Reviewed Game Boy runtime' : 'Community package'}</strong>}
    {!official && components?.some(item => item.kind === 'engine') && <span>Engine access · Game data and build output</span>}
    {components?.some(item => item.kind === 'player') && <span>Player access · Game file, controls and display</span>}
    {review.dependencies?.map(sha => <code key={sha}>Player · {sha}</code>)}
    <code>SHA-256 · {sha256}</code>
    {players && <select aria-label="Player" disabled={busy} value={selected} onChange={event => select(event.target.value)}>
      {players.length > 1 && <option value="" disabled>Choose a player</option>}
      {players.map((p, index) => <option key={index} value={index}>
        {p.name} {p.player && [p.player.version, p.player.id, p.platform, p.type].join(' · ')}
      </option>)}
    </select>}
    <div>
      <button disabled={busy} onClick={cancel}>Cancel</button>
      <button disabled={busy || (players && !selected)} onClick={() => accept(players?.[selected])}>
        {players ? 'Import game' : 'Install'}
      </button>
    </div>
  </div>
}

export function PackageInput({ request, done, setup = false, development, locked, pending }) {
  const [review, show] = useState(null)
  const [busy, working] = useState(false)
  const [error, fail] = useState('')
  const [progress, report] = useState(0)
  const [remote, toggle] = useState(false)
  const [url, setUrl] = useState('')
  const [sha, setSha] = useState('')
  const file = useRef(null)
  const job = useRef(null)

  const discard = task => {
    if (!task) return
    task.cancelled = true
    if (task.token) void request('cancel', { token: task.token }).catch(() => {})
  }
  useEffect(() => () => discard(job.current), [])
  const reset = () => {
    pending(false)
    discard(job.current)
    job.current = null
    fail('')
    show(null)
    report(0)
    working(false)
  }
  const stage = async task => {
    pending(true)
    working(true)
    job.current = task
    fail('')
    try {
      if (task.file) await stageFile(request, task, report)
      else await stageRelease(request, task, report)
      if (task.cancelled) return discard(task)
      const data = await request('review', { token: task.token })
      if (!task.cancelled) show(data)
    } catch (e) {
      if (!task.cancelled) {
        if (e.code === 'PACKAGE_INVALID' && task.token) {
          // An expired or rejected transfer cannot be resumed. A network error keeps its prefix.
          await request('cancel', { token: task.token }).catch(() => {})
          task.token = null
          task.offset = 0
          if (task.cancelled) return
          report(0)
        }
        fail(e.message)
      }
    } finally {
      if (!task.cancelled) working(false)
    }
  }
  const accept = async player => {
    working(true)
    fail('')
    try {
      const result = await request(player ? 'import' : 'install', { token: job.current.token, sha256: review.sha256, player })
      job.current = null
      reset()
      toggle(false)
      await done(result)
    } catch (e) {
      fail(e.message)
    } finally {
      working(false)
    }
  }
  const pick = event => {
    const selected = event.target.files[0]
    event.target.value = ''
    if (selected) void stage({ file: selected, offset: 0 })
  }
  return <div className="cs-engine-input">
    {review ? <Review review={review} busy={busy} accept={accept} cancel={reset} /> :
      job.current ? <div>
        {busy && <progress aria-label="File transfer" max="100" value={progress || undefined} />}
        {!busy && <button onClick={() => stage(job.current)}>Retry</button>}
        <button onClick={reset}>Cancel</button>
      </div> : <>
        <input ref={file} type="file" hidden accept={setup ? '.hre' : undefined} onChange={pick} />
        <div>
          <button disabled={locked} onClick={() => file.current.click()}>{setup ? 'Add package' : 'Add package or game'}</button>
          {development && <button disabled={locked} aria-pressed={remote} onClick={() => toggle(!remote)}>GitHub release</button>}
        </div>
        {remote && <>
          <input aria-label="Release URL" placeholder="Release URL (.hre)" onChange={e => setUrl(e.target.value)} value={url} />
          <input aria-label="Publisher SHA-256" placeholder="Publisher SHA-256" onChange={e => setSha(e.target.value)} value={sha} />
          <button disabled={locked || !url || !sha} onClick={() => stage({ url: url.trim(), sha256: sha.trim().toLowerCase() })}>Review</button>
        </>}
      </>}
    {error && <div role="alert">{error}</div>}
  </div>
}
