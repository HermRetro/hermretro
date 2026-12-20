import { jsx, jsxs } from '#sdk'
import { batchTitle, count, DASH, duration, MADE_IN, STATES, usd } from '#pages/benchmark/numbers.js'

// Order is stable here even when a different engine went first in each batch.
const CONDITIONS = ['gbstudio', 'hermretro', 'hermretro_no_components', 'gbdk']

export function trialGroups(batches) {
  const groups = new Map()

  for (const batch of batches.filter(item => item.trial)) {
    for (const run of batch.runs) {
      const key = JSON.stringify([batch.prompt.text, batch.effort, batch.turns, run.provider, run.model])

      if (!groups.has(key)) {
        groups.set(key, {
          key,
          batch,
          model: run.model,
          provider: run.provider,
          columns: new Map(CONDITIONS.map(condition => [condition, []]))
        })
      }
      groups.get(key).columns.get(run.condition).push(run)
    }
  }

  return [...groups.values()]
}

// All attempted runs contribute, even when the chat failed. Show the sample count when only some reported.
function median(runs, read, format = count) {
  const values = runs.map(read).filter(Number.isFinite).sort((a, b) => a - b)
  const n = values.length

  if (!n) {
    return DASH
  }

  const middle = Math.floor(n / 2)
  const text = format(n % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2)

  return n === runs.length ? text : `${text} (${n}/${runs.length})`
}

const measurements = [
  ['First build', run => run.result?.metrics?.first?.build, duration],
  ['First playable', run => run.result?.metrics?.first?.playable, duration],
  ['First review', run => run.result?.metrics?.first?.review, duration],
  ['Total time', run => run.result?.seconds, duration],
  ['Input tokens', run => run.result?.tokens?.input],
  ['Output tokens', run => run.result?.tokens?.output],
  ['Cost', run => run.result?.cost?.usd, usd],
  ['Model calls', run => run.result?.calls],
  ['Implementation tools', run => run.result?.metrics?.tool_seconds?.implementation, duration],
  ['Artwork tools', run => run.result?.metrics?.tool_seconds?.artwork, duration],
  ['Build tools', run => run.result?.metrics?.tool_seconds?.building, duration],
  ['Test tools', run => run.result?.metrics?.tool_seconds?.testing, duration],
  ['Tool calls', run => run.result?.tool_calls],
  ['Tool errors', run => run.result?.tool_errors],
  ['Builds', run => run.result?.builds],
  ['Failed checks or builds', run => run.result?.metrics?.failures],
  ['Recovery time', run => run.result?.metrics?.recovery_seconds, duration],
  ['Repeated reads', run => run.result?.metrics?.repeated_reads],
  ['Repeated operations', run => run.result?.metrics?.repeated_operations],
  ['Components installed', run => run.result?.metrics?.components?.installed],
  ['Components modified', run => run.result?.metrics?.components?.modified],
  ['Your rating', run => run.rating, value => `${value.toFixed(1)} ★`]
]

export function trialColumn(all) {
  const runs = all.filter(run => !['not_run', 'waiting'].includes(run.state))
  const tally = predicate => count(runs.filter(predicate).length)

  return {
    Attempted: count(runs.length),
    ...Object.fromEntries(['finished', 'incomplete', 'failed', 'stopped', 'interrupted'].map(state => [STATES[state], tally(run => run.state === state)])),
    'Not started': count(all.length - runs.length),
    'Partial measurements': tally(run => run.result?.metrics?.partial),
    'No measurements': tally(run => !run.result?.metrics),
    'Unresolved failures': tally(run => run.result?.metrics?.unresolved),
    ...Object.fromEntries(measurements.map(([label, read, format]) => [label, median(runs, read, format)]))
  }
}

function TrialTable({ group, open }) {
  const { batch, model, provider } = group
  const columns = [...group.columns.values()].map(trialColumn)
  const title = [batchTitle(batch), provider, model, batch.effort, `${batch.turns} turns`].join(' · ')

  return jsxs('details', {
    className: 'cs-bm-trial',
    open,
    children: [
      jsx('summary', { title: batch.prompt.text, children: title }),
      jsx('div', {
        className: 'cs-bm-scroll',
        children: jsxs('table', {
          className: 'cs-bm-tools cs-bm-models',
          children: [
            jsx('thead', {
              children: jsxs('tr', {
                children: [jsx('th', { scope: 'col', children: 'Runs' }), ...CONDITIONS.map(key => jsx('th', { scope: 'col', children: MADE_IN[key] }, key))]
              })
            }),
            jsx('tbody', {
              children: Object.keys(columns[0]).flatMap(label => {
                const row = jsxs('tr', {
                  children: [jsx('th', { scope: 'row', children: label }), ...columns.map((column, i) => jsx('td', { children: column[label] }, CONDITIONS[i]))]
                }, label)

                return label === measurements[0][0] ? [
                  jsx('tr', { children: jsx('th', { colSpan: columns.length + 1, children: 'Medians' }) }, 'medians'),
                  row
                ] : [row]
              })
            })
          ]
        })
      })
    ]
  })
}

export function TrialTables({ batches }) {
  return trialGroups(batches).map((group, index) => jsx(TrialTable, { group, open: index === 0 }, group.key))
}
