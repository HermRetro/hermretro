import { Codicon, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { repairable } from './route.js'

export const component = { gbdk: 'GBDK', cli: 'GB Studio', uv: 'uv', emulator: 'Python and PyBoy' }
const labels = { done: 'Ready', running: 'Installing', pending: 'Waiting', failed: 'Failed' }

function statusLabel(flow, failed, percent) {
  if (flow.state === 'offline') return 'Offline'
  if (flow.state === 'error') return 'Check setup'
  if (flow.retry) {
    if (failed || flow.progress.state === 'failed') return 'Install failed'
    return flow.progress.state === 'done' ? 'Repair needed' : 'Paused'
  }
  if (!flow.progress || flow.progress.state === 'done') return 'Verifying'
  return percent === null ? 'Installing' : 'Installing ' + percent + '%'
}

export function InstallStatus({ flow, onBuild }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const ref = useRef(null)
  const { data, progress, retry } = flow
  const parts = progress?.run?.components ?? {}
  const failed = Object.keys(component).find(id => parts[id]?.state === 'failed')
  const done = progress?.state === 'done'
  const percent = Number.isFinite(progress?.fraction) ? Math.round(progress.fraction * 100) : null
  const blocked = flow.state === 'error' || flow.state === 'offline'
  const label = statusLabel(flow, failed, percent)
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
  const problem = error || flow.error || (retry && (parts[failed]?.error || progress.error))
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
      jsx('progress', { max: 100, value: percent ?? undefined, 'aria-label': 'Game tools installed' }),
      ...Object.entries(component).map(([id, name]) => {
        const state = done ? 'done' : parts[id]?.state ?? (id === progress?.current ? 'running' : 'pending')
        return jsxs('div', { children: [name, jsx('span', { 'data-state': state, children: labels[state] })] }, id)
      }),
      problem && jsx('p', { role: 'alert', children: problem }),
      blocked ? jsx('button', { type: 'button', onClick: flow.reload, children: 'Check again' }) : retry
        ? action(failed ? 'Retry ' + component[failed] : 'Resume install', () => flow.request('retry_install'))
        : progress?.state === 'running' && progress.run_id === data.operation && action('Pause', flow.cancel, !!progress.cancel_requested_at),
      repairable(data) && action('Repair studio profile', () => flow.request('repair_profile', {}, 240_000))
    ] })
  ] })
}
