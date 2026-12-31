import { Codicon, jsx, jsxs, useLayoutEffect, useRef, useState, useValue } from '#sdk'
import { useFlag } from '#core/feature-flags.js'
import { ProviderNotice } from '#pages/build/composer/provider-notice.js'
import { AttachmentChip } from '#pages/build/composer/attachment-chip.js'
import { sameStudio } from '#pages/build/chat/rom.js'
import { newGameDraft } from '#areas/models/index.js'
import { RomPicker } from './rom-picker.jsx'

// The two ways to start, as the backend tells the agent (backend/library/gateway/hooks.py build context): keep the words in step.
const NEW_GAME_MODES = [
  { id: 'build', title: 'Build it', text: 'Build and refine your game directly in chat.', ends: 'Ends with a game you can play' },
  { id: 'plan', title: 'Guided', text: 'Shape your game with choices and playtests, even after it’s built.', ends: 'Ends with a game you can play' }
]

/** No name field: the agent names the project when it creates it. `onStart` answers true once the conversation has
 *  the idea; only then is the draft cleared. */
export function BuildNewGame({ ctx, draftFocus, onStart, modelReady = false, options, picker = null, updating = false, canAttachRom = false }) {
  const { value, attachment, starting, edit, clear } = newGameDraft(ctx)
  const draft = useValue(value)
  const idea = draft.idea
  // A saved draft or default may predate the flag. Keep the preference, but only start a visible mode.
  const guided = useFlag('guided')
  const mode = guided && draft.plan ? 'plan' : 'build'
  const setIdea = value => edit({ idea: value })
  const setMode = value => edit({ plan: value === 'plan' })
  const busy = useValue(starting)
  const box = useRef(null)
  const selected = useValue(attachment)
  const [uploaded, progress] = useState(0)
  const [failed, setFailed] = useState(false)
  const allowRom = canAttachRom && mode === 'build'
  const rom = allowRom && selected && sameStudio(selected) ? selected : null
  const ready = onStart && modelReady && !busy && !updating && Boolean(idea.trim() || rom)

  useLayoutEffect(() => {
    setFailed(false)
    if (selected && !rom) attachment.set(null)
  }, [attachment, selected, rom])

  useLayoutEffect(() => {
    const element = box.current

    if (element) {
      element.style.height = 'auto'
      element.style.height = `${Math.min(Math.max(element.scrollHeight, 66), 220)}px`
    }
  }, [idea])

  // Carry an active selection across the one remount from local drafting to the connected composer.
  useLayoutEffect(() => {
    const field = box.current
    if (!field || !draftFocus) return undefined
    if (draftFocus.current) {
      const { start, end, direction } = draftFocus.current
      draftFocus.current = null
      field.focus()
      field.setSelectionRange(start, end, direction)
    }
    return () => {
      if (!onStart && field.ownerDocument.activeElement === field) {
        draftFocus.current = { start: field.selectionStart, end: field.selectionEnd, direction: field.selectionDirection }
      }
    }
  }, [])

  const start = async () => {
    // The atom, not this screen's state: a second Enter before the re-render, or the screen remounted while the first
    // start runs, sees it at once.
    if (!ready || starting.get()) {
      return
    }

    starting.set(true)
    progress(0)
    setFailed(false)

    try {
      if ((await onStart({ idea, name: '', plan: mode === 'plan', rom, onProgress: progress })) === true) {
        clear(draft)
        if (attachment.get() === rom) attachment.set(null)
      } else if (rom) {
        setFailed(true)
      }
    } finally {
      starting.set(false)
    }
  }

  const onModeKey = event => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault()
      const next = mode === 'build' ? 'plan' : 'build'
      setMode(next)
      event.currentTarget.parentElement?.querySelector(`[data-mode="${next}"]`)?.focus?.()
    }
  }

  return jsxs('section', {
    className: 'cs-b-new',
    children: [
      jsxs('h1', { className: 'cs-word cs-title', children: ['What are we ', jsx('span', { className: 'cs-accent', children: 'making?' })] }),
      jsxs('div', {
        className: 'cs-b-comp',
        children: [
          rom && jsxs('div', { className: 'cs-b-chips', children: [
            jsx(AttachmentChip, {
              item: { name: rom.file.name, path: rom.file.name }, disabled: busy, onRemove: () => attachment.set(null)
            }),
            busy ? jsx('progress', { 'aria-label': 'Attaching ROM', max: rom.file.size, value: uploaded })
              : failed ? jsx('button', { className: 'cs-v-b', type: 'button', disabled: !ready, onClick: start, children: 'Retry' }) : null
          ] }),
          jsx('textarea', {
            'aria-label': 'Your game idea',
            disabled: busy,
            onChange: event => setIdea(event.target.value),
            onKeyDown: event => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent?.isComposing) {
                event.preventDefault()
                void start()
              }
            },
            placeholder: 'A lighthouse keeper who has to keep the lamp lit through one stormy night…',
            ref: box,
            rows: 3,
            value: idea
          }),
          jsxs('div', {
            className: 'cs-b-comp-row',
            children: [
              picker,
              jsx('span', { className: 'cs-grow' }),
              allowRom && jsx(RomPicker, { disabled: busy || updating, select: file => attachment.set(file) }),
              jsx('button', {
                'aria-label': mode === 'plan' ? 'Start Guided mode' : 'Start building',
                className: 'cs-b-send',
                disabled: !ready,
                onClick: () => void start(),
                title: !onStart ? 'Installing game tools' : updating ? 'hermretro is updating. You can start in a moment.' : mode === 'plan' ? 'Start Guided mode' : 'Start building',
                type: 'button',
                children: [jsx(Codicon, { name: 'arrow-up', size: 14 }, 'icon'), jsx('span', { className: 'cs-sr', children: busy ? 'Starting…' : 'Start' }, 'label')]
              })
            ]
          })
        ]
      }),
      // Right under the box, where it is seen before sending (not under the cards, where the shelf can cover it).
      onStart && jsx(ProviderNotice, { options }, 'providers'),
      guided && jsx('div', {
        'aria-label': 'How to start',
        className: 'cs-b-opts',
        role: 'radiogroup',
        children: NEW_GAME_MODES.map(item =>
          jsxs(
            'button',
            {
              'aria-checked': mode === item.id,
              className: mode === item.id ? 'cs-b-opt on' : 'cs-b-opt',
              'data-mode': item.id,
              disabled: busy,
              onClick: () => setMode(item.id),
              onKeyDown: onModeKey,
              role: 'radio',
              tabIndex: mode === item.id ? 0 : -1,
              type: 'button',
              children: [
                jsx('i', { 'aria-hidden': true, className: 'cs-b-opt-dot' }),
                jsxs('span', {
                  children: [
                    jsx('b', { children: item.title }),
                    jsx('span', { children: item.text }),
                    jsx('em', { children: item.ends })
                  ]
                })
              ]
            },
            item.id
          )
        )
      })
    ]
  })
}
