import { Button, Codicon, host, jsx, jsxs } from '#sdk'
import { AGENT_SETTINGS_HREF } from '#core/ids.js'
import { STEP_SHORT } from './steps.js'

export function RepairBanner({ step }) {
  return jsxs('div', {
    className: 'cs-repair',
    role: 'status',
    children: [
      jsx(Codicon, { name: 'warning', size: 14 }),
      jsx('span', { children: `${STEP_SHORT[step.id]} needs attention: ${step.title.toLowerCase()} again to keep building games.` }),
      jsx(Button, { size: 'sm', variant: 'outline', onClick: () => host.navigate(AGENT_SETTINGS_HREF), children: 'Repair' })
    ]
  })
}
