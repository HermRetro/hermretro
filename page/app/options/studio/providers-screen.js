import { host, useEffect, useQueryClient, useRef, useState } from '#sdk'
import { ID, providerSettings } from '#app/ids.js'
import { useModelReturn } from '#app/models/options.js'
import { actionRow, infoRow } from '#app/options/rows.js'
import { ambientConnection } from '#app/routing.js'
import { bindingCurrent, studioModels } from '#app/setup/first-run/route.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { useNotifyError } from './notify-error.js'

function useProvidersRows() {
  const setup = useStudioSetup({ checks: false })
  const binding = setup.binding.current
  const ready = binding?.data.completed && binding.data.studio_route && bindingCurrent(binding)
  const connection = binding?.route?.connectionId ?? ambientConnection()
  const client = useQueryClient()
  const cycle = useRef(0)
  const [providers, setProviders] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useNotifyError(setup.error || error)

  const load = async refresh => {
    const read = ++cycle.current
    setBusy(true)
    setError('')
    try {
      const catalog = await studioModels(binding.data.session, refresh)
      if (read !== cycle.current || !bindingCurrent(binding)) return
      setProviders(catalog.providers.filter(provider => provider?.authenticated))
      if (refresh) void client.invalidateQueries({ queryKey: [ID, 'models', connection] })
    } catch (err) {
      if (read === cycle.current) {
        setProviders([])
        setError(err.message)
      }
    } finally {
      if (read === cycle.current) setBusy(false)
    }
  }

  useEffect(() => {
    if (ready) void load(false)
    return () => { cycle.current++ }
  }, [binding, ready])
  useModelReturn(ready && !busy, () => load(false))

  const rows = (ready ? providers : []).map(provider => infoRow({
    id: `provider:${provider.slug}`, label: provider.name || provider.slug, value: 'Connected', tone: 'good'
  }))
  if (!rows.length) {
    const unavailable = error || setup.error || (binding && !ready)
    const value = unavailable ? 'Unavailable' : busy || !ready ? '…' : 'None'
    rows.push(infoRow({ id: 'providers', label: 'Connected providers', value }))
  }
  return {
    start: rows.length,
    rows: [
      ...rows,
      actionRow({
        id: 'manage', label: 'Manage in Hermes', gap: true,
        run: ready ? () => host.navigate(providerSettings('accounts', undefined, connection)) : null
      }),
      actionRow({
        id: 'refresh', label: 'Refresh models', value: busy ? '…' : '',
        run: ready && !busy ? () => load(true) : null
      })
    ]
  }
}

export const PROVIDERS_SCREEN = { title: 'Providers', useRows: useProvidersRows }
