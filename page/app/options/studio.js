import { host, jsx, useEffect, useRef } from '#sdk'
import { RESET_CHOICES, typedReset } from '#app/reset/reset-dialog.js'
import { ImageSettings } from '#app/setup/first-run/image.js'
import { bindingCurrent, repairable } from '#app/setup/first-run/route.js'
import { useProviderCatalog } from '#app/setup/first-run/use-provider-catalog.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { REMOVE_TOOLS_QUESTION, useRemoveTools } from '#app/setup/remove-tools.js'
import { useHermesSetting } from './hermes-setting.js'
import { OptionsDialog } from './menu/options-dialog.js'
import { actionRow, choiceRow, infoRow, screenRow } from './rows.js'

const OPEN_PHASES = ['loading', 'choose', 'confirm']

function useNotifyError(error) {
  useEffect(() => {
    if (error) host.notify({ kind: 'error', message: error })
  }, [error])
}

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
      actionRow({ id: 'manage', label: 'Manage in Hermes', gap: true, run: ready ? manage : null }),
      actionRow({ id: 'refresh', label: 'Refresh models', value: busy ? '…' : '', run: ready && !busy ? refresh : null })
    ]
  }
}

const PROVIDERS_SCREEN = { title: 'Providers', useRows: useProvidersRows }

function useImageRows() {
  const setup = useStudioSetup({ checks: false })
  useNotifyError(setup.error)
  return { rows: [], below: jsx(ImageSettings, { binding: setup.binding.current }) }
}

const IMAGES_SCREEN = { title: 'Image generation', useRows: useImageRows }

function TypeReset({ reset }) {
  const go = () => typedReset(reset) && reset.run()

  return jsx(OptionsDialog, {
    title: 'Type reset',
    onCancel: reset.back,
    onSubmit: go,
    actions: [
      { label: 'Cancel', run: reset.back },
      { label: 'Reset', danger: true, disabled: !typedReset(reset), run: go }
    ],
    children: jsx('input', { 'aria-label': 'Type reset', autoComplete: 'off', onChange: event => reset.type(event.target.value), spellCheck: false, value: reset.typed })
  })
}

function useResetRows({ studio, back }) {
  const { reset } = studio
  const latest = useRef(reset)
  const shown = useRef(false)

  latest.current = reset

  useEffect(() => {
    if (reset.phase === 'closed') reset.open()

    return () => OPEN_PHASES.includes(latest.current.phase) && latest.current.close()
  }, [])

  useEffect(() => {
    if (reset.phase !== 'closed') shown.current = true
    else if (shown.current) back()
  }, [reset.phase])

  return {
    rows: [
      ...reset.offered.map(({ id, label }) =>
        choiceRow({
          id,
          label,
          note: reset.forced[id] ?? reset.notes[id],
          choices: RESET_CHOICES,
          current: reset.choices[id],
          choose: value => reset.choose(id, value),
          locked: Boolean(reset.forced[id])
        })
      ),
      actionRow({ id: 'all', label: 'Delete everything', tone: 'danger', gap: true, run: reset.deleteAll }),
      actionRow({ id: 'reset', label: 'Reset', tone: 'danger', run: reset.phase === 'choose' ? reset.confirm : null })
    ],
    dialog: reset.phase === 'confirm' && jsx(TypeReset, { reset })
  }
}

const RESET_SCREEN = { title: 'Reset', useRows: useResetRows }

function RemoveDialog({ removal }) {
  return jsx(OptionsDialog, {
    title: 'Remove downloaded tools',
    onCancel: removal.cancel,
    actions: [
      { label: 'Cancel', run: removal.cancel },
      { label: 'Remove', danger: true, disabled: removal.updating, run: removal.remove }
    ],
    children: jsx('p', { children: REMOVE_TOOLS_QUESTION })
  })
}

function useStudioRows({ studio }) {
  const setup = useStudioSetup({ checks: false })
  const held = useRef(null)
  const removal = useRemoveTools({ status: { refetch: setup.refresh }, removeTools: () => held.current.removeTools() })
  const first = setup.state?.first
  const live = Boolean(first?.completed && first.studio_route)
  const repair = first?.state === 'repair'
  const run = (action, timeout) => () => !setup.busy && void setup.act(() => setup.request(action, {}, timeout))

  useNotifyError(setup.error)

  return {
    rows: [
      useHermesSetting({ studio, setting: 'auto_update', label: 'Auto update' }),
      infoRow({ id: 'version', label: 'Version', value: studio.status?.plugin?.version ?? '' }),
      live && screenRow({ id: 'providers', label: 'Model providers', gap: true, screen: PROVIDERS_SCREEN }),
      live && screenRow({ id: 'images', label: 'Image generation', screen: IMAGES_SCREEN }),
      actionRow({
        id: 'tools',
        label: 'Game tools',
        value: repair ? 'Repair' : first?.completed ? 'Ready' : '',
        tone: repair ? 'warn' : 'good',
        gap: true,
        run: repair ? run('retry_install') : live ? run('verify') : null
      }),
      repairable(first) && actionRow({ id: 'profile', label: 'Studio profile', value: 'Repair', tone: 'warn', run: run('repair_profile', 240_000) }),
      live && actionRow({ id: 'remove', label: 'Remove downloaded tools', run: removal.state === 'idle' ? () => { held.current = setup.hold(); removal.ask() } : null }),
      screenRow({ id: 'reset', label: 'Factory reset', tone: 'danger', gap: true, screen: RESET_SCREEN })
    ],
    dialog: removal.state === 'confirm' && jsx(RemoveDialog, { removal })
  }
}

export const STUDIO_TAB = { id: 'studio', label: 'Studio', useRows: useStudioRows }
