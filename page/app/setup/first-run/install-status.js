import { Codicon, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { formatBytes } from '#app/format.js'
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
  const active = (progress.active ?? []).map(id => ({ id, ...progress.run.components[id]?.activity }))
  const downloads = active.filter(item => item.stage === 'downloading')
  if (downloads.length) {
    const sum = key => downloads.reduce((total, item) => total + (item[key] ?? 0), 0)
    const bytes = sum('bytes')
    const total = downloads.every(item => item.total > 0) ? sum('total') : 0
    const rate = sum('rate')
    return {
      label: 'Downloading ' + downloads.map(item => component[item.id]).join(' + '),
      detail: formatBytes(bytes) + (total ? ' / ' + formatBytes(total) : '') +
        (rate ? ' · ' + formatBytes(rate, { unit: rate < 100000 ? 'KB' : null }) + '/s' : ''),
      percent: total ? Math.min(100, 100 * bytes / total) : null
    }
  }
  const next = active.find(item => item.stage === 'retrying') ?? active[0]
  if (!next) return { label: 'Checking game tools' }
  const stage = stages[next.stage] ?? 'Checking'
  return { label: next.stage === 'python' || next.stage === 'packages' ? stage : stage + ' ' + component[next.id] }
}

function statusLabel(flow, failed, percent, activity) {
  if (flow.state === 'offline') return 'Offline'
  if (flow.state === 'error') return 'Check setup'
  if (flow.retry) {
    if (flow.progress.state === 'cancelled') return 'Paused'
    if (failed || flow.progress.state === 'failed') return 'Install failed'
    return flow.progress.state === 'done' ? 'Repair needed' : 'Paused'
  }
  if (!flow.progress || flow.progress.state === 'done') return 'Verifying'
  if (activity) return activity.label
  return percent === null ? 'Installing' : 'Installing ' + percent + '%'
}

export function InstallStatus({ flow, onBuild }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const ref = useRef(null)
  const { data, progress, retry } = flow
  const failed = Object.keys(component).find(id => componentState(progress, id) === 'failed')
  const activity = installActivity(progress)
  const percent = progress?.run?.staged ? activity?.percent : Number.isFinite(progress?.fraction) ? Math.round(progress.fraction * 100) : null
  const blocked = flow.state === 'error' || flow.state === 'offline'
  const label = statusLabel(flow, failed, percent, activity)
  useEffect(() => {
    if (!open) return undefined
    const close = event => {
      if (!ref.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])
  const act = async fn => {
    setBusy(true)
    setError('')
    try { await fn(); flow.reload() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const action = (text, fn, disabled = false) => jsx('button', { type: 'button', disabled: busy || disabled, onClick: () => void act(fn), children: text }, text)
  const paused = progress?.state === 'cancelled'
  const failure = failed && progress.run.components[failed].error
  const problem = error || flow.error || (retry && (failure || (!paused && progress.error)))
  if (flow.state === 'ready' && onBuild) return jsx('button', { className: 'cs-fr-chip', onClick: onBuild, children: 'Open New Game' })
  return jsxs('div', { className: 'cs-fr-install', ref, onKeyDown: event => {
    if (event.key === 'Escape') { setOpen(false); ref.current?.firstElementChild?.focus() }
  }, children: [
    jsxs('button', { className: 'cs-fr-chip', type: 'button', 'aria-label': label, 'aria-expanded': open, 'data-problem': !!(blocked || retry),
      onClick: () => setOpen(!open), children: [
        jsx(Codicon, { name: blocked || retry ? 'warning' : 'cloud-download', size: 14 }),
        jsx('span', { role: 'status', children: label }),
        jsx(Codicon, { name: open ? 'chevron-up' : 'chevron-down', size: 12 })
      ] }),
    open && jsxs('section', { 'aria-label': 'Game tools', children: [
      activity?.detail && jsx('span', { children: activity.detail }),
      jsx('progress', { max: 100, value: percent ?? undefined, 'aria-label': activity?.label ?? 'Game tools installed' }),
      ...Object.entries(component).map(([id, name]) => {
        const state = componentState(progress, id)
        return jsxs('div', { children: [name, jsx('span', { 'data-state': state, children: (state === 'running' && stages[progress.run?.components?.[id]?.activity?.stage]) || labels[state] })] }, id)
      }),
      problem && jsx('p', { role: 'alert', children: problem }),
      blocked ? jsx('button', { type: 'button', onClick: flow.reload, children: 'Check again' }) : retry
        ? action(failed && !paused ? 'Retry ' + component[failed] : 'Resume install', () => flow.request('retry_install'))
        : progress?.state === 'running' && progress.run_id === data.operation && action('Pause', flow.cancel, !!progress.cancel_requested_at),
      repairable(data) && action('Repair studio profile', () => flow.request('repair_profile', {}, 240_000))
    ] })
  ] })
}
