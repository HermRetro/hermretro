import { Codicon, createContext, jsx, jsxs } from '#sdk'
import { AGENT } from '#core/ids.js'

export const PlanQuiet = createContext(false)
export const PlanView = createContext({ aside: null, tail: null })

const PLAN_STEPS = [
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
export const STAGE_NAMES = { ...Object.fromEntries(PLAN_STEPS), presentation: 'Presentation', proposal: 'Proposal', compare: 'Comparison', sound: 'Sound' }
export const PICKED_STAGES = ['style', 'title', 'cover', 'compare']
export const APPROVED = 'Approved: '
const APPROVAL = new RegExp(
  `^${APPROVED}(presentation|playtest|proposal|comparison|sound|${PLAN_STEPS.slice(1, -1)
    .map(([, name]) => name.toLowerCase())
    .join('|')})( \\(.*\\))?\\.( Skip the rest of the reviews and build the game\\.)?$`
)

export const isApproval = text => APPROVAL.test(text)

function planStep(plan) {
  if (plan.building) {
    return 'build'
  }

  const open = plan.all.find(stage => !plan.approved.includes(stage) && !plan.delegated?.includes(stage))

  return open === 'brief' && plan.shown !== 'brief' ? 'questions' : open
}

export const savedCard = (plan, stage) => (plan.shown === stage && plan.committed) || plan.cards[stage]

export const selectedOption = (plan, stage) =>
  plan.picked?.presentation?.[stage] != null
    ? savedCard(plan, 'presentation')?.[stage]?.[plan.picked.presentation[stage]]
    : (savedCard(plan, stage)?.options?.[plan.picked?.[stage]] ?? null)

export const soundStage = plan =>
  ['sound', 'level', 'art'].find(stage => plan.approved.includes(stage) && Object.keys(plan.cards[stage]?.sounds ?? {}).length)

export function PlanTrack({ plan, work, onWork, decisions, onDecisions, onSheet, sheet }) {
  if (plan.continuous) {
    const action = (label, icon, pressed, onClick) => jsxs('button', {
      type: 'button',
      className: 'cs-b-pm-quiet',
      title: label,
      'aria-label': label,
      'aria-pressed': pressed,
      onClick,
      children: [jsx(Codicon, { name: icon, size: 16 }), jsx('span', { children: label })]
    })
    return jsx('div', {
      className: 'cs-b-pm-head',
      children: jsxs('div', {
        className: 'cs-gd-nav',
        children: [
          jsx('span', { className: 'cs-b-pm-tag', children: 'Guided' }),
          onDecisions && action('Decisions', 'checklist', decisions, onDecisions),
          action('Game design', 'book', sheet, onSheet),
          action(work ? 'Hide work' : 'Show work', 'terminal', work, onWork)
        ]
      })
    })
  }
  const steps = plan.guided
    ? ['questions', ...plan.all, 'build']
        .filter(k => !plan.delegated.includes(k) && !(k === 'levels' && plan.approved.includes(k) && !plan.cards.levels?.options.length))
        .map(k => [k, k === 'level' ? 'Playtest' : STAGE_NAMES[k]])
    : PLAN_STEPS
  const now = plan.delivered ? steps.length : steps.findIndex(([id]) => id === planStep(plan))

  return jsxs('div', {
    className: 'cs-b-pm-head',
    children: [
      jsx('span', { className: 'cs-b-pm-tag', children: 'Guided' }),
      jsx('ol', {
        'aria-label': 'Guided steps',
        className: 'cs-b-pm-track',
        children: steps.map(([id, name], index) =>
          jsxs(
            'li',
            {
              'aria-current': index === now ? 'step' : undefined,
              className: index < now ? 'done' : index === now ? 'now' : '',
              children: [index < now ? jsx(Codicon, { name: 'check', size: 10 }) : jsx('i', {}), name]
            },
            id
          )
        )
      }),
      onDecisions ? jsx('button', { className: 'cs-b-pm-quiet', onClick: onDecisions, 'aria-pressed': decisions, children: 'Decisions' }) : null,
      jsx('button', {
        className: 'cs-b-pm-quiet cs-gd-sheet-toggle' + (plan.guided ? ' guided' : ''),
        onClick: onSheet,
        'aria-pressed': sheet,
        children: plan.guided ? 'Game design' : 'The plan'
      }),
      jsx('button', {
        'aria-pressed': work,
        className: 'cs-b-pm-quiet',
        onClick: onWork,
        type: 'button',
        children: work ? 'Hide work' : 'Show work'
      })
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

export function PlanSheet({ plan, open }) {
  const picks = PICKED_STAGES.map(stage => [stage, selectedOption(plan, stage)]).filter(([, option]) => option?.image)

  return jsxs('aside', {
    'aria-label': 'The plan',
    className: 'cs-b-pm-sheet' + (open ? ' open' : ''),
    children: [
      jsx('h3', { children: 'The plan' }),
      ...sections(plan.sheet).map(([name, lines]) =>
        jsxs(
          'div',
          {
            className: 'cs-b-pm-sec',
            children: [
              jsx('span', { className: 'cs-b-pm-eyebrow', children: name }),
              ...lines.map((line, index) => jsx('p', { className: line.by, children: line.text }, index))
            ]
          },
          name
        )
      ),
      ...picks.map(([stage, option]) =>
        jsxs(
          'div',
          {
            className: 'cs-b-pm-sec',
            children: [
              jsx('span', { className: 'cs-b-pm-eyebrow', children: STAGE_NAMES[stage] }),
              jsx('img', { alt: option.name, src: option.image }),
              jsx('p', { className: 'user', children: option.name })
            ]
          },
          stage
        )
      ),
      jsxs('div', {
        className: 'cs-b-pm-key',
        children: [jsx('span', { children: 'From you' }), jsx('span', { children: `Decided by ${AGENT}` })]
      })
    ]
  })
}
