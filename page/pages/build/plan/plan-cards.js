import { Codicon, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { CartridgeButton } from '#areas/games/index.js'
import { BUTTON_KEYS } from '#shared/player/keys.js'
import { ArtCard } from './art-card.js'
import { PICKED_STAGES, STAGE_NAMES } from './plan-view.js'

const KEYS = { ...BUTTON_KEYS, 'D-pad': ['←', '↑', '↓', '→'] }
const LETTERS = 'ABCDEFGHIJKL'

const keys = names => names.map(name => jsx('kbd', { children: name }, name))
const part = (name, body) =>
  jsxs('div', { className: 'cs-b-pm-part', children: [jsx('span', { className: 'cs-b-pm-eyebrow', children: name }), body] }, name)

function Controls({ controls }) {
  return jsxs('table', {
    className: 'cs-b-pm-ctl',
    children: [
      jsx('thead', {
        children: jsxs('tr', { children: [jsx('th', {}), jsx('th', { children: 'Keyboard' }), jsx('th', { children: 'Chromatic' })] })
      }),
      jsxs('tbody', {
        children: [
          ...controls.map((control, index) =>
            jsxs(
              'tr',
              {
                children: [
                  jsx('td', { children: control.action }),
                  jsx('td', { children: keys(KEYS[control.button] ?? []) }),
                  jsx('td', { children: keys([control.button]) })
                ]
              },
              index
            )
          ),
          jsxs(
            'tr',
            {
              children: [
                jsx('td', { children: 'Mouse' }),
                jsx('td', { className: 'wide', colSpan: 2, children: 'Click the buttons on the emulator’s Chromatic' })
              ]
            },
            'mouse'
          )
        ]
      })
    ]
  })
}

export function BriefCard({ brief, inline }) {
  return jsxs('div', {
    className: 'cs-b-pm-card cs-b-pm-brief',
    children: [
      inline ? null : jsx('span', { className: 'cs-b-pm-eyebrow', children: 'Brief' }),
      inline ? null : jsx('h3', { children: brief.title }),
      jsx('p', { children: brief.summary }),
      part('How it plays', jsx('ul', { children: brief.plays.map((line, index) => jsx('li', { children: line }, index)) })),
      brief.controls.length ? part('Controls', jsx(Controls, { controls: brief.controls })) : null,
      brief.details.length
        ? jsx('dl', {
            className: 'cs-b-pm-rows',
            children: brief.details.flatMap((row, index) => [
              jsx('dt', { children: row.name }, `n${index}`),
              jsx('dd', { children: row.text }, `t${index}`)
            ])
          })
        : null
    ]
  })
}

export function Palette({ image }) {
  const [colors, set] = useState([])
  useEffect(() => {
    if (!image) return undefined
    const img = document.createElement('img')
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 160
      canvas.height = 144
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(img, 0, 0, 160, 144)
      const data = ctx.getImageData(0, 0, 160, 144).data
      const counts = new Map()
      for (let i = 0; i < data.length; i += 4) {
        const color = 'rgb(' + data[i] + ',' + data[i + 1] + ',' + data[i + 2] + ')'
        counts.set(color, (counts.get(color) ?? 0) + 1)
      }
      set(
        [...counts]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 8)
          .map(([color]) => color)
      )
    }
    img.src = image
    return () => {
      img.onload = null
    }
  }, [image])
  return jsx('span', { className: 'cs-gd-palette', children: colors.map(background => jsx('i', { style: { background } }, background)) })
}

function Picture({ stage, option }) {
  if (!option.image) return jsx('span', { children: 'Preview unavailable' })
  return stage === 'cover'
    ? jsx(CartridgeButton, { disabled: true, image: { cover: option.image, thumb: option.image }, label: option.name, title: option.name })
    : jsx('img', { alt: option.name, src: option.image, style: stage === 'levels' ? undefined : { aspectRatio: '160 / 144', objectFit: 'contain' } })
}

export function OptionsCard({ stage, options, pick, onPick, inline }) {
  const picking = Boolean(onPick)

  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      inline ? null : jsx('span', { className: 'cs-b-pm-eyebrow', children: STAGE_NAMES[stage] }),
      jsx('div', {
        className: `cs-b-pm-shots n${Math.min(options.length, 3)}`,
        children: options.map((option, index) =>
          jsxs(
            picking && stage !== 'cover' ? 'button' : 'div',
            {
              role: picking && stage === 'cover' ? 'button' : undefined,
              tabIndex: picking && stage === 'cover' ? 0 : undefined,
              onKeyDown:
                picking && stage === 'cover'
                  ? event => {
                      if (['Enter', ' '].includes(event.key)) {
                        event.preventDefault()
                        onPick(index)
                      }
                    }
                  : undefined,
              'aria-pressed': picking ? pick === index : undefined,
              className: `cs-b-pm-shot${picking && pick === index ? ' pick' : ''}`,
              onClick: picking ? () => onPick(index) : undefined,
              type: picking ? 'button' : undefined,
              children: [
                jsx(Picture, { option, stage }),
                jsxs('b', { children: [picking ? jsx('span', { className: 'cs-b-pm-letter', children: LETTERS[index] }) : null, option.name] }),
                inline && stage === 'style' ? jsx(Palette, { image: option.image }) : null,
                inline && pick === index ? jsx(Codicon, { name: 'check', size: 15 }) : null,
                option.recommended ? jsx('span', { className: 'cs-gd-recommend', children: 'Recommended' }) : null,
                option.note ? jsx('span', { children: option.note }) : null
              ]
            },
            index
          )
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
      rest.length
        ? jsx('button', {
            className: 'cs-b-pm-btn quiet',
            disabled: !ready,
            onClick: () => setAsking(true),
            type: 'button',
            children: 'Skip the rest'
          })
        : null,
      notes
        ? jsx('button', {
            className: 'cs-b-pm-btn go',
            onClick: onNotes,
            type: 'button',
            children: notes === 1 ? 'Send 1 note' : `Send ${notes} notes`
          })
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

export function LevelCard({ tuning, onEdit }) {
  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: 'Tuning' }),
      jsx('dl', {
        className: 'cs-b-pm-rows',
        children: tuning.flatMap((row, index) => [
          jsx('dt', { children: row.name }, `n${index}`),
          jsx(
            'dd',
            { children: onEdit ? jsx('button', { type: 'button', onClick: () => onEdit(row), children: row.value }) : row.value },
            `v${index}`
          )
        ])
      })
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

  return shown.options?.length
    ? jsx(OptionsCard, { onPick: PICKED_STAGES.includes(stage) ? onPick : null, options: shown.options, pick, stage })
    : null
}

export function PlanTail({ children, follow }) {
  const tail = useRef(null)

  useEffect(() => {
    const card = tail.current
    const chat = card?.closest('.cs-b-tx')
    if (!follow || !chat || typeof ResizeObserver !== 'function') {
      card?.scrollIntoView?.({ block: 'end' })
      return undefined
    }
    // Follow a new card as pictures and project assets arrive, until the reader scrolls away.
    let height = card.offsetHeight
    chat.scrollTop = chat.scrollHeight
    const observer = new ResizeObserver(() => {
      const previousBottom = card.getBoundingClientRect().top + height
      height = card.offsetHeight
      if (previousBottom <= chat.getBoundingClientRect().bottom + 2) chat.scrollTop = chat.scrollHeight
    })
    observer.observe(card)
    return () => observer.disconnect()
  }, [follow])

  return jsx('div', { className: 'cs-b-pm-tail', ref: tail, children })
}
