import { jsx, jsxs } from '#sdk'
import { FIRST_RUN_CSS } from '#app/setup/first-run/first-run.css.js'
import { ProviderPicker } from '#app/setup/first-run/providers.jsx'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { useNotifyError } from './notify-error.js'

function useProvidersRows({ ctx, back }) {
  const setup = useStudioSetup({ checks: false })
  const first = setup.state?.first
  useNotifyError(setup.error)
  return {
    rows: [],
    below: first?.completed && first.studio_route && jsxs('div', { children: [
      jsx('style', { children: FIRST_RUN_CSS }),
      jsx(ProviderPicker, { ctx, binding: setup.binding.current, onDone: back }, first.session)
    ] })
  }
}

export const PROVIDERS_SCREEN = { title: 'Providers', useRows: useProvidersRows }
