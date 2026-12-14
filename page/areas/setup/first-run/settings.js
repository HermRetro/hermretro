import { Button, jsx, jsxs, useEffect, useState } from '#sdk'
import { deviceSoftware, useDeviceSetup } from '#areas/setup/device-setup.jsx'
import { ExternalLink, LINKS } from '#shared/ui/links.js'
import { Small } from '#shared/ui/text.jsx'
import { RemoveTools } from '#areas/setup/remove-tools.js'
import { ImageSettings } from './image.js'
import { ProviderPicker } from './providers.jsx'
import { repairable } from './route.js'
import { useStudioSetup } from './use-studio-setup.js'
import { BASE_CSS } from '#shared/styles/base.css.js'
import { FIRST_RUN_CSS } from './first-run.css.js'

export function SetupSettings({ ctx }) {
  const [managing, setManaging] = useState(false)
  const [imaging, setImaging] = useState(false)
  const { state, error, busy, binding, connection, profile, refresh, request, act, removeTools } = useStudioSetup({ ctx })
  useEffect(() => {
    setManaging(false)
    setImaging(false)
  }, [connection, profile])
  const studio = binding.current
  const setup = useDeviceSetup(ctx, { softwareOnly: true, binding, refresh })
  const cli = state?.data?.deps?.device_cli
  const software = deviceSoftware(cli)
  const status = { data: state?.data, refetch: refresh }
  const components = (state?.report?.components ?? []).filter(c => c.detected)
  return jsxs('section', { className: 'cs-maintenance', children: [
    // Settings is outside the studio page, so the classes its steps share come with it.
    jsx('style', { children: BASE_CSS + FIRST_RUN_CSS }),
    jsx('h3', { className: 'cs-rst-head', children: 'Studio maintenance' }),
    error && jsx('p', { role: 'alert', children: error }),
    state?.data && jsx('p', { children: [state.data.plugin?.version && `HermRetro ${state.data.plugin.version}`, ...components.map(c => `${c.label ?? c.id} ${c.detected}`)].filter(Boolean).join(' · ') }),
    jsx(Button, { disabled: busy, onClick: () => void act(async () => {
      if (state?.first.studio_route && state.first.completed) await request('verify')
    }), children: 'Check again' }),
    state?.first.state === 'repair' && jsx(Button, { disabled: busy, onClick: () => void act(() => request('retry_install')), children: 'Repair game tools' }),
    repairable(state?.first) && jsx(Button, { disabled: busy, onClick: () => void act(() => request('repair_profile', {}, 240_000)), children: 'Repair studio profile' }),
    state?.first.completed && state.first.studio_route && jsxs('div', { children: [
      managing ? jsx(ProviderPicker, { ctx, binding: studio, onDone: () => { setManaging(false); void refresh() } }) :
        jsx(Button, { disabled: busy, onClick: () => setManaging(true), children: 'Manage model providers' }),
      jsx(Button, { disabled: busy, onClick: () => setImaging(!imaging), children: 'Manage image generation' }),
      imaging && jsx(ImageSettings, { binding: studio }),
      jsx(RemoveTools, { status, removeTools }),
      jsxs('details', { children: [
        jsx('summary', { children: 'Chromatic' }),
        cli?.state === 'unsupported' ? jsx(Small, { tone: 'warn', children: cli.detail }) :
          jsx(Button, { disabled: busy || !software.missing || setup.pending, onClick: () => void setup.start(),
            children: software.missing ? 'Install device software' : `Device software · ${software.value}` }),
        jsx(ExternalLink, { ctx, href: LINKS.quickstart, children: 'Firmware & activation' }),
        setup.dialog
      ] })
    ] })
  ] })
}
