import { actionRow, infoRow } from '#app/options/rows.js'
import { bindingCurrent } from '#app/setup/first-run/route.js'
import { useProviderCatalog } from '#app/setup/first-run/use-provider-catalog.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { useNotifyError } from './notify-error.js'

function useProvidersRows() {
  const setup = useStudioSetup({ checks: false })
  const binding = setup.binding.current
  const ready = binding?.data.completed && binding.data.studio_route && bindingCurrent(binding)
  const { catalog, busy, error, refresh, manage } = useProviderCatalog(ready ? binding : null)
  useNotifyError(setup.error || error)

  const providers = ready ? catalog?.providers ?? [] : []
  const rows = providers.filter(provider => provider?.authenticated).map(provider => infoRow({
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
        run: ready ? manage : null
      }),
      actionRow({
        id: 'refresh', label: 'Refresh models', value: busy ? '…' : '',
        run: ready && !busy ? refresh : null
      })
    ]
  }
}

export const PROVIDERS_SCREEN = { title: 'Providers', useRows: useProvidersRows }
