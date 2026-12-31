import { Button, Codicon, jsx, jsxs, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { Elapsed } from '#shared/ui/time.js'
import { moveFocus } from '#shared/ui/arrow-keys.js'
import { usePop } from '#shared/ui/pop.js'
import { BuildHistory } from './build-history.jsx'
import { BuildPreview } from './build-preview.js'
import { requestRebuild, useRestoreReview } from './build-restore.js'
import { historyRows, requestBuildHistory, verifiedNumber } from './build-snapshots.js'

export function BuildPill({ builds, chat, game, checked }) {
  const last = builds.at(-1)
  const good = checked?.number
  let tone = 'quiet'
  let label

  if (chat?.busy) {
    return jsxs('span', {
      className: 'cs-b-pill busy',
      children: [jsx('i', { className: 'cs-b-spin' }), chat.stopping ? 'Stopping · ' : 'Working · ', jsx(Elapsed, { since: chat.turnStartedAt ?? Date.now() })]
    })
  }

  if (!game) {
    label = 'Setting up'
  } else if (last?.state === 'failed') {
    tone = 'bad'
    label = `Build #${last.n} didn\u2019t finish`
  } else if (last?.state === 'unknown') {
    label = `Build #${last.n} · outcome unknown`
  } else if (game.state === 'changed') {
    tone = 'warn'
    label = good ? `Edited since build #${good}` : 'Edited since the last build'
  } else if (game.state === 'failed') {
    tone = 'bad'
    label = 'The last build failed'
  } else if (good && builds[good - 1]?.unfinished) {
    tone = 'warn'
    label = `Build #${good} · unfinished`
  } else if (good && game.state === 'ready') {
    tone = 'good'
    label = `Build #${good} · up to date`
  } else if (game.state === 'ready') {
    tone = 'good'
    label = 'Built · up to date'
  } else {
    label = 'No builds yet'
  }

  return jsxs('span', { className: `cs-b-pill ${tone}`, children: [tone === 'quiet' ? null : jsx('i', { className: 'cs-b-pill-dot' }), label] })
}

export function BuildsMenu({ ctx, builds, busy, game, stored, checked, checkKey, onChecked, onShow, onRestore, onRebuild }) {
  const [snapshots, setSnapshots] = useState(null)
  const [canReview, setCanReview] = useState(false)
  const [preview, setPreview] = useState(null)
  const [rebuild, setRebuild] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [working, setWorking] = useState(false)
  const [retry, setRetry] = useState(0)
  const review = useRestoreReview(game.id, confirm)
  const panel = useRef(null)
  const returnTo = useRef(null)
  const back = () => setPreview(null)
  const focusRow = useRef(null)
  const pending = useRef(false)
  const cancel = () => {
    if (pending.current) return
    focusRow.current = panel.current?.querySelector('[data-confirming]')
    setConfirm(null)
  }
  const { open, root, toggle, close, opening } = usePop(preview ? back : confirm ? cancel : null)
  useLayoutEffect(() => {
    if (!open) returnTo.current = null
    if (!preview && open && returnTo.current) {
      const { button, list, top } = returnTo.current
      list.scrollTop = top
      const target = button.isConnected ? button : panel.current
      target?.focus({ preventScroll: true })
      returnTo.current = null
    }
  }, [preview, open])

  const newest = builds.at(-1)
  const buildRef = !busy && newest?.state === 'built' ? newest.buildRef : null
  const lookup = open ? 'menu' : buildRef && !checked ? 'status' : null
  const warning = buildRef && checked?.missing ? `Build #${newest.n} · no restore point` : null
  const needsCalls = useMemo(() => open && builds.some(build => !build.buildRef && build.resultCall), [open, builds])
  const selectRow = (event, choice) => {
    focusRow.current = event.currentTarget.closest('.cs-b-brow')
    setConfirm(choice)
  }

  useEffect(() => {
    if (open) panel.current?.focus()
  }, [open, retry])

  useEffect(() => {
    focusRow.current?.querySelector(confirm ? '.cs-b-brow-acts > button:last-child' : '[data-restore] button')?.focus()
    focusRow.current = null
  }, [confirm])

  useEffect(() => {
    setSnapshots(null)
    setCanReview(false)
    setPreview(null)
    setConfirm(null)
    if (!lookup) return undefined

    let live = true
    requestBuildHistory(game.id, needsCalls ? stored : null, open ? null : buildRef)
      .catch(() => null)
      .then(result => {
        if (!live) return
        if (open) {
          setSnapshots(result?.builds ?? false)
          setCanReview(result?.canReview === true)
        } else if (Array.isArray(result?.builds)) {
          // Backward compatibility with an older gateway.
          const legacy = historyRows(builds, result.builds, game)
          onChecked({ key: checkKey, missing: !legacy[0]?.snapshot, number: legacy.find(row => row.current)?.build?.n })
        } else {
          onChecked({ key: checkKey, missing: result?.kept === false, number: verifiedNumber(builds, game, result?.current) })
        }
      })
    return () => { live = false }
  }, [open, checkKey, lookup, needsCalls, retry])

  const rows = useMemo(() => open && snapshots !== null ? historyRows(builds, snapshots, game) : [],
    [open, builds, snapshots, game.state, game.rom?.sha256, game.web?.sha256])
  useEffect(() => {
    if (!open || !snapshots) return
    const current = rows.filter(row => row.current || (game.state === 'changed' && row.matches && row.live))
    const number = current.length === 1 ? current[0].build?.n : null
    const missing = Boolean(buildRef && !rows[0]?.snapshot)
    if (!checked || checked.number !== number || checked.missing !== missing) onChecked({ key: checkKey, number, missing })
  }, [open, rows, snapshots, buildRef, checkKey, game.state])
  const retryBuild = rebuild && rebuild.stored === stored && rebuild.newest === newest?.key
  const active = useRef(null)
  useLayoutEffect(() => {
    active.current = { stored }
    return () => { active.current = null }
  }, [stored])

  const restore = async (snapshot, target, title) => {
    if (pending.current || busy || !snapshot || review.blocked || !confirm) return
    pending.current = true
    const stillOpen = opening()
    const session = active.current
    setWorking(true)
    try {
      const selection = review.revision ? { ...snapshot, review: review.revision } : snapshot
      const result = await onRestore(selection, target, title, (...args) => active.current === session && onRebuild(...args))
      if (result?.changed) {
        if (stillOpen()) {
          focusRow.current = panel.current?.querySelector('[data-confirming]')
          setConfirm(null)
        }
      } else if (result) {
        if (active.current && (!stored || active.current === session)) {
          setRebuild(result.request ? { request: result.request, label: result.label, stored: active.current.stored, newest: newest?.key } : null)
        }
        if (stillOpen()) close()
      }
    } finally {
      pending.current = false
      setWorking(false)
    }
  }

  const retryRebuild = async () => {
    if (pending.current || busy || !retryBuild) return
    pending.current = true
    const stillOpen = opening()
    setWorking(true)
    try {
      if (await requestRebuild(onRebuild, rebuild.request, rebuild.label)) {
        setRebuild(null)
        if (stillOpen()) close()
      }
    } finally {
      pending.current = false
      setWorking(false)
    }
  }

  return jsxs('div', {
    className: 'cs-b-swwrap',
    ref: root,
    children: [
      jsxs(Button, {
        'aria-expanded': open,
        'aria-haspopup': 'dialog',
        'aria-label': ['Builds', builds.length || null, warning].filter(Boolean).join(' '),
        onClick: toggle,
        size: 'sm',
        title: warning ?? undefined,
        variant: open ? 'secondary' : 'ghost',
        children: [
          warning
            ? jsx('span', { role: 'img', 'aria-label': warning, className: 'cs-warn', children: jsx(Codicon, { name: 'warning', size: 13 }) })
            : jsx(Codicon, { name: 'history', size: 13 }),
          jsx('span', { className: 'cs-lbl', children: 'Builds' }),
          builds.length ? jsx('span', { className: 'cs-faint', children: builds.length }) : null,
          jsx(Codicon, { name: 'chevron-down', size: 11 })
        ]
      }),
      open
        ? jsxs('div', {
            className: 'cs-b-sw-pop cs-b-builds',
            role: 'dialog',
            ref: panel,
            tabIndex: -1,
            'aria-label': 'Builds',
            'aria-busy': snapshots === null,
            onKeyDown: event => {
              if (preview || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
              if (event.target === panel.current && ['ArrowUp', 'ArrowLeft'].includes(event.key)) {
                const last = panel.current.querySelectorAll('button:enabled')
                last[last.length - 1]?.focus()
                event.preventDefault()
              } else {
                moveFocus(event, panel.current, 'button')
              }
            },
            children: [
              preview ? jsx(BuildPreview, { ctx, game, selected: preview, back }) : null,
              jsx(BuildHistory, {
                hidden: Boolean(preview), rows, snapshots, canReview, busy, working, confirm, review,
                edited: game.state === 'changed',
                onRetryBuild: retryBuild ? retryRebuild : null,
                onRetry: () => setRetry(value => value + 1),
                onSelect: selectRow,
                onRestore: restore,
                onShow: key => { close(); onShow(key) },
                onPreview: (event, selected) => {
                  const button = event.currentTarget
                  const list = button.closest('.cs-b-sw-list')
                  returnTo.current = { button, list, top: list.scrollTop }
                  setConfirm(null)
                  setPreview(selected)
                }
              }, stored ?? 'fresh')
            ]
          })
        : null
    ]
  })
}
