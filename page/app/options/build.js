import { host, useEffect } from '#sdk'
import { useFlag } from '#core/feature-flags.js'
import { bindingCurrent } from '#core/binding.js'
import { useProviderCatalog, useStudioSetup } from '#areas/setup/index.js'
import { effortLabel, effortLevels, fixedEffort, modelTitle, useNewChatModel, useStartPlan } from '#areas/models/index.js'
import { useHermesSetting } from './hermes-setting.js'
import { actionRow, choiceRow, infoRow, itemRow, screenRow, toggleRow } from './rows.js'

const START = [{ id: false, label: 'Build now' }, { id: true, label: 'Guided' }]

function efforts(caps) {
  const levels = effortLevels(caps).map(([id, label]) => ({ id, label }))

  return [{ id: '', label: effortLabel('') }, ...levels]
}

function useModelRows({ ctx, back }) {
  const { pick, providers, pending, slug, chooseModel } = useNewChatModel(ctx)
  const rows = providers.flatMap(provider =>
    provider.models.map(model => itemRow({
      id: `${provider.slug}:${model}`,
      label: modelTitle(model),
      title: model,
      value: provider.name,
      picked: provider.slug === slug && model === pick.model,
      choose: () => {
        chooseModel(provider, model)
        back()
      }
    }))
  )

  if (!pending && !rows.length) {
    rows.push(screenRow({ id: 'providers', label: 'Model providers', screen: PROVIDERS_SCREEN }))
  }

  return { rows, start: Math.max(0, rows.findIndex(row => row.picked)) }
}

const MODEL_SCREEN = { title: 'Model', useRows: useModelRows }

function useProvidersRows() {
  const setup = useStudioSetup({ checks: false })
  const binding = setup.binding.current
  const ready = binding?.data.completed && binding.data.studio_route && bindingCurrent(binding)
  const { catalog, busy, error, refresh, manage } = useProviderCatalog(ready ? binding : null)
  const failure = setup.error || error
  useEffect(() => {
    if (failure) host.notify({ kind: 'error', message: failure })
  }, [failure])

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

function useBuildRows({ ctx, studio }) {
  const guided = useFlag('guided')
  const [plan, setPlan] = useStartPlan()
  const model = useNewChatModel(ctx)
  const playable = useHermesSetting({ studio, setting: 'live_player', heading: 'After each successful build', label: 'Refresh playable copy' })
  const effort = model.pick.effort ?? ''

  return {
    rows: [
      guided && choiceRow({ id: 'start', heading: 'New games', label: 'First step', choices: START, current: plan, choose: setPlan }),
      screenRow({ id: 'model', heading: 'AI models', label: 'New chat model', value: model.pick.model ? modelTitle(model.pick.model) : 'Choose model', screen: MODEL_SCREEN }),
      model.effortOpen && !fixedEffort(model.caps) && choiceRow({ id: 'effort', label: 'Reasoning effort', choices: efforts(model.caps), current: effort, choose: next => model.change({ effort: next }) }),
      model.fastOffered && toggleRow({ id: 'fast', label: 'Fast mode', on: model.pick.fast === true, set: fast => model.change({ fast }) }),
      screenRow({ id: 'providers', label: 'Model providers', value: model.connected == null ? '' : `${model.connected} connected`, screen: PROVIDERS_SCREEN }),
      playable
    ]
  }
}

export const BUILD_TAB = { id: 'build', label: 'Build', useRows: useBuildRows }
