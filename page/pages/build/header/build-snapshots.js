import { callStudioOnly } from '#core/backend.js'
import { RPC_BUILDS } from '#core/rpc.js'

export async function requestBuildHistory(game, stored) {
  const answer = await callStudioOnly(RPC_BUILDS, { game, stored }, 20_000)

  return answer?.ok && Array.isArray(answer.builds) ? answer : null
}

export async function requestBuildSnapshots(game, stored) {
  return (await requestBuildHistory(game, stored))?.builds ?? false
}

/** An exact result reference, or a stored call ID and timestamp corroborated by the backend. */
export function snapshotFor(build, snapshots) {
  if (!Array.isArray(snapshots)) {
    return null
  }

  const matches = snapshots.flatMap(snap => {
    const refs = Array.isArray(snap.buildRefs) ? snap.buildRefs : []
    const calls = Array.isArray(snap.buildCalls) ? snap.buildCalls : []
    const candidates = build.buildRef
      ? [build.buildRef]
      : calls.filter(call => build.resultCall && build.resultCall.id === call.id && build.resultCall.timestamp === call.timestamp).map(call => call.ref)

    return candidates.filter(ref => refs.includes(ref)).map(buildRef => ({ id: String(snap.id), buildRef }))
  })

  return matches.length === 1 ? matches[0] : null
}

const snapshotDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'medium' })

export function snapshotTime(at) {
  return Number.isFinite(at) && Number.isFinite(new Date(at).getTime()) ? snapshotDate.format(at) : null
}

/** A saved set of files belongs to the game even when its conversation is gone. */
export function datedSnapshots(snapshots, rows) {
  const represented = new Map()
  for (const { snapshot } of rows) {
    if (!snapshot) continue
    if (!represented.has(snapshot.id)) represented.set(snapshot.id, new Set())
    represented.get(snapshot.id).add(snapshot.buildRef)
  }
  const manual = []

  for (const saved of Array.isArray(snapshots) ? snapshots : []) {
    const id = String(saved.id)
    const add = (at, backup, buildRef) => {
      const savedAt = snapshotTime(at)
      if (!savedAt) return
      const snapshot = buildRef ? { id, buildRef } : { id }
      manual.push({ key: `snapshot:${id}:${buildRef ?? ''}`, snapshot, at, savedAt, backup })
    }
    const backup = saved.reason === 'before-restore' || Number.isFinite(saved.backup?.at)
    if (backup) add(saved.backup?.at ?? saved.at, true)
    if (!backup && saved.reason !== 'build') continue

    // Unchanged sources can produce several different ROMs. Keep one dated row per
    // distinct output, even when the same files also serve as the undo point.
    const refs = new Set(Array.isArray(saved.buildRefs) ? saved.buildRefs : [])
    const previews = (saved.previews ?? []).filter(item => refs.has(item.ref))
    const inChat = represented.get(id)
    const seen = new Set(previews.filter(item => inChat?.has(item.ref)).map(item => item.sha256))
    for (const item of previews) {
      if (inChat?.has(item.ref) || (seen.has(item.sha256) && !item.live)) continue
      seen.add(item.sha256)
      add(item.at, false, item.ref)
    }
    if (backup || previews.length || inChat) continue
    const ref = [...refs].find(value => typeof value === 'string' && value)
    if (!refs.size || ref) add(saved.at, false, ref)
  }

  manual.sort((a, b) => b.at - a.at)

  // Two distinct copies can have the same displayed time. Give each a human-readable selection.
  const labels = new Map()
  for (const row of manual) {
    const label = `${row.backup}:${row.savedAt}`
    if (!labels.has(label)) labels.set(label, [])
    labels.get(label).push(row)
  }
  for (const group of labels.values()) {
    if (group.length > 1) group.forEach((row, index) => { row.savedAt += ` · ${index + 1} of ${group.length}` })
  }
  return manual
}

// Matching the newest successful chat message is insufficient. A different conversation
// can have built the same game, or the browser may still have an older playable export.
export function historyRows(builds, snapshots, game) {
  const rows = builds.toReversed().map(build => ({ build, key: build.key, snapshot: snapshotFor(build, snapshots) }))
  rows.push(...datedSnapshots(snapshots, rows))
  const copies = new Map((snapshots || []).map(copy => [String(copy.id), copy]))
  const playable = game.web?.sha256 ?? game.rom?.sha256
  for (const row of rows) {
    const copy = copies.get(row.snapshot?.id)
    const preview = copy?.previews?.find(item => item.ref === row.snapshot.buildRef)
    if (preview) {
      row.preview = preview.sha256
      row.live = preview.live
    }
    row.matches = Boolean(playable && (row.preview ?? row.build?.romSha256) === playable)
  }
  const matched = rows.filter(row => row.matches && row.live !== false)
  const exact = matched.filter(row => row.live)
  const candidates = exact.length ? exact : matched
  if (candidates.length === 1 && game.state === 'ready' && (!game.rom || game.rom.sha256 === playable)) {
    candidates[0].current = true
  }
  return rows
}
