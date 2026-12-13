import { Button, Codicon, jsx, jsxs, useState } from '#sdk'
import { modelName } from '#app/models/names.js'
import { ProviderMark } from '#app/models/provider-logo.js'
import { stopHelpers } from '#pages/build/chat/helper-actions.js'
import { openHelperPanel } from '#pages/build/chat/store.js'
import { timeOfDay, useNow } from '#shared/ui/time.js'
import { useHelperProvider } from './helper-provider.js'
import { elapsedWords, groupElapsed, HELPER_WORDS, helperElapsed, helperLine, helperTail } from './helper-words.js'

export function HelperAvatar({ status, model = null }) {
  const slug = useHelperProvider(model)

  return jsxs('span', {
    'aria-hidden': true,
    className: 'cs-b-hp-av',
    children: [
      jsx(ProviderMark, { className: 'cs-b-hp-logo', slug, fallback: jsx(Codicon, { name: 'hubot', size: 13 }) }),
      jsx('i', { className: 'cs-b-hp-dot', 'data-status': status })
    ]
  })
}

function HelperCard({ helper, now }) {
  const elapsed = helperElapsed(helper, now)
  const tail = helperTail(helper)
  const facts = [
    helper.model ? ['Model', modelName(helper.model).name] : null,
    elapsed != null ? [helper.status === 'working' ? 'Running' : 'Took', elapsedWords(elapsed)] : null
  ].filter(Boolean)

  return jsxs('div', {
    className: 'cs-b-hp-card',
    role: 'tooltip',
    children: [
      jsx('span', { className: 'cs-b-hp-title', children: helper.title }),
      facts.length ? jsx('dl', { children: facts.flatMap(([term, value]) => [jsx('dt', { children: term }, `t${term}`), jsx('dd', { children: value }, `d${term}`)]) }) : null,
      tail.length ? jsx('pre', { children: tail.join('\n') }) : null
    ]
  })
}

/** `title`, `line` and `time` stand in for the helper's own (the completion's row); `card: false` shows no card. */
function HelperRow({ helper, now, selected = false, onOpen = null, card = true, title = helper.title, line = helperLine(helper), time = null }) {
  const [hover, setHover] = useState(false)
  const word = HELPER_WORDS[helper.status]

  return jsxs('div', {
    className: 'cs-b-hp-item',
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    children: [
      jsxs('button', {
        'aria-pressed': selected,
        className: 'cs-b-hp-row',
        onBlur: () => setHover(false),
        disabled: !onOpen,
        onClick: onOpen ?? undefined,
        onFocus: () => setHover(true),
        type: 'button',
        children: [
          jsx(HelperAvatar, { model: helper.model, status: helper.status }),
          jsxs('span', {
            className: 'cs-b-hp-main',
            children: [
              jsx('span', { className: 'cs-b-hp-title', children: title }),
              line ? jsx('span', { className: 'cs-b-hp-line', children: line }) : null
            ]
          }),
          word ? jsx('span', { className: 'cs-b-hp-word', 'data-status': helper.status, children: word }) : null,
          jsx('span', { className: 'cs-b-hp-time', children: time ?? elapsedWords(helperElapsed(helper, now)) }),
          jsx('span', { className: 'cs-b-hp-chev', children: jsx(Codicon, { name: 'chevron-right', size: 12 }) })
        ]
      }),
      hover && card ? jsx(HelperCard, { helper, now }) : null
    ]
  })
}

function Summary({ helpers }) {
  const count = status => helpers.filter(helper => helper.status === status).length
  const working = count('working')
  const rest = [[count('done'), 'finished'], [count('failed'), 'failed'], [count('stopped'), 'stopped']]
    .filter(([n]) => n)
    .map(([n, word]) => `${n} ${word}`)
    .join(' · ')

  return jsx('span', {
    className: 'cs-b-hp-sum',
    children: working ? jsxs('span', { children: [jsx('b', { children: `${working} working` }), rest ? ` · ${rest}` : ''] }) : rest
  })
}

export function HelperGroup({ helpers, stored, picked = null }) {
  const [open, setOpen] = useState(false)
  const working = helpers.some(helper => helper.status === 'working')
  const now = useNow(working)
  const rows = helpers.map(helper =>
    jsx(HelperRow, {
      helper,
      now,
      onOpen: () => openHelperPanel(stored, helper),
      selected: helper === picked
    }, helper.key)
  )

  return jsxs('div', {
    className: 'cs-b-hp-group',
    'data-settled': working ? undefined : 'true',
    children: helpers.length === 1
      ? rows
      : [
          jsxs('button', {
            'aria-expanded': open,
            className: 'cs-b-hp-head',
            onClick: () => setOpen(!open),
            type: 'button',
            children: [
              jsx('span', { className: 'cs-b-hp-stack', children: helpers.map(helper => jsx(HelperAvatar, { model: helper.model, status: helper.status }, helper.key)) }),
              jsxs('span', { className: 'cs-b-hp-main', children: [jsx('span', { className: 'cs-b-hp-title', children: `${helpers.length} helpers` }), jsx(Summary, { helpers })] }),
              jsx('span', { className: 'cs-b-hp-time', children: elapsedWords(groupElapsed(helpers, now)) }),
              jsx('span', { className: 'cs-b-hp-chev', children: jsx(Codicon, { name: open ? 'chevron-up' : 'chevron-down', size: 12 }) })
            ]
          }, 'head'),
          ...(open ? rows : [])
        ]
  })
}

export function HelperNotice({ notice, at, stored }) {
  const many = notice.count > 1
  const title = `${many ? 'Helpers finished' : 'Helper finished'}${notice.title ? `: ${notice.title}` : ''}`

  return jsx('div', {
    className: 'cs-b-hp-group cs-b-hp-notice',
    children: jsx(HelperRow, {
      card: false,
      // The helper it is about (a batch's first) gives its face.
      helper: { model: notice.helper?.model ?? null, status: notice.outcome, title, tail: [] },
      line: notice.line ?? '',
      now: 0,
      onOpen: notice.helper && stored ? () => openHelperPanel(stored, notice.helper) : null,
      time: timeOfDay(at),
      title
    })
  })
}

export function HelperWaiting({ helpers, stored }) {
  const [stopping, setStopping] = useState(false)
  const ids = helpers.map(helper => helper.id).filter(Boolean)
  const stop = async () => {
    setStopping(true)

    try {
      await stopHelpers(stored, ids)
    } finally {
      setStopping(false)
    }
  }

  return jsxs('div', {
    className: 'cs-b-hp-wait',
    children: [
      jsx('i', { className: 'cs-b-spin' }),
      jsx('span', { children: `Waiting on ${helpers.length} ${helpers.length === 1 ? 'helper' : 'helpers'}` }),
      ids.length ? jsx(Button, { disabled: stopping, onClick: () => void stop(), size: 'sm', variant: 'outline', children: 'Stop' }) : null
    ]
  })
}
