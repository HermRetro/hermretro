import { Button, Codicon, jsx, jsxs, Tip, useEffect, useRef, useState } from '#sdk'
import { AGENT } from '#core/ids.js'
import { Elapsed, timeOfDay } from '#shared/ui/time.js'
import { usePop } from '#shared/ui/pop.js'
import { datedSnapshots, requestBuildSnapshots, snapshotFor } from './build-snapshots.js'

export function BuildPill({ builds, chat, game }) {
  const last = builds[builds.length - 1] ?? null
  const good = [...builds].reverse().find(build => build.state === 'built') ?? null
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
  } else if (good) {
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

export function BuildsMenu({ builds, busy, game, stored, onShow, onRestore }) {
  const { open, root, toggle, close, opening } = usePop()
  const [snapshots, setSnapshots] = useState(null)
  const [checked, setChecked] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [working, setWorking] = useState(false)
  const [retry, setRetry] = useState(0)
  const panel = useRef(null)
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
    setConfirm(null)
    if (!lookup) return undefined

    let live = true

    requestBuildSnapshots(game.id, open ? stored : null)
      .catch(() => false)
      .then(answer => {
        if (!live) return
        if (open) setSnapshots(answer)
        if (buildRef) setChecked({ stored, buildRef, missing: Array.isArray(answer) && !snapshotFor({ buildRef }, answer) })
      })

    return () => {
      live = false
    }
  }, [open, game.id, stored, lookup, buildRef, retry])

  const rows = open ? [...builds].reverse().map(build => ({ build, snapshot: snapshotFor(build, snapshots), key: build.key })) : []
  const playingBuild = rows.find(({ build, snapshot }) => build.state === 'built' || (build.state === 'unknown' && snapshot))?.build ?? null
  if (open) rows.push(...datedSnapshots(snapshots, rows))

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
              jsx('span', { className: 'cs-eyebrow', children: 'Builds' }),
              snapshots === false
                ? jsxs('div', {
                    className: 'cs-row cs-b-sw-empty',
                    children: [
                      jsx('span', { role: 'alert', className: 'cs-grow cs-small', children: 'Could not load saved builds' }),
                      jsx(Button, { size: 'sm', variant: 'outline', onClick: () => setRetry(value => value + 1), children: 'Retry' })
                    ]
                  })
                : null,
              rows.length
                ? jsx('div', {
                    className: 'cs-b-sw-list',
                    children: rows.map(({ build, snapshot, key, savedAt, backup }) => {
                      const current = build === newest
                      const playing = build === playingBuild
                      // Restoring the build you already play changes nothing, unless the game was edited since.
                      const restorable = !build || (build.state !== 'failed' && !(playing && current && game.state !== 'changed'))
                      const sameSnapshot = snapshot?.id === confirm?.snapshot.id && snapshot?.buildRef === confirm?.snapshot.buildRef
                      const title = build?.title ?? (backup ? 'Backup before restore' : 'Saved snapshot')
                      const target = build ? `build #${build.n}` : `${backup ? 'backup' : 'saved snapshot'} from ${savedAt}`
                      const subtitle = build ? [
                        build.endAt ? timeOfDay(build.endAt) : null,
                        build.unfinished ? 'unfinished' : null,
                        build.state === 'failed' ? 'didn’t finish' : build.state === 'unknown' && !snapshot ? 'outcome unknown' : playing ? (game.state === 'changed' ? 'playing now · edited since' : 'playing now') : null,
                        build.state === 'built' && build.buildRef && !snapshot && Array.isArray(snapshots) ? 'no restore point' : null
                      ].filter(Boolean).join(' · ') : savedAt

                      return jsxs(
                        'div',
                        {
                          className: current ? 'cs-b-brow on' : 'cs-b-brow',
                          'data-confirming': confirm?.key === key || undefined,
                          children: [
                            build
                              ? jsx('span', { className: `cs-b-bn${build.state === 'failed' ? ' bad' : current ? '' : ' old'}`, children: `#${build.n}` })
                              : jsx(Codicon, { name: 'history', size: 16 }),
                            jsxs('span', { className: 'cs-col cs-grow', children: [jsx('b', { children: title }), jsx('small', { children: subtitle })] }),
                            confirm?.key === key
                              ? jsxs('span', {
                                  className: 'cs-b-brow-acts',
                                  children: [
                                    jsx(Button, {
                                      'aria-label': working ? 'Restoring…' : `Restore ${target}`,
                                      disabled: working || busy || !sameSnapshot || !restorable,
                                      onClick: async () => {
                                        const stillOpen = opening()
                                        setWorking(true)
                                        try {
                                          if (await onRestore(snapshot, target, build?.title) && stillOpen()) {
                                            close()
                                          }
                                        } finally {
                                          setWorking(false)
                                        }
                                      },
                                      size: 'sm',
                                      children: working ? 'Restoring…' : build ? `Restore #${build.n}` : backup ? 'Restore backup' : 'Restore snapshot'
                                    }),
                                    jsx(Button, {
                                      disabled: working,
                                      onClick: event => selectRow(event, null),
                                      size: 'sm',
                                      variant: 'ghost',
                                      children: 'Cancel'
                                    })
                                  ]
                                })
                              : jsxs('span', {
                                  className: 'cs-b-brow-acts',
                                  children: [
                                    build
                                      ? jsx(Button, {
                                          'aria-label': `Show build #${build.n}`,
                                          onClick: () => {
                                            close()
                                            onShow(key)
                                          },
                                          size: 'sm',
                                          variant: 'ghost',
                                          children: 'Show'
                                        })
                                      : null,
                                    restorable
                                      ? jsx(Tip, {
                                          label: busy ? `Wait until ${AGENT} finishes` : snapshot ? `Put the game back to ${target}` : snapshots === null ? 'Looking for this build’s files…' : snapshots === false ? 'Could not load saved builds' : 'No saved files match this build',
                                          children: jsx('span', {
                                            'data-restore': true,
                                            style: { display: 'inline-flex' },
                                            children: jsx(Button, {
                                              'aria-label': `Restore ${target}…`,
                                              disabled: busy || working || !snapshot,
                                              onClick: event => selectRow(event, { key, snapshot }),
                                              size: 'sm',
                                              variant: 'outline',
                                              children: 'Restore'
                                            })
                                          })
                                        })
                                      : null
                                  ]
                                })
                          ]
                        },
                        key
                      )
                    })
                  })
                : Array.isArray(snapshots) ? jsx('p', { className: 'cs-b-sw-empty cs-small cs-faint', children: 'No builds yet.' }) : null,
              jsx('p', {
                className: 'cs-b-sw-foot',
                children: confirm ? 'The game as it is now is saved first, then HermRetro builds the restored files as a new build.' : 'Restore puts back the files from an earlier build.'
              })
            ]
          })
        : null
    ]
  })
}
