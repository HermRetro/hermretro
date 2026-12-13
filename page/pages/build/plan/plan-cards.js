import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { CartridgeButton } from '#app/games/cartridge.js'
import { BUTTON_KEYS } from '#shared/player/keys.js'
import { ArtCard } from './art-card.js'
import { PICKED_STAGES, STAGE_NAMES } from './plan-view.js'

const KEYS = { ...BUTTON_KEYS, 'D-pad': ['←', '↑', '↓', '→'] }
const LETTERS = 'ABCDEFGHIJKL'

const keys = names => names.map(name => jsx('kbd', { children: name }, name))
const part = (name, body) => jsxs('div', { className: 'cs-b-pm-part', children: [jsx('span', { className: 'cs-b-pm-eyebrow', children: name }), body] }, name)

function Controls({ controls }) {
  return jsxs('table', {
    className: 'cs-b-pm-ctl',
    children: [
      jsx('thead', { children: jsxs('tr', { children: [jsx('th', {}), jsx('th', { children: 'Keyboard' }), jsx('th', { children: 'Chromatic' })] }) }),
      jsxs('tbody', {
        children: [
          ...controls.map((control, index) =>
            jsxs('tr', { children: [jsx('td', { children: control.action }), jsx('td', { children: keys(KEYS[control.button] ?? []) }), jsx('td', { children: keys([control.button]) })] }, index)
          ),
          jsxs('tr', { children: [jsx('td', { children: 'Mouse' }), jsx('td', { className: 'wide', colSpan: 2, children: 'Click the buttons on the emulator’s Chromatic' })] }, 'mouse')
        ]
      })
    ]
  })
}

function BriefCard({ brief }) {
  return jsxs('div', {
    className: 'cs-b-pm-card cs-b-pm-brief',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: 'Brief' }),
      jsx('h3', { children: brief.title }),
      jsx('p', { children: brief.summary }),
      part('How it plays', jsx('ul', { children: brief.plays.map((line, index) => jsx('li', { children: line }, index)) })),
      brief.controls.length ? part('Controls', jsx(Controls, { controls: brief.controls })) : null,
      brief.details.length
        ? jsx('dl', { className: 'cs-b-pm-rows', children: brief.details.flatMap((row, index) => [jsx('dt', { children: row.name }, `n${index}`), jsx('dd', { children: row.text }, `t${index}`)]) })
        : null
    ]
  })
}

function Picture({ stage, option }) {
  return stage === 'cover'
    ? jsx(CartridgeButton, { disabled: true, image: { cover: option.image, thumb: option.image }, label: option.name, title: option.name })
    : jsx('img', { alt: option.name, src: option.image })
}

function OptionsCard({ stage, options, pick, onPick }) {
  const picking = Boolean(onPick)

  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: STAGE_NAMES[stage] }),
      jsx('div', {
        className: `cs-b-pm-shots n${Math.min(options.length, 3)}`,
        children: options.map((option, index) =>
          jsxs(picking ? 'button' : 'div', {
            'aria-pressed': picking ? pick === index : undefined,
            className: `cs-b-pm-shot${picking && pick === index ? ' pick' : ''}`,
            onClick: picking ? () => onPick(index) : undefined,
            type: picking ? 'button' : undefined,
            children: [
              jsx(Picture, { option, stage }),
              jsxs('b', { children: [picking ? jsx('span', { className: 'cs-b-pm-letter', children: LETTERS[index] }) : null, option.name] }),
              option.note ? jsx('span', { children: option.note }) : null
            ]
          }, index)
        )
      })
    ]
  })
}

function SkipDialog({ stage, rest, onCancel, onSkip }) {
  return jsx('div', {
    className: 'cs-b-pm-veil',
    onClick: onCancel,
    children: jsxs('div', {
      'aria-label': 'Skip the rest',
      'aria-modal': true,
      className: 'cs-b-pm-pop',
      onClick: event => event.stopPropagation(),
      role: 'dialog',
      children: [
        jsx('h3', { children: `Approve the ${STAGE_NAMES[stage].toLowerCase()} and skip the rest?` }),
        jsx('ul', { children: rest.map(later => jsxs('li', { children: [jsx('i', {}), STAGE_NAMES[later]] }, later)) }),
        jsxs('div', {
          className: 'cs-b-pm-row',
          children: [
            jsx('span', { className: 'cs-grow' }),
            jsx('button', { className: 'cs-b-pm-btn quiet', onClick: onCancel, type: 'button', children: 'Cancel' }),
            jsx('button', { autoFocus: true, className: 'cs-b-pm-btn go', onClick: onSkip, type: 'button', children: 'Skip the rest' })
          ]
        })
      ]
    })
  })
}

export function ReviewBar({ plan, ready, notes, onApprove, onNotes }) {
  const [asking, setAsking] = useState(false)
  const stage = plan.shown
  const rest = plan.all.slice(plan.all.indexOf(stage) + 1)

  return jsxs('div', {
    className: 'cs-b-pm-review',
    children: [
      jsx('b', { children: STAGE_NAMES[stage] }),
      jsx('span', { className: 'cs-grow' }),
      rest.length ? jsx('button', { className: 'cs-b-pm-btn quiet', disabled: !ready, onClick: () => setAsking(true), type: 'button', children: 'Skip the rest' }) : null,
      notes
        ? jsx('button', { className: 'cs-b-pm-btn go', onClick: onNotes, type: 'button', children: notes === 1 ? 'Send 1 note' : `Send ${notes} notes` })
        : jsx('button', { className: 'cs-b-pm-btn go', disabled: !ready, onClick: () => onApprove(false), type: 'button', children: 'Approve' }),
      asking
        ? jsx(SkipDialog, {
            onCancel: () => setAsking(false),
            onSkip: () => {
              setAsking(false)
              onApprove(true)
            },
            rest,
            stage
          })
        : null
    ]
  })
}

export function LevelCard({ tuning }) {
  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: 'Tuning' }),
      jsx('dl', { className: 'cs-b-pm-rows', children: tuning.flatMap((row, index) => [jsx('dt', { children: row.name }, `n${index}`), jsx('dd', { children: row.value }, `v${index}`)]) })
    ]
  })
}

export function StageCard({ plan, game, pick, onPick, notes, since }) {
  const stage = plan.shown
  const shown = plan.cards[stage] ?? {}

  if (stage === 'brief') {
    return shown.title ? jsx(BriefCard, { brief: shown }) : null
  }

  if (stage === 'art') {
    return jsx(ArtCard, { game, notes, since })
  }

  if (stage === 'level') {
    return shown.tuning?.length ? jsx(LevelCard, { tuning: shown.tuning }) : null
  }

  return shown.options?.length ? jsx(OptionsCard, { onPick: PICKED_STAGES.includes(stage) ? onPick : null, options: shown.options, pick, stage }) : null
}

export function PlanTail({ children }) {
  const tail = useRef(null)

  useEffect(() => {
    tail.current?.scrollIntoView?.({ block: 'end' })
  }, [])

  return jsx('div', { className: 'cs-b-pm-tail', ref: tail, children })
}
