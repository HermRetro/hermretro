import { host, jsx, useEffect, useRef } from '#sdk'
import { EngineManager, ImageSettings, REMOVE_TOOLS_QUESTION, repairable, useRemoveTools, useStudioSetup } from '#areas/setup/index.js'
import { BackgroundPreview } from '#app/background-layer.js'
import { LOOKS, useLook } from '#app/look.js'
import { RESET_CHOICES, typedReset } from '#app/reset/reset-dialog.js'
import { OptionsDialog } from '#shared/ui/options-dialog.js'
import { useHermesSetting } from './hermes-setting.js'
import { actionRow, choiceRow, infoRow, screenRow } from './rows.js'

const OPEN_PHASES = ['loading', 'choose', 'confirm']

function useNotifyError(error) {
  useEffect(() => {
    if (error) host.notify({ kind: 'error', message: error })
  }, [error])
}

function useImageRows() {
  const setup = useStudioSetup({ checks: false })
  useNotifyError(setup.error)
  return { rows: [], below: jsx(ImageSettings, { binding: setup.binding.current }) }
}

const IMAGES_SCREEN = { title: 'Image generation', useRows: useImageRows }

export const ENGINES_SCREEN = {
  title: 'Engines',
  useRows: ({ studio }) => ({ rows: [], below: jsx(EngineManager, { refresh: studio.refreshEngines }) })
}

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

function useToolsRows({ studio }) {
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
      actionRow({
        id: 'tools',
        label: 'Game tools',
        value: repair ? 'Repair' : first?.completed ? 'Ready' : '',
        tone: repair ? 'warn' : 'good',
        heading: 'Installation',
        run: repair ? run('retry_install') : live ? run('verify') : null
      }),
      repairable(first) && actionRow({ id: 'profile', label: 'Studio profile', value: 'Repair', tone: 'warn', run: run('repair_profile', 240_000) }),
      live && actionRow({ id: 'remove', heading: 'Removal & reset', label: 'Remove downloaded tools', tone: 'danger', run: removal.state === 'idle' ? () => { held.current = setup.hold(); removal.ask() } : null }),
      screenRow({ id: 'reset', label: 'Factory reset', tone: 'danger', screen: RESET_SCREEN })
    ],
    dialog: removal.state === 'confirm' && jsx(RemoveDialog, { removal })
  }
}

const TOOLS_SCREEN = { title: 'Tools & reset', useRows: useToolsRows }

function useStudioRows({ ctx, studio }) {
  const [look, choose] = useLook(ctx)
  const images = useHermesSetting({ studio, setting: 'image_generation', heading: 'AI artwork', label: 'Allow image generation' })
  const preview = jsx('div', {
    className: look === 'blank' ? 'cs-opt-preview blank' : 'cs-opt-preview',
    children: look !== 'blank' && jsx(BackgroundPreview, { id: look }, look)
  })

  return {
    rows: [
      choiceRow({ id: 'background', heading: 'Appearance', label: 'Background', choices: LOOKS, current: look, choose, preview }),
      images,
      studio.status?.engine_management && screenRow({ id: 'engines', label: 'Engines', screen: ENGINES_SCREEN }),
      studio.status?.image_generation && screenRow({ id: 'images', label: 'Image provider & model', screen: IMAGES_SCREEN }),
      infoRow({ id: 'version', heading: 'Installation', label: 'Studio version', value: studio.status?.plugin?.version ?? '' }),
      screenRow({ id: 'tools', label: 'Tools & reset', screen: TOOLS_SCREEN })
    ]
  }
}

export const STUDIO_TAB = { id: 'studio', label: 'Studio', useRows: useStudioRows }
