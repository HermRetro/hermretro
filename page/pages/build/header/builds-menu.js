import { Button, Codicon, jsx, jsxs, Tip, useEffect, useRef, useState } from '#sdk'
import { AGENT } from '#core/ids.js'
import { Elapsed, timeOfDay } from '#shared/ui/time.js'
import { useDismiss } from '#shared/ui/pop.js'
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
  const [open, setOpen] = useState(false)
  const [snapshots, setSnapshots] = useState(null)
  const [checked, setChecked] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [working, setWorking] = useState(false)
  const wrap = useRef(null)
  const newest = builds[builds.length - 1] ?? null
  const buildRef = !busy && newest?.state === 'built' ? newest.buildRef : null
  // Check each new ROM result once after the turn finishes. Only the open menu needs chat evidence.
  const lookup = open ? builds : buildRef !== checked?.buildRef ? buildRef : null
  const warning = buildRef && checked?.buildRef === buildRef && checked.missing ? `Build #${newest.n} · no restore point` : null

  useDismiss(open, wrap, () => setOpen(false), { event: 'mousedown', capture: false })

  useEffect(() => {
    setSnapshots(null)
    if (!open) setConfirm(null)
    if (!lookup) return undefined

    let live = true

    requestBuildSnapshots(game.id, open ? stored : null)
      .catch(() => false)
      .then(answer => {
        if (!live) return
        if (open) setSnapshots(answer)
        if (buildRef) setChecked({ buildRef, missing: Array.isArray(answer) && !snapshotFor({ buildRef }, answer) })
      })

    return () => {
      live = false
    }
  }, [open, game.id, stored, lookup, buildRef])

  const rows = open ? [...builds].reverse().map(build => ({ build, snapshot: snapshotFor(build, snapshots), key: build.key })) : []
  const playingBuild = rows.find(({ build, snapshot }) => build.state === 'built' || (build.state === 'unknown' && snapshot))?.build ?? null
  if (open) rows.push(...datedSnapshots(snapshots, rows))

  return jsxs('div', {
    className: 'cs-b-swwrap',
    ref: wrap,
    children: [
      jsxs(Button, {
        'aria-expanded': open,
        'aria-haspopup': 'menu',
        onClick: () => setOpen(!open),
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
            role: 'menu',
            children: [
              jsx('span', { className: 'cs-eyebrow', children: 'Builds' }),
              rows.length
                ? jsx('div', {
                    className: 'cs-b-sw-list',
                    children: rows.map(({ build, snapshot, key, savedAt, backup }) => {
                      const current = build === newest
                      const playing = build === playingBuild
                      // Restoring the build you already play changes nothing, unless the game was edited since.
                      const restorable = !build || (build.state !== 'failed' && !(playing && current && game.state !== 'changed'))
                      const sameSnapshot = snapshot?.id === confirm?.snapshot.id && snapshot?.buildRef === confirm?.snapshot.buildRef
                      const title = build?.title ?? (backup ? 'Before-restore backup' : 'Saved snapshot')
                      const target = build ? `build #${build.n}` : `${title.toLowerCase()} from ${savedAt}`
                      const subtitle = build ? [
                        build.endAt ? timeOfDay(build.endAt) : null,
                        build.unfinished ? 'unfinished' : null,
                        build.state === 'failed' ? 'didn’t finish' : build.state === 'unknown' && !snapshot ? 'outcome unknown' : playing ? (game.state === 'changed' ? 'playing now · edited since' : 'playing now') : null,
                        build.state === 'built' && build.buildRef && !snapshot && Array.isArray(snapshots) ? 'no restore point' : null
                      ].filter(Boolean).join(' · ') : backup ? `${savedAt} · ${snapshot.id}` : savedAt

                      return jsxs(
                        'div',
                        {
                          className: current ? 'cs-b-brow on' : 'cs-b-brow',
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
                                        setWorking(true)
                                        try {
                                          if (await onRestore(snapshot, target, build?.title)) {
                                            setOpen(false)
                                          }
                                        } finally {
                                          setWorking(false)
                                        }
                                      },
                                      size: 'sm',
                                      children: working ? 'Restoring…' : build ? `Restore #${build.n}` : 'Restore snapshot'
                                    }),
                                    jsx(Button, { disabled: working, onClick: () => setConfirm(null), size: 'sm', variant: 'ghost', children: 'Cancel' })
                                  ]
                                })
                              : jsxs('span', {
                                  className: 'cs-b-brow-acts',
                                  children: [
                                    build
                                      ? jsx(Button, {
                                          onClick: () => {
                                            setOpen(false)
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
                                            style: { display: 'inline-flex' },
                                            children: jsx(Button, { disabled: busy || working || !snapshot, onClick: () => setConfirm({ key, snapshot }), size: 'sm', variant: 'outline', children: 'Restore' })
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
                : snapshots === null ? null : jsx('p', { className: 'cs-b-sw-empty cs-small cs-faint', children: snapshots === false ? 'Could not load saved builds' : 'No builds yet.' }),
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
