import { useNewChatModel } from '#app/models/default.js'
import { effortLabel, effortLevels, fixedEffort, modelTitle } from '#app/models/names.js'
import { useStartPlan } from '#app/models/start-plan.js'
import { useHermesSetting } from './hermes-setting.js'
import { choiceRow, infoRow, itemRow, screenRow, toggleRow } from './rows.js'

const START = [{ id: false, label: 'Build it' }, { id: true, label: 'Plan first' }]

function efforts(caps) {
  const levels = fixedEffort(caps) ? [] : effortLevels(caps).map(([id, label]) => ({ id, label }))

  return [{ id: '', label: effortLabel('') }, ...levels]
}

function useModelRows({ ctx, back }) {
  const { pick, providers, slug, chooseModel } = useNewChatModel(ctx)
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

  return { rows, start: Math.max(0, rows.findIndex(row => row.picked)) }
}

const MODEL_SCREEN = { title: 'Model', useRows: useModelRows }

function useGameRows({ ctx, studio }) {
  const [plan, setPlan] = useStartPlan()
  const model = useNewChatModel(ctx)
  const playable = useHermesSetting({ studio, setting: 'live_player', label: 'Playable copy', gap: true })
  const effort = model.pick.effort ?? ''

  return {
    rows: [
      choiceRow({ id: 'start', label: 'Start with', choices: START, current: plan, choose: setPlan }),
      screenRow({ id: 'model', label: 'Model', value: model.pick.model ? modelTitle(model.pick.model) : '', screen: MODEL_SCREEN }),
      model.effortOpen
        ? choiceRow({ id: 'effort', label: 'Effort', choices: efforts(model.caps), current: effort, choose: next => model.change({ effort: next }) })
        : infoRow({ id: 'effort', label: 'Effort' }),
      model.fastOffered && toggleRow({ id: 'fast', label: 'Fast', on: model.pick.fast === true, set: fast => model.change({ fast }) }),
      playable
    ]
  }
}

export const GAME_TAB = { id: 'game', label: 'Game', useRows: useGameRows }
