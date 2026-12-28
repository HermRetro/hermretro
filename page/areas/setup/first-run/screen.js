import { jsx, jsxs, useState, useValue } from '#sdk'
import { newGameDraft } from '#areas/models/index.js'
import { stored } from '#shared/storage.js'
import { useFlag } from '#core/feature-flags.js'
import { Background } from '#core/background.js'
import { formatBytes } from '#core/format.js'
import cartridge from '#shared/art/setup-cartridge.png'
import wordmark from '#shared/art/setup-wordmark.png'
import { component, installActivity } from './install-status.js'
import { LegacyGateway } from './legacy-gateway.js'
import { repairable } from './route.js'
import { ProviderPicker } from './providers.jsx'
import { Working } from '#shared/ui/working.js'

const steps = [
  ['Studio profile', 'Create the hermretro profile in Hermes with its game-making skills.'],
  ['Game tools', 'GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for playtesting.'],
]
const message = {
  profile: 'Preparing the studio profile…', checking: 'Checking HermRetro…', connect: 'Connecting to the studio…',
  offline: 'Reconnect to Hermes to continue.', conflict: 'A different profile already uses the name hermretro.',
  repair_profile: 'The HermRetro studio profile needs repair.'
}

function Welcome({ manifest, blocker, begin, busy }) {
  return jsxs('div', { className: 'cs-fr-intro', children: [
    ...steps.map(([title, detail]) => jsxs('section', { children: [jsx('h2', { children: title }), jsx('p', { children: detail })] }, title)),
    jsxs('div', { className: 'cs-fr-spec', children: [
      blocker ? jsx('span', { role: 'alert', children: blocker.error }) : manifest && jsx('span', { children: `${formatBytes(manifest.bytes, { approx: true })} download · ${formatBytes(manifest.disk_bytes, { approx: true })} on disk` }),
      jsx('button', { className: 'cs-fr-primary', disabled: busy || !!blocker, onClick: begin, children: 'Setup HermRetro' })
    ] })
  ] })
}

// Use the New Game draft itself. No chat, upload or submit handler exists here.
function SetupIdea({ ctx }) {
  const guided = useFlag('guided')
  const draft = newGameDraft(ctx)
  const { idea, plan } = useValue(draft.value)
  return jsxs('div', { className: 'cs-fr-idea', children: [
    jsxs('label', { children: [
      'Your game idea',
      jsx('textarea', { value: idea, rows: 5, onChange: event => draft.edit({ idea: event.target.value }),
        onKeyDown: event => event.stopPropagation() })
    ] }),
    guided && jsx('div', { className: 'cs-fr-modes', role: 'group', 'aria-label': 'How to start',
      children: ['Build it', 'Guided'].map((title, index) => jsx('button', {
        type: 'button', 'aria-pressed': plan === (index === 1), onClick: () => draft.edit({ plan: index === 1 }), children: title
      }, title)) })
  ] })
}

export function FirstRunScreen({ flow, ctx }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const act = async (fn, reload = true) => {
    if (busy) return
    setBusy(true)
    setError('')
    try { await fn(); if (reload) flow.reload() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const { state, data, progress } = flow
  const activity = installActivity(progress)
  const percent = progress?.run?.staged ? activity?.percent ?? null : Number.isFinite(progress?.fraction) ? Math.round(progress.fraction * 100) : null
  const parts = progress?.active?.length ? progress.active : progress?.current ? [progress.current] : []
  const installing = state === 'installing'
  // Leave an unscoped draft untouched until ownership is confirmed and it can be migrated.
  const drafting = ctx.workspace && !data?.completed && data?.provider_decision === 'pending' &&
    (data.profile_state === 'owned' || (data.prepare_tools && stored(ctx, 'buildNewGame') == null))
  if (state === 'checking') {
    return jsx('main', { className: 'cs-fr', 'data-scene': state, children: jsx(Working, { quiet: true, children: message.checking }) })
  }
  return jsxs('main', { className: 'cs-fr', 'data-scene': state,
    style: installing && percent !== null ? { '--cs-fr-veil': String(1 - .28 * Math.min(100, Math.max(0, percent)) / 100) } : undefined, children: [
    jsx(Background, { id: 'platformer' }),
    jsxs('div', {
      className: 'cs-fr-manual', children: [
        jsxs('h1', { className: 'cs-fr-title', children: ['Setup ', jsx('span', { role: 'img', 'aria-label': 'HermRetro', style: { maskImage: `url("${wordmark}")` } })] }),
        jsxs('div', { className: 'cs-fr-columns', children: [
          drafting ? jsx(SetupIdea, { ctx }, ctx.workspace) : jsx('img', { src: cartridge, alt: '', className: 'cs-fr-cart' }),
          state === 'welcome' ? jsx(Welcome, { manifest: data.manifest, blocker: data.blocker, busy, begin: () => act(() => flow.request('begin')) }) :
          state === 'legacy' ? jsx(LegacyGateway, { binding: flow.binding, reload: flow.reload }) :
          installing && data.provider_decision === 'pending' ? jsx(ProviderPicker, { ctx, request: flow.request, selectModel: flow.selectModel, binding: flow.binding, onDone: flow.reload }, data.session) :
          jsxs('section', { className: 'cs-fr-state', children: [
            jsx('h2', { role: 'status', children: message[state] ?? (installing ? 'Game tools' : 'Setup unavailable') }),
            (state === 'error' || error) && jsx('p', { role: 'alert', children: error || flow.error }),
            installing && !flow.retry && jsx('p', { children: progress?.state === 'done' ? 'Verifying your studio…' : 'Preparing your game tools…' }),
            repairable(data) && jsx('button', { disabled: busy, onClick: () => act(() => flow.request('repair_profile', {}, 240_000)), children: 'Repair studio profile' }),
            state === 'conflict' && data.adoptable && jsx('button', { disabled: busy, onClick: () => act(flow.adopt), children: 'Use this profile' }),
            ['error', 'offline', 'conflict'].includes(state) && jsx('button', { onClick: flow.reload, children: 'Check again' })
          ] })
        ] }),
        error && state !== 'error' && jsx('p', { role: 'alert', children: error }),
        installing && flow.error && jsxs('footer', { className: 'cs-fr-progress', children: [
          jsx('div', { role: 'alert', children: flow.error }),
          jsx('button', { type: 'button', onClick: flow.reload, children: 'Check again' })
        ] }),
        (installing || state === 'profile') && progress && jsxs('footer', { className: 'cs-fr-progress', children: [
          jsxs('div', { children: [
            jsx('span', { role: 'status', children: progress.state === 'cancelled' ? 'Paused' : flow.retry || progress.state === 'failed' || progress.state === 'interrupted' ? progress.error || 'Installation paused' : activity ? activity.label : parts.length ? `Installing ${parts.map(id => component[id] ?? id).join(' + ')}` : progress.state === 'done' ? 'Game tools installed' : 'Installing game tools' }),
            jsx('b', { children: activity?.detail ?? (percent === null ? '' : `${percent}%`) }),
            jsx('progress', { max: 100, value: percent ?? undefined, 'aria-label': activity?.label ?? 'Game tools installed' })
          ] }),
          flow.retry ? jsx('button', { disabled: busy, onClick: () => act(() => flow.request('retry_install')), children: 'Resume install' }) :
          progress.state === 'running' && progress.run_id === data.operation && jsx('button', { disabled: busy || !!progress.cancel_requested_at, onClick: () => act(flow.cancel, false), children: 'Pause' })
        ] })
      ] })
  ] })
}
