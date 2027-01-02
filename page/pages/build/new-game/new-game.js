import { Codicon, jsx, jsxs, useLayoutEffect, useRef, useValue } from '#sdk'
import { ProviderNotice } from '#pages/build/composer/provider-notice.js'
import { sameStudio } from '#pages/build/chat/rom.js'
import { newGameDraft } from '#areas/models/index.js'
import { RomChip, RomPicker } from './rom-picker.jsx'
import { EnginePicker, selectedEngine } from './engine-picker.jsx'

/** No name field: the agent names the project when it creates it. `onStart` answers true once the conversation has
 *  the idea; only then is the draft cleared. */
export function BuildNewGame({ ctx, onStart, modelReady = false, options, picker = null, updating = false, canAttachRom = null, engineChoices, manageEngines }) {
  const { value, attachment, starting, edit, clear } = newGameDraft(ctx)
  const draft = useValue(value)
  const { idea } = draft
  const empty = engineChoices?.length === 0
  engineChoices ??= []
  const { choice, release: engineRelease, missing } = selectedEngine(engineChoices, draft)
  const setIdea = value => edit({ idea: value, engineRelease })
  const busy = useValue(starting)
  const box = useRef(null)
  const selected = useValue(attachment)
  const supportsRom = canAttachRom === null ? null : choice?.attachRom ?? (!engineRelease && canAttachRom)
  const allowRom = !empty && supportsRom
  const rom = !empty && selected && sameStudio(selected) && supportsRom !== false ? selected : null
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
      if ((await onStart({ idea, name: '', rom, onProgress: progress, engineRelease })) === true) {
        clear(draft)
        if (attachment.get() === rom) attachment.set(null)
      } else if (rom) {
        rom.transfer.set({ bytes: 0, failed: true })
      }
    } finally {
      starting.set(false)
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
                'aria-label': 'Start building',
                className: 'cs-b-send',
                disabled: !ready,
                onClick: () => void start(),
                title: blocked || 'Start building',
                type: 'button',
                children: [jsx(Codicon, { name: 'arrow-up', size: 14 }, 'icon'), jsx('span', { className: 'cs-sr', children: busy ? 'Starting…' : 'Start' }, 'label')]
              })
            ]
          })
        ]
      }),
      // Right under the box, where it is seen before sending (not under the cards, where the shelf can cover it).
      jsx(ProviderNotice, { options }, 'providers')
    ]
  })
}
