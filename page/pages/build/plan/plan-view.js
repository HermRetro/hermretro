import { Codicon, createContext, jsx, jsxs } from '#sdk'
import { AGENT } from '#core/ids.js'

export const PlanQuiet = createContext(false)
export const PlanView = createContext({ aside: null, tail: null })

export const PLAN_STEPS = [
  ['questions', 'Questions'],
  ['brief', 'Brief'],
  ['style', 'Style'],
  ['art', 'Art'],
  ['title', 'Title'],
  ['cover', 'Cover'],
  ['level', 'First level'],
  ['levels', 'Levels'],
  ['build', 'Build']
]
export const STAGE_NAMES = { ...Object.fromEntries(PLAN_STEPS), verify: 'Verify', deliver: 'Deliver' }
export const PICKED_STAGES = ['style', 'title', 'cover']
export const APPROVED = 'Approved: '
const APPROVAL = new RegExp(`^${APPROVED}(${PLAN_STEPS.slice(1, -1).map(([, name]) => name.toLowerCase()).join('|')})( \\(.*\\))?\\.( Skip the rest of the reviews and build the game\\.)?$`)

export const isApproval = text => APPROVAL.test(text)

function planStep(plan) {
  if (plan.shown) return plan.shown
  if (plan.version === 1 && plan.mode === 'build' && !plan.building) return 'brief'

  if (plan.building) {
    return 'build'
  }

  const open = plan.all.find(stage => !plan.approved.includes(stage))

  return open === 'brief' && plan.shown !== 'brief' ? 'questions' : open
}

const pickedOption = (plan, stage) => plan.cards[stage]?.options?.[plan.picked[stage]] ?? null

export function PlanTrack({ plan, work, onWork }) {
  const steps = plan.version === 1
    ? PLAN_STEPS.filter(([id]) => id === 'build' || plan.all.includes(id) || (id === 'questions' && plan.mode === 'plan'))
    : PLAN_STEPS
  const now = steps.findIndex(([id]) => id === planStep(plan))

  return jsxs('div', {
    className: 'cs-b-pm-head',
    children: [
      jsx('span', { className: 'cs-b-pm-tag', children: 'Planning' }),
      jsx('ol', {
        'aria-label': 'Planning steps',
        className: 'cs-b-pm-track',
        children: steps.map(([id, name], index) =>
          jsxs('li', {
            'aria-current': index === now ? 'step' : undefined,
            className: index < now ? 'done' : index === now ? 'now' : '',
            children: [index < now ? jsx(Codicon, { name: 'check', size: 10 }) : jsx('i', {}), name]
          }, id)
        )
      }),
      jsx('button', { 'aria-pressed': work, className: 'cs-b-pm-quiet', onClick: onWork, type: 'button', children: work ? 'Hide work' : 'Show work' })
    ]
  })
}

function sections(lines) {
  const found = new Map()

  for (const line of lines) {
    found.set(line.section, [...(found.get(line.section) ?? []), line])
  }

  return [...found]
}

export function PlanSheet({ plan }) {
  const picks = PICKED_STAGES.map(stage => [stage, plan.approved.includes(stage) ? pickedOption(plan, stage) : null]).filter(([, option]) => option?.image)

  return jsxs('aside', {
    'aria-label': 'The plan',
    className: 'cs-b-pm-sheet',
    children: [
      jsx('h3', { children: 'The plan' }),
      ...sections(plan.sheet).map(([name, lines]) =>
        jsxs('div', {
          className: 'cs-b-pm-sec',
          children: [jsx('span', { className: 'cs-b-pm-eyebrow', children: name }), ...lines.map((line, index) => jsx('p', { className: line.by, children: line.text }, index))]
        }, name)
      ),
      ...picks.map(([stage, option]) =>
        jsxs('div', {
          className: 'cs-b-pm-sec',
          children: [
            jsx('span', { className: 'cs-b-pm-eyebrow', children: STAGE_NAMES[stage] }),
            jsx('img', { alt: option.name, src: option.image }),
            jsx('p', { className: 'user', children: option.name })
          ]
        }, stage)
      ),
      jsxs('div', { className: 'cs-b-pm-key', children: [jsx('span', { children: 'From you' }), jsx('span', { children: `Decided by ${AGENT}` })] })
    ]
  })
}
