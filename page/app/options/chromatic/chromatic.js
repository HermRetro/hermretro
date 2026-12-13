import { useHermesSetting } from '#app/options/hermes-setting.js'
import { actionRow } from '#app/options/rows.js'
import { deviceSoftware, useDeviceSetup } from '#app/setup/device-setup.jsx'
import { LINKS } from '#shared/ui/links.js'

function useChromaticRows({ ctx, studio }) {
  const setup = useDeviceSetup(ctx, { options: true, softwareOnly: true })
  const software = deviceSoftware(studio.status?.deps?.device_cli)

  return {
    rows: [
      useHermesSetting({ studio, setting: 'hardware_enabled', label: 'Hardware tools' }),
      actionRow({ id: 'software', label: 'Device software', ...software, run: software.missing && !setup.pending ? () => void setup.start() : null }),
      actionRow({ id: 'firmware', label: 'Firmware & activation', value: 'Open', run: () => void ctx.os.openExternal(LINKS.quickstart) })
    ],
    dialog: setup.dialog
  }
}

export const CHROMATIC_TAB = { id: 'chromatic', label: 'Chromatic', useRows: useChromaticRows }
