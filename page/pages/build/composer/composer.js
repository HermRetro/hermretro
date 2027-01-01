import { Button, Codicon, jsx, jsxs, Tip, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useValue } from '#sdk'
import { attachmentKey, mergeAttachments } from '#pages/build/chat/attachments.js'
import { BUILD_INJECT } from '#pages/build/chat/store.js'
import { AGENT } from '#core/ids.js'
import { useMessageDraft } from './draft.js'
import { AttachmentChip } from './attachment-chip.js'
import { later } from './later.js'
import { useAssetCatalog } from '#pages/build/assets/catalog.js'
import { MENTION_AT, MentionPicker, PAGE_SIZE } from './mentions.js'

export function attachToBuild(stored, attachments, text = '') {
  const all = BUILD_INJECT.get()
  const current = all[stored]

  BUILD_INJECT.set({ ...all, [stored]: { seq: (current?.seq ?? 0) + 1, text, attach: attachments } })
}

/** What is typed and attached but not sent is kept with this game or chat, and never follows into another conversation. */
export function BuildComposer({ closePlayer, busy, stopping, disabled, draftOnly = false, awaitingModel = false, placeholder, onSend, onStop, stored = null, status = null, picker = null, game = null, ask = null, review = null, ctx, conversation }) {
  const { text, setText, attachments, setAttachments, submit } = useMessageDraft(ctx, conversation, game)
  const [mention, setMention] = useState(null)
  const [pick, setPick] = useState(0)
  const focusDraft = useRef(false)
  const inPlayer = Boolean(closePlayer)
  const inject = useValue(BUILD_INJECT)[stored ?? ''] ?? null
  const box = useRef(null)
  const listId = useId()
  const showing = Boolean(mention && game && !disabled)
  const catalog = useAssetCatalog(showing ? game : null)
  const query = (mention?.query ?? '').toLowerCase()
  const matches = useMemo(() => query ? catalog.items.filter(item =>
    String(item.name).toLowerCase().includes(query) || String(item.file ?? '').toLowerCase().includes(query)
  ) : catalog.items, [catalog.items, query])
  const index = Math.min(pick, Math.max(0, matches.length - 1))

  // Ask about an asset or a frame (or Make cover art on the Games page) adds it here for the user to finish
  // and send. Each draft is used once, also when it was left before this box was on screen.
  useEffect(() => {
    if (inject && !inject.used) {
      BUILD_INJECT.set({ ...BUILD_INJECT.get(), [stored ?? '']: { ...inject, used: true } })

      if (inject.attach?.length) {
        setAttachments(current => mergeAttachments(current, inject.attach))
      }

      if (inject.text) {
        setText(current => {
          if (current === inject.text || current.endsWith(`\n${inject.text}`)) return current
          return current.trim() ? `${current.trimEnd()}\n${inject.text}` : inject.text
        })
      }

      // A failed battery save leaves the player open. Keep each handoff in
      // the draft immediately and defer only focus until the modal closes.
      focusDraft.current = true
      if (inPlayer) closePlayer()
    }
    if (focusDraft.current && !inPlayer) {
      focusDraft.current = false
      later(() => box.current?.focus?.())
    }
  }, [inject?.seq, stored, inPlayer])

  useLayoutEffect(() => {
    const element = box.current

    if (element) {
      element.style.height = 'auto'
      element.style.height = `${Math.min(element.scrollHeight, 200)}px`
    }
  }, [text])

  useLayoutEffect(() => {
    if (draftOnly) setMention(null)
  }, [draftOnly])

  const track = (value, caret) => {
    const found = game ? MENTION_AT.exec(value.slice(0, caret ?? value.length)) : null

    if (found) {
      setMention({ start: (caret ?? value.length) - found[2].length - 1, query: found[2] })
      setPick(0)
    } else {
      setMention(null)
    }
  }

  const choose = item => {
    if (!item || !mention || disabled) {
      return
    }

    const element = box.current
    const caret = mention.start + 1 + mention.query.length
    if (text.slice(mention.start, caret) !== `@${mention.query}`) return
    const next = `${text.slice(0, mention.start)}${text.slice(caret)}`.replace(/^\s+$/, '')

    setText(next)
    setAttachments(current => mergeAttachments(current, [{ path: item.path, name: item.name }]))
    setMention(null)
    later(() => {
      element?.focus?.()
      element?.setSelectionRange?.(mention.start, mention.start)
    })
  }

  const openPicker = () => {
    const element = box.current
    const caret = element?.selectionStart ?? text.length
    const before = text.slice(0, caret)
    const insert = before && !/\s$/.test(before) ? ' @' : '@'
    const value = `${before}${insert}${text.slice(caret)}`

    setText(value)
    setMention({ start: caret + insert.length - 1, query: '' })
    setPick(0)
    later(() => {
      element?.focus?.()
      element?.setSelectionRange?.(caret + insert.length, caret + insert.length)
    })
  }

  const send = async () => {
    const value = text.trim()

    if ((!value && !attachments.length) || disabled || awaitingModel) {
      return
    }

    setMention(null)
    await submit(onSend)
  }

  if (ask) {
    return jsxs('div', {
      className: 'cs-b-comp asking',
      children: [
        status,
        ask,
        busy
          ? jsx('div', {
              className: 'cs-b-comp-row',
              children: [
                jsx('span', { className: 'cs-grow' }, 'grow'),
                jsx(Tip, {
                  label: stopping ? 'Stopping…' : `Stop ${AGENT}`,
                  children: jsxs('button', { 'aria-label': stopping ? 'Stopping…' : 'Stop', disabled: stopping, className: 'cs-b-stop', onClick: onStop, type: 'button', children: [jsx('i', {}), jsx('span', { className: 'cs-sr', children: 'Stop' })] })
                }, 'stop')
              ]
            })
          : null
      ]
    })
  }

  return jsxs('div', {
    className: 'cs-b-comp',
    children: [
      status,
      review,
      showing ? jsx(MentionPicker, { id: listId, catalog, index, items: matches, onHover: setPick, onPick: choose, query: mention.query }) : null,
      attachments.length
        ? jsx('div', {
            className: 'cs-b-chips',
            children: attachments.map(item =>
              jsx(AttachmentChip, { item, disabled, onRemove: gone => setAttachments(current => current.filter(entry => attachmentKey(entry) !== attachmentKey(gone))) }, attachmentKey(item))
            )
          })
        : null,
      jsx('textarea', {
        'aria-label': 'Message Hermes',
        'aria-controls': showing ? listId : undefined,
        'aria-activedescendant': showing && matches.length ? `${listId}-${index}` : undefined,
        'aria-autocomplete': 'list',
        disabled: disabled && !draftOnly,
        onBlur: () => setMention(null),
        onChange: event => {
          setText(event.target.value)
          if (!disabled) track(event.target.value, event.target.selectionStart)
        },
        onKeyDown: event => {
          if (event.nativeEvent?.isComposing || event.keyCode === 229) return
          if (showing) {
            const count = matches.length
            if (event.key === 'Escape') {
              event.preventDefault()
              event.stopPropagation()
              setMention(null)
              return
            }
            if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
            const steps = { ArrowDown: 1, ArrowUp: -1, PageDown: PAGE_SIZE, PageUp: -PAGE_SIZE }
            const delta = steps[event.key]
            if (count && delta) {
              event.preventDefault()
              setPick(Math.abs(delta) === 1 ? (index + delta + count) % count : Math.max(0, Math.min(index + delta, count - 1)))
              return
            }
            if (event.key === 'Enter' || (count && event.key === 'Tab')) {
              event.preventDefault()
              if (count) choose(matches[index])
              else catalog.retry?.()
              return
            }
          }

          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            send()
          }
        },
        onSelect: event => {
          if (showing && event.target.selectionStart !== mention.start + mention.query.length + 1) setMention(null)
        },
        placeholder,
        ref: box,
        rows: 1,
        value: text
      }),
      jsxs('div', {
        className: 'cs-b-comp-row',
        children: [
          game
            ? jsx(Tip, {
                label: 'Point at a sprite, background or cover',
                children: jsx('span', {
                  style: { display: 'inline-flex' },
                  children: jsxs(Button, { 'aria-label': 'Mention an asset', disabled, onClick: openPicker, size: 'sm', variant: 'ghost', children: ['@', jsx('span', { className: 'cs-lbl', children: 'Asset' })] })
                })
              })
            : null,
          picker,
          jsx('span', { className: 'cs-grow' }),
          busy
            ? jsx(Tip, {
                label: stopping ? 'Stopping…' : `Stop ${AGENT}`,
                children: jsxs('button', { 'aria-label': stopping ? 'Stopping…' : 'Stop', disabled: stopping, className: 'cs-b-stop', onClick: onStop, type: 'button', children: [jsx('i', {}), jsx('span', { className: 'cs-sr', children: 'Stop' })] })
              })
            : null,
          jsx('button', {
            'aria-label': 'Send',
            className: 'cs-b-send',
            disabled: disabled || awaitingModel || (!text.trim() && !attachments.length),
            onClick: send,
            type: 'button',
            children: [jsx(Codicon, { name: 'arrow-up', size: 14 }, 'icon'), jsx('span', { className: 'cs-sr', children: 'Send' }, 'label')]
          })
        ]
      })
    ]
  })
}
