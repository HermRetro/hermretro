import { Codicon, jsx, jsxs, useLayoutEffect, useRef, useValue } from '#sdk'
import { useFlag } from '#core/feature-flags.js'
import { ProviderNotice } from '#pages/build/composer/provider-notice.js'
import { sameStudio } from '#pages/build/chat/rom.js'
import { newGameDraft } from '#areas/models/index.js'
import { RomChip, RomPicker } from './rom-picker.jsx'
import { EnginePicker, selectedEngine } from './engine-picker.jsx'

// The two ways to start, as the backend tells the agent (backend/library/gateway/hooks.py build context): keep the words in step.
const NEW_GAME_MODES = [
  { id: 'build', title: 'Build it', text: 'Build and refine your game directly in chat.', ends: 'Ends with a game you can play' },
  { id: 'plan', title: 'Guided', text: 'Shape your game with choices and playtests, even after it’s built.', ends: 'Ends with a game you can play' }
]

/** No name field: the agent names the project when it creates it. `onStart` answers true once the conversation has
 *  the idea; only then is the draft cleared. */
export function BuildNewGame({ ctx, onStart, modelReady = false, options, picker = null, updating = false, canAttachRom = null, engineChoices, manageEngines }) {
  const { value, attachment, starting, edit, clear } = newGameDraft(ctx)
  const draft = useValue(value)
  const { idea } = draft
  const empty = engineChoices?.length === 0
  engineChoices ??= []
  const { choice, release: engineRelease, missing } = selectedEngine(engineChoices, draft)
  // A saved draft or default may predate the flag. Keep the preference, but only start a visible mode.
  const guided = useFlag('guided') && !empty && (choice?.guided ?? !engineRelease)
  const mode = guided && draft.plan ? 'plan' : 'build'
  const setIdea = value => edit({ idea: value, engineRelease })
  const setMode = value => edit({ plan: value === 'plan' })
  const busy = useValue(starting)
  const box = useRef(null)
  const selected = useValue(attachment)
  const supportsRom = canAttachRom === null ? null : choice?.attachRom ?? (!engineRelease && canAttachRom)
  const allowRom = !empty && supportsRom && mode === 'build'
  const rom = !empty && selected && sameStudio(selected) && mode === 'build' && supportsRom !== false ? selected : null
  const blocked = busy ? 'Starting…' : updating ? 'hermretro is updating. You can start in a moment.'
    : !onStart || (rom && !allowRom) ? 'Connecting…'
    : empty ? 'Install an engine' : missing ? 'Choose an installed engine'
    : options?.isPending || options?.isFetching ? 'Checking models…'
    : !modelReady ? 'Choose an available model' : !idea.trim() && !rom ? 'Enter a game idea' : ''
  const ready = !blocked

  useLayoutEffect(() => {
    // During reconnection the engine is unknown. Keep the draft until it is confirmed.
    if (selected && !rom) attachment.set(null)
  }, [attachment, selected, rom])

  useLayoutEffect(() => {
    const element = box.current

    if (element) {
      element.style.height = 'auto'
      element.style.height = `${Math.min(Math.max(element.scrollHeight, 66), 220)}px`
    }
  }, [idea])

  const start = async () => {
    // The atom, not this screen's state: a second Enter before the re-render, or the screen remounted while the first
    // start runs, sees it at once.
    if (!ready || starting.get()) {
      return
    }

    starting.set(true)
    const progress = bytes => rom?.transfer.set({ bytes })
    progress(0)

    try {
      if ((await onStart({ idea, name: '', plan: mode === 'plan', rom, onProgress: progress, engineRelease })) === true) {
        clear(draft)
        if (attachment.get() === rom) attachment.set(null)
      } else if (rom) {
        rom.transfer.set({ bytes: 0, failed: true })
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
          (empty || missing) && jsx('button', { onClick: manageEngines, disabled: busy, children: 'Install an engine' }),
          !empty && jsx(EnginePicker, {
            choices: engineChoices, release: engineRelease, missing, disabled: busy || updating || Boolean(rom),
            choose: pin => edit({ engineRelease: pin })
          }),
          rom && jsx(RomChip, { rom, busy, ready, remove: () => attachment.set(null), retry: start }),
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
                title: blocked || (mode === 'plan' ? 'Start Guided mode' : 'Start building'),
                type: 'button',
                children: [jsx(Codicon, { name: 'arrow-up', size: 14 }, 'icon'), jsx('span', { className: 'cs-sr', children: busy ? 'Starting…' : 'Start' }, 'label')]
              })
            ]
          })
        ]
      }),
      // Right under the box, where it is seen before sending (not under the cards, where the shelf can cover it).
      jsx(ProviderNotice, { options }, 'providers'),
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
              title: busy ? 'Starting…' : undefined,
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
