import { Button, Codicon, jsx, jsxs, useEffect, useState, useValue } from '#sdk'
import { RPC_BENCHMARK_RUN_START } from '#core/rpc.js'
import { useStoreChange } from '#pages/benchmark/use-store-change.js'
import { useCatalog } from './catalog.js'
import { draftFor } from './draft.js'
import { MADE_IN } from '#pages/benchmark/numbers.js'
import { BRIEFS } from './briefs.js'
import { ChoiceMenu, EffortMenu } from './menus.js'
import { ModelsBox } from './models-box.js'
import { PromptBox } from './prompt-box.js'

function RunBox({ state, draft, change, runs, trial, brief }) {
  const saved = state.prompts.find(prompt => prompt.id === draft.prompt && prompt.text === draft.text)

  const run = async () => {
    // What makes two starts the same batch: the words, lineup, mode and effort. The saved prompt's name
    // is only what the batch is called: saving the words under a name meanwhile does not make a retry a new batch.
    const mode = trial ? { trial: true } : {}
    const asked = { ...mode, text: draft.text, models: draft.models, effort: draft.effort }
    const answer = await change.ask(RPC_BENCHMARK_RUN_START, {
      ...mode,
      request: runs.requestFor(JSON.stringify(asked)),
      prompt: { name: saved?.name ?? (trial ? brief : null), text: draft.text },
      models: draft.models,
      effort: draft.effort
    })

    if (answer) {
      runs.started(answer.batch)
    } else {
      runs.refresh() // a start refused because a batch already runs finds that batch
    }
  }

  return jsxs(Button, {
    disabled: change.busy || runs.running || !runs.ready || !draft.text.trim() || !draft.models.length,
    onClick: run,
    children: [jsx(Codicon, { name: 'play', size: 13 }), trial ? `Run ${draft.models.length * Object.keys(MADE_IN).length} chats` : 'Run']
  })
}

export function Setup({ ctx, target, state, reread, show, runs }) {
  const kept = draftFor(target.key, state)
  const draft = useValue(kept)
  const [trial, setTrial] = useState(false)
  const brief = BRIEFS.find(([, text]) => text === draft.text)?.[0] ?? null
  const catalog = useCatalog(target)
  const starting = useStoreChange({ call: target.call, reread, store: state.store })

  // Every render: the app's profile can change under a page that stays, and the earlier call is then refused.
  useEffect(() => kept.reach(target.call, reread))
  useEffect(() => kept.answered(state.setup, state.asked), [kept, state.setup, state.asked])
  useEffect(() => () => kept.flush(), [kept])

  return [
    jsxs('div', {
      className: 'cs-bm-box',
      children: [
        jsx(PromptBox, { call: target.call, draft, kept, reread, show, state }, 'prompt'),
        jsxs('div', {
          className: 'cs-bm-foot',
          children: [
            jsx(ModelsBox, { call: target.call, catalog, ctx, draft, kept, reread, show, state, target }, 'models'),
            jsx(EffortMenu, { effort: draft.effort, onChange: effort => kept.change({ effort }) }, 'effort'),
            jsxs('button', {
              'aria-pressed': trial,
              className: 'cs-bm-pill',
              onClick: () => setTrial(!trial),
              type: 'button',
              children: [jsx(Codicon, { name: trial ? 'pass-filled' : 'circle-outline', size: 14 }), 'Compare engines']
            }, 'trial'),
            trial ? jsx(ChoiceMenu, {
              aria: 'Game brief',
              items: BRIEFS.map(([name, text]) => [text, name]),
              label: brief ?? 'Game brief',
              selected: draft.text,
              onChange: text => kept.change({ prompt: null, text })
            }, 'brief') : null,
            jsx('span', { className: 'cs-bm-grow' }, 'grow'),
            jsx(RunBox, { brief, change: starting, draft, runs, state, trial }, 'run')
          ]
        }, 'foot')
      ]
    }, 'box'),
    draft.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: draft.problem }, 'unsaved') : null,
    starting.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: starting.problem }, 'refused') : null
  ]
}
