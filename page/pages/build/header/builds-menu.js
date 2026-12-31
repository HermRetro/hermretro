import { Button, Codicon, jsx, jsxs, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { Elapsed } from '#shared/ui/time.js'
import { usePop } from '#shared/ui/pop.js'
import { BuildHistory } from './build-history.jsx'
import { BuildPreview } from './build-preview.js'
import { useRestoreReview } from './build-restore.js'
import { historyRows, requestBuildHistory, snapshotFor } from './build-snapshots.js'

export function BuildPill({ builds, chat, game }) {
  const last = builds[builds.length - 1] ?? null
  const matching = game?.rom?.sha256 && (!game.web || game.web.sha256 === game.rom.sha256)
    ? builds.filter(build => build.state === 'built' && build.romSha256 === game.rom.sha256) : []
  const good = matching.length === 1 ? matching[0] : null
  let tone = 'quiet'
  let label

  if (chat?.busy) {
    return jsxs('span', {
      className: 'cs-b-pill busy',
      children: [jsx('i', { className: 'cs-b-spin' }), 'Working · ', jsx(Elapsed, { since: chat.turnStartedAt ?? Date.now() })]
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
    label = good ? `Edited since build #${good.n}` : 'Edited since the last build'
  } else if (good && game.state === 'ready') {
    tone = 'good'
    label = `Build #${good.n} · up to date`
  } else if (game.state === 'ready') {
    tone = 'good'
    label = 'Built · up to date'
  } else if (game.state === 'failed') {
    tone = 'bad'
    label = 'The last build failed'
  } else {
    label = 'No builds yet'
  }

  return jsxs('span', { className: `cs-b-pill ${tone}`, children: [tone === 'quiet' ? null : jsx('i', { className: 'cs-b-pill-dot' }), label] })
}

export function BuildsMenu({ ctx, builds, busy, game, stored, onShow, onRestore, onRebuild }) {
  const { open, root, toggle, close, opening } = usePop()
  const [snapshots, setSnapshots] = useState(null)
  const [canReview, setCanReview] = useState(false)
  const [preview, setPreview] = useState(null)
  const [rebuild, setRebuild] = useState(null)
  const [checked, setChecked] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [working, setWorking] = useState(false)
  const [retry, setRetry] = useState(0)
  const review = useRestoreReview(game.id, confirm)
  const panel = useRef(null)
  const returnTo = useRef(null)
  const back = () => setPreview(null)
  useEffect(() => {
    if (!preview && open && returnTo.current) {
      returnTo.current.focus({ preventScroll: true })
      returnTo.current = null
    }
  }, [preview, open])
  const focusRow = useRef(null)
  const newest = builds[builds.length - 1] ?? null
  const buildRef = !busy && newest?.state === 'built' ? newest.buildRef : null
  // Check each new ROM result once after the turn finishes. Only the open menu needs chat evidence.
  const verified = buildRef && checked?.buildRef === buildRef && checked.stored === stored
  const lookup = open ? builds : verified ? null : buildRef
  const warning = verified && checked.missing ? `Build #${newest.n} · no restore point` : null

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
    setPreview(null)
    setConfirm(null)
    if (!lookup) return undefined

    let live = true

    requestBuildHistory(game.id, open ? stored : null)
      .catch(() => false)
      .then(result => {
        if (!live) return
        const answer = result?.builds ?? false
        if (open) {
          setSnapshots(answer)
          setCanReview(result?.canReview === true)
        }
        if (buildRef) setChecked({ stored, buildRef, missing: Array.isArray(answer) && !snapshotFor({ buildRef }, answer) })
      })

    return () => {
      live = false
    }
  }, [open, game.id, stored, lookup, buildRef, retry])

  const rows = useMemo(() => open ? historyRows(builds, snapshots, game) : [],
    [open, builds, snapshots, game.state, game.rom?.sha256, game.web?.sha256])
  const retryBuild = rebuild && rebuild.stored === stored && rebuild.newest === newest?.key
  const active = useRef(null)
  useLayoutEffect(() => {
    active.current = { stored }
    return () => { active.current = null }
  }, [stored])

  const restore = async (snapshot, target, title) => {
    const stillOpen = opening()
    const session = active.current
    setWorking(true)
    try {
      const selection = review.revision ? { ...snapshot, review: review.revision } : snapshot
      const result = await onRestore(selection, target, title, (...args) => active.current === session && onRebuild(...args))
      if (result?.changed) {
        if (stillOpen()) setConfirm(null)
      } else if (result) {
        if (active.current && (!stored || active.current === session)) {
          setRebuild(result.request ? { request: result.request, stored: active.current.stored, newest: newest?.key } : null)
        }
        if (stillOpen()) close()
      }
    } finally {
      setWorking(false)
    }
  }

  const retryRebuild = async () => {
    const stillOpen = opening()
    setWorking(true)
    try {
      if (await onRebuild(...rebuild.request)) {
        setRebuild(null)
        if (stillOpen()) close()
      }
    } finally {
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
                  returnTo.current = event.currentTarget
                  setConfirm(null)
                  setPreview(selected)
                }
              })
            ]
          })
        : null
    ]
  })
}
