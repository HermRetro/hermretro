import { Codicon, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { useDevTab } from '#app/options/dev.js'
import { OPTION_TABS } from '#app/options/tabs.js'
import { containTab } from '#shared/ui/options-dialog.js'
import { footHints, OptionRows } from './option-rows.js'

const TABS_ROW = -1

function nextTab(tabs, id, dir) {
  const index = tabs.findIndex(tab => tab.id === id)

  return tabs[(index + dir + tabs.length) % tabs.length].id
}

function OptionsBody({ view, ctx, studio, bar, at, setAt, lit, setLit, keys, onTab, onBack, onOpen, onRun, onHover, onLeave }) {
  const { rows: listed, beside, below, dialog, start = 0 } = view.useRows({ ctx, studio, back: onBack })
  const rows = listed.filter(Boolean).map((row, index) => {
    const run = row.screen ? () => onOpen(row.screen) : row.open
    const change = row.change && (dir => { point(index); row.change(dir) })

    return { ...row, change, open: run && (() => { point(index); run(); onRun() }) }
  })
  const here = at === TABS_ROW ? TABS_ROW : at == null ? start : Math.max(0, rows.findIndex(item => item.id === at))
  const row = rows[here]
  const point = index => {
    setAt(index === TABS_ROW ? TABS_ROW : rows[index]?.id)
    setLit(true)
  }
  const next = step => Math.max(onTab ? TABS_ROW : 0, Math.min(rows.length - 1, here + step))
  const move = step => next(step) !== here && point(next(step))

  keys.current = (key, onBox) => {
    if (key === 'Escape') onBack()
    else if (!lit) return key === 'ArrowUp' || key === 'ArrowDown'
    else if (key === 'ArrowUp') move(-1)
    else if (key === 'ArrowDown') move(1)
    else if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const dir = key === 'ArrowLeft' ? -1 : 1

      if (here === TABS_ROW) onTab(dir)
      else row?.change?.(dir)
    } else if (key === 'Enter' && onBox) (row?.pick ?? row?.open)?.()
    else return false

    return true
  }

  return [
    jsxs('div', {
      className: 'cs-opt-main',
      inert: Boolean(dialog) || undefined,
      children: [
        bar,
        jsxs('div', {
          className: beside ? 'cs-opt-body aside' : 'cs-opt-body',
          role: onTab ? 'tabpanel' : undefined,
          children: [jsx(OptionRows, { at: lit ? here : null, onHover: (index, row) => { point(index); onHover(row) }, onLeave: row => { if (!onLeave(row)) setLit(false) }, onPoint: point, rows }), beside && jsx('div', { className: 'cs-opt-aside', children: beside }), below]
        }),
        jsx('div', {
          className: 'cs-opt-foot',
          children: footHints(rows, Boolean(onTab), !lit).map(([key, label]) => jsxs('span', { children: [jsx('kbd', { children: key }), label] }, label))
        })
      ]
    }, 'main'),
    dialog && jsx('div', { className: 'cs-opt-dlg-slot', onKeyDown: event => event.stopPropagation(), children: dialog }, 'dialog')
  ]
}

