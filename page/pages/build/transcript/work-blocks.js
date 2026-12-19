import { jsx } from '#sdk'
import { AgentText } from './reply.js'
import { StepRow } from './step-row.js'
import { stepFilter } from './step-words.js'

const NO_ASSETS = []

export function workBlocks(items, root) {
  const blocks = []
  const showStep = stepFilter()
  let run = []
  // A run of steps ends at the next reply (thoughts between two steps do not split it).
  const endRun = () => {
    if (run.length) {
      blocks.push(jsx('div', { className: 'cs-b-hp-steps', children: run.map(tool => jsx(StepRow, { assets: NO_ASSETS, tool }, tool.id)) }, `s${blocks.length}`))
      run = []
    }
  }

  for (const item of items) {
    if (item.kind === 'assistant') {
      endRun()
      blocks.push(jsx(AgentText, { featuredPaths: [], item, onOpenAsset: null, root }, `a${blocks.length}`))
    } else if (item.kind === 'tools') {
      run.push(...item.tools.filter(showStep))
    }
  }

  endRun()

  return blocks
}
