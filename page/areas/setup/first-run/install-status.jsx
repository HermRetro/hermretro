import { useState } from '#sdk'
import { formatBytes } from '#core/format.js'
import { repairable } from './route.js'

export const component = { gbdk: 'GBDK', cli: 'GB Studio', uv: 'uv', emulator: 'Python and PyBoy' }
const labels = { done: 'Ready', running: 'Installing', pending: 'Waiting', paused: 'Paused', blocked: 'Blocked', failed: 'Failed' }

// A paused run can include an earlier failed tool and its blocked dependents.
function componentState(progress, id) {
  if (progress?.play_only && ['gbdk', 'cli'].includes(id)) return 'done'
  if (progress?.state === 'done') return 'done'
  const part = progress?.run?.components?.[id]
  if (part?.status === 'blocked') return 'blocked'
  if (part?.status === 'not-run') return 'pending'
  const state = part?.state ?? (id === progress?.current ? 'running' : 'pending')
  if (progress?.state === 'cancelled' && (part?.status === 'cancelled' || state === 'running')) return 'paused'
  return state
}

const stages = {
  preparing: 'Preparing', extracting: 'Extracting', retrying: 'Retrying', verifying: 'Verifying',
  downloading: 'Downloading', python: 'Installing Python', packages: 'Installing playtesting tools'
}

export function installActivity(progress) {
  if (!progress?.run?.staged || progress.state !== 'running') return null
  const active = (progress.active ?? []).map(id => ({ id, ...progress.run.components?.[id]?.activity }))
  const downloads = active.filter(item => item.stage === 'downloading')
  if (downloads.length) {
    const sum = key => downloads.reduce((total, item) => total + (item[key] ?? 0), 0)
    const bytes = sum('bytes')
    const total = downloads.every(item => item.total > 0) ? sum('total') : 0
    const rate = sum('rate')
    return {
      label: 'Downloading ' + downloads.map(item => component[item.id] ?? 'game tools').join(' + '),
      detail: formatBytes(bytes) + (total ? ' / ' + formatBytes(total) : '') +
        (rate ? ' · ' + formatBytes(rate, { unit: rate < 100000 ? 'KB' : null }) + '/s' : ''),
      percent: total ? Math.min(100, 100 * bytes / total) : null
    }
  }
  const next = active.find(item => item.stage === 'retrying') ?? active[0]
  if (!next) return { label: 'Checking game tools' }
  const stage = stages[next.stage] ?? 'Checking'
  return { label: next.stage === 'python' || next.stage === 'packages' ? stage : stage + ' ' + (component[next.id] ?? 'game tools') }
}

export function installPercent(progress, activity) {
  const value = progress?.run?.staged ? activity?.percent : Number.isFinite(progress?.fraction) ? Math.round(progress.fraction * 100) : null
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : null
}

export function installStopped(progress) {
  if (progress?.state === 'cancelled') return 'Paused'
  if (progress?.state === 'failed') return 'Install failed'
  if (progress?.state === 'interrupted') return 'Install interrupted'
  if (progress?.cancel_requested_at && progress.state === 'running') return 'Pausing…'
  return null
}

function statusLabel(flow, failed, percent, activity) {
  if (flow.state === 'offline') return 'Offline'
  if (flow.state === 'error' || flow.error || flow.failedCheck) return 'Check setup'
  const stopped = installStopped(flow.progress)
  if (stopped) return stopped
  if (flow.retry) {
    if (failed || flow.progress.state === 'failed') return 'Install failed'
    return flow.progress.state === 'done' ? 'Repair needed' : 'Paused'
  }
  if (flow.progress?.state === 'done' && flow.data?.provider_decision === 'pending') return 'Tools ready'
  if (!flow.progress && flow.state === 'profile') return 'Preparing'
  if (!flow.progress && flow.state === 'installing') return 'Checking tools'
  if (!flow.progress || flow.progress.state === 'done') return 'Verifying'
  if (activity) return activity.label
  return percent === null ? 'Installing' : 'Installing ' + percent + '%'
}

export function InstallStatus({ flow }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const { data, progress, retry } = flow
  const failed = Object.keys(component).find(id => componentState(progress, id) === 'failed')
  const activity = installActivity(progress)
  const percent = installPercent(progress, activity)
  const paused = progress?.state === 'cancelled'
  const blocked = !retry && !!installStopped(progress) && progress.state !== 'running'
  const problem = error || flow.error || flow.failedCheck?.message || ((retry || blocked) && !paused && (progress.run?.components?.[failed]?.error || progress.error))
  const act = async (fn, reload = true) => {
    setBusy(true)
    setError('')
    try { await fn(); if (reload) flow.reload() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const running = progress?.state === 'running'
  return <section aria-label="Game tools" className="cs-fr-install">
    <div className="cs-fr-between">
      <span role="status">{statusLabel(flow, failed, percent, activity)}</span>
      {flow.error || flow.failedCheck || blocked ? <button onClick={flow.reload}>Check again</button> :
        retry ? <button disabled={busy} onClick={() => act(() => flow.request('retry_install'))}>
          {failed && !paused ? 'Retry ' + component[failed] : 'Resume install'}</button> :
        running && progress.run_id === data.operation && <button disabled={busy || !!progress.cancel_requested_at}
          onClick={() => act(flow.cancel, false)}>Pause</button>}
    </div>
    {running && <progress max="100" value={percent ?? undefined} aria-label={activity?.label ?? 'Game tools installed'} />}
    {activity?.detail && <span>{activity.detail}</span>}
    {problem && <div role="alert">{problem}</div>}
    {progress && progress.state !== 'done' && <details className="cs-fr-parts">
      <summary>Installation details</summary>
      {Object.entries(component).map(([id, name]) => {
        const state = componentState(progress, id)
        return <div key={id}>{name}<span data-state={state}>{(state === 'running' && stages[progress.run?.components?.[id]?.activity?.stage]) || labels[state]}</span></div>
      })}
    </details>}
    {repairable(data) && flow.error && <button disabled={busy} onClick={() => act(() => flow.request('repair_profile', {}, 240_000))}>
      Repair studio profile</button>}
  </section>
}