export function OptionsMenu({ ctx, studio, onClose, tabs: base = OPTION_TABS, initialScreen }) {
  const dev = useDevTab(onClose)
  const tabs = dev ? [...base, dev] : base
  const [tab, setTab] = useState(initialScreen ? 'studio' : tabs[0].id)
  const [at, setAt] = useState(null)
  const [{ screens, lit }, setStack] = useState({ screens: initialScreen ? [initialScreen] : [], lit: false })
  const box = useRef(null)
  const keys = useRef(null)
  const clicked = useRef(false)
  const pointing = useRef(false)
  const pointerFocus = useRef(null)
  const shown = tabs.find(item => item.id === tab)
  const screen = screens.at(-1)

  useEffect(() => {
    const panel = box.current
    const doc = panel.ownerDocument
    const before = doc.activeElement
    // A picker can replace or disable its focused control without changing screens.
    const watch = new doc.defaultView.MutationObserver(() => {
      const active = doc.activeElement
      if (active === doc.body || (panel.contains(active) && active.matches(':disabled'))) {
        const target = panel.querySelector('.cs-opt-dlg-box') ?? panel
        target.focus({ preventScroll: true })
      }
    })
    watch.observe(panel, { subtree: true, childList: true, attributeFilter: ['disabled'] })

    return () => {
      watch.disconnect()
      before?.focus?.({ preventScroll: true })
    }
  }, [])
  useEffect(() => box.current?.focus?.({ preventScroll: true }), [screens.length])

  const pick = (id, cursor) => {
    setTab(id)
    setAt(cursor)
    setLit(false)
    box.current?.focus?.({ preventScroll: true })
  }

  const setLit = shown => setStack(stack => ({ ...stack, lit: shown }))
  const setScreens = change => setStack(stack => ({ ...stack, screens: change(stack.screens) }))

  const turn = change => {
    const shown = !clicked.current

    setStack(stack => {
      const next = change(stack.screens)

      return next === stack.screens ? stack : { screens: next, lit: shown }
    })
  }

  const body = screen
    ? { at: screen.at, onBack: () => turn(list => (list.at(-1)?.key === screen.key ? list.slice(0, -1) : list)), setAt: next => setScreens(list => [...list.slice(0, -1), { ...list.at(-1), at: next }]), view: screen }
    : { at, onBack: onClose, onTab: dir => pick(nextTab(tabs, tab, dir), TABS_ROW), setAt, view: shown }

  const press = event => {
    // Page shortcuts listen on window, even when the page itself is inert.
    event.stopPropagation()
    clicked.current = false
    pointing.current = false

    if (event.defaultPrevented || event.nativeEvent.isComposing ||
        event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
      return
    }

    if (event.key !== 'Escape' && event.target.closest('input, select, textarea, [contenteditable=true]')) return
    if (keys.current?.(event.key, event.target === event.currentTarget)) {
      setLit(true)
      event.preventDefault()

      if (event.key.startsWith('Arrow')) {
        box.current?.focus?.({ preventScroll: true })
      }
    }
  }

  return jsx('div', {
    className: 'cs-opt',
    onClick: event => {
      if (event.target === event.currentTarget) onClose()
    },
    children: jsxs('section', {
      'aria-label': 'Settings',
      'aria-modal': true,
      className: 'cs-opt-box',
      onClickCapture: event => { clicked.current = event.detail > 0 },
      onFocus: event => { pointerFocus.current = pointing.current ? event.target : null },
      onKeyDown: press,
      // Embedded pickers handle their own keys. Only a nested dialog owns Tab.
      onKeyDownCapture: event => {
        if (!event.target.closest('.cs-opt-dlg-slot')) containTab(event, event.currentTarget)
      },
      onPointerDown: () => { pointing.current = true },
      ref: box,
      role: 'dialog',
      tabIndex: -1,
      children: [
        jsx(OptionsBody, {
          ...body,
          bar: screen ? jsxs('div', {
            className: 'cs-opt-subhead',
            children: [
              jsx('button', { type: 'button', onClick: body.onBack, children: '◀︎ Back' }),
              jsx('h2', { children: screen.title })
            ]
          }) : [jsx('h2', { children: 'Settings' }, 'title'), jsx('div', {
            'aria-label': 'Settings tabs',
            className: lit && at === TABS_ROW ? 'cs-opt-tabs at' : 'cs-opt-tabs',
            role: 'tablist',
            children: tabs.map(item =>
              jsx('button', { 'aria-selected': item.id === tab, onClick: () => pick(item.id, null), role: 'tab', type: 'button', children: item.label }, item.id)
            )
          }, 'tabs')],
          ctx,
          keys,
          lit,
          onHover: row => {
            const focused = box.current?.querySelector('button:focus')

            if (focused && !row.contains(focused)) box.current.focus({ preventScroll: true })
          },
          onLeave: row => {
            const focused = row.ownerDocument.activeElement

            if (!row.contains(focused)) return false
            // Keyboard focus owns this row until focus moves, even if the pointer leaves.
            if (focused !== pointerFocus.current) return true
            box.current.focus({ preventScroll: true })
            return false
          },
          onRun: () => box.current?.focus?.({ preventScroll: true }),
          onOpen: next => turn(list => [...list, { ...next, at: null, key: Symbol(next.title) }]),
          setLit,
          studio
        }, screen ? screens.map(item => item.title).join('/') : tab)
      ]
    })
  })
}

export function SettingsButton({ open, onToggle }) {
  return jsxs('button', {
    'aria-label': 'Settings',
    'aria-pressed': open,
    className: 'cs-opt-gear',
    onClick: onToggle,
    type: 'button',
    children: [jsx(Codicon, { name: 'settings-gear', size: 14 }), jsx('span', { className: 'cs-opt-gear-label', children: 'Settings' })]
  })
}
