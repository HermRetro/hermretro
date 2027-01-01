// The new Desktop page may load before its gateway has activated the files on disk.
import { host, jsx, jsxs, useState } from '#sdk'
import { bindingCurrent, requestAt } from '#core/binding.js'
import { PLUGINS_HREF, STUDIO_PROFILE } from '#core/ids.js'
import { RPC_INSTALL } from '#core/rpc.js'
import { routeProfile } from '#core/routing.js'
import { installBlock } from '#areas/setup/install/use-install.js'
import { busyChats, busySentence, runReload } from '#areas/update/index.js'
import { RESTART_TO_LOAD } from './route.js'

async function activate(binding) {
  const { status } = binding.data
  const profile = routeProfile(binding.route) ?? binding.owner.profile
  if (status.profile?.studio?.exists && !status.profile?.is_studio && profile !== STUDIO_PROFILE) {
    throw new Error('Reconnect the hermretro profile before loading the update.')
  }
  const route = binding.activationRoute
  if (!route) throw new Error(RESTART_TO_LOAD)
  const studio = { profile, route, owner: binding.owner }
  const result = await runReload({ install: null, studio, busy: () => busyChats(studio),
    loadedNow: () => {
      if (!bindingCurrent(binding)) throw new Error('The studio connection changed.')
    },
    confirmInstallIdle: async () => {
      const data = await requestAt({ ...binding, route }, RPC_INSTALL, { action: 'status' })
      return installBlock(data)
    }
  })
  if (result.kind === 'busy') throw new Error(busySentence(result.chats, 'reload'))
  if (result.kind === 'failed') throw new Error(result.error)
  if (result.kind === 'restart') throw new Error(RESTART_TO_LOAD)
}

export function LegacyGateway({ binding, reload }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const load = async () => {
    setBusy(true)
    try {
      await activate(binding)
      if (bindingCurrent(binding)) reload()
    } catch (err) {
      if (bindingCurrent(binding)) setError(err.message)
    } finally { setBusy(false) }
  }
  return jsxs('section', { className: 'cs-fr-state', children: [
    jsx('h2', { children: 'Load the current HermRetro plugin' }),
    error && jsx('p', { role: 'alert', children: error }),
    binding?.data.status.restart_needed && jsx('button', { disabled: busy, title: busy ? 'Loading updated plugin…' : undefined, onClick: load, children: 'Load updated plugin' }),
    jsx('button', { disabled: busy, title: busy ? 'Loading updated plugin…' : undefined, onClick: () => host.navigate(PLUGINS_HREF), children: 'Open plugin settings' }),
    jsx('button', { disabled: busy, title: busy ? 'Loading updated plugin…' : undefined, onClick: reload, children: 'Check again' })
  ] })
}
