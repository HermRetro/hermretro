import { jsx, jsxs, useEffect, useState } from '#sdk'
import { Background } from '#core/background.js'
import { formatBytes } from '#core/format.js'
import cartridge from '#shared/art/setup-cartridge.png'
import { InstallStatus } from './install-status.js'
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

function ProfileProgress() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 1000)
    return () => clearInterval(timer)
  }, [])
  return jsxs('h2', { children: [
    jsx('span', { role: 'status', children: message.profile }),
    seconds >= 5 && jsx('span', { role: 'timer', children: ' ' + seconds + 's' })
  ] })
}

function Welcome({ manifest, blocker, begin, busy }) {
  return jsxs('div', { className: 'cs-fr-intro', children: [
    ...steps.map(([title, detail]) => jsxs('section', { children: [jsx('h2', { children: title }), jsx('p', { children: detail })] }, title)),
    jsxs('div', { className: 'cs-fr-spec', children: [
      blocker ? jsx('span', { role: 'alert', children: blocker.error }) : manifest && jsx('span', { children: `${formatBytes(manifest.bytes, { approx: true })} download · ${formatBytes(manifest.disk_bytes, { approx: true })} on disk` }),
      jsx('button', { className: 'cs-fr-primary', disabled: busy || !!blocker, title: blocker?.error, onClick: begin, children: busy ? 'Starting setup…' : 'Setup HermRetro' })
    ] })
  ] })
}

// During profile creation the composer accepts a draft but has no send or upload action.
export function SetupControls({ flow, ctx, renderPicker }) {
  return jsxs('div', { className: 'cs-fr-controls', children: [
    flow.state === 'profile' && jsx(ProfileProgress, {}),
    flow.state === 'installing' && jsx(ProviderPicker, {
      ctx, renderPicker, request: flow.request, selectModel: flow.selectModel, binding: flow.binding, onDone: flow.reload
    }, flow.data.session),
    flow.error && jsxs('div', { className: 'cs-fr-issue', children: [
      jsx('span', { role: 'alert', children: flow.error }),
      jsx('button', { type: 'button', onClick: flow.reload, children: 'Check again' })
    ] })
  ] })
}

export function FirstRunScreen({ flow, ctx }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const act = async fn => {
    if (busy) return
    setBusy(true)
    setError('')
    try { await fn(); flow.reload() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const { state, data } = flow
  if (state === 'checking') {
    return jsx('main', { className: 'cs-fr', 'data-scene': state, children: jsx(Working, { quiet: true, children: message.checking }) })
  }
  const installing = state === 'installing'
  return jsxs('main', { className: 'cs-fr cs-b-attract', 'data-scene': state, children: [
    jsx(Background, { id: 'platformer' }),
    jsxs('div', { className: 'cs-fr-welcome', children: [
      jsx('img', { src: cartridge, alt: '', className: 'cs-fr-cart' }),
      jsxs('h1', { className: 'cs-fr-title cs-word cs-title', children: [state === 'welcome' ? 'Herm' : 'Setup Herm', jsx('span', { className: 'cs-accent', children: 'Retro' })] }),
      jsxs('div', { className: 'cs-fr-panel', children: [
        state === 'welcome' ? jsx(Welcome, { manifest: data.manifest, blocker: data.blocker, busy, begin: () => act(() => flow.request('begin')) }) :
        state === 'legacy' ? jsx(LegacyGateway, { binding: flow.binding, reload: flow.reload }) :
        installing && data.provider_decision === 'pending' ? jsx(ProviderPicker, { ctx, request: flow.request, selectModel: flow.selectModel, binding: flow.binding, onDone: flow.reload }, data.session) :
        jsxs('section', { className: 'cs-fr-state', children: [
          state === 'profile' ? jsx(ProfileProgress, {}) : jsx('h2', { role: 'status', children: message[state] ?? (installing ? 'Game tools' : 'Setup unavailable') }),
          !flow.progress && repairable(data) && jsx('button', { disabled: busy, onClick: () => act(() => flow.request('repair_profile', {}, 240_000)), children: busy ? 'Repairing…' : 'Repair studio profile' }),
          state === 'conflict' && data.adoptable && jsx('button', { disabled: busy, onClick: () => act(flow.adopt), children: busy ? 'Connecting…' : 'Use this profile' }),
          ['error', 'offline', 'conflict'].includes(state) && jsx('button', { onClick: flow.reload, children: 'Check again' })
        ] }),
        (error || (!flow.progress && flow.error)) && jsx('p', { role: 'alert', children: error || flow.error }),
        flow.progress && jsx(InstallStatus, { flow, inline: true }, data.operation)
      ] })
    ] })
  ] })
}
