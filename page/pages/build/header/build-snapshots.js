import { callStudioOnly } from '#core/backend.js'
import { RPC_BUILDS } from '#core/rpc.js'

export async function requestBuildHistory(game, stored, checkRef = null) {
  const params = checkRef ? { game, checkRef } : { game, stored }
  const answer = await callStudioOnly(RPC_BUILDS, params, 20_000)
  // Earlier gateways ignore checkRef and send the full list.
  return answer?.ok && (Array.isArray(answer.builds) || (checkRef && typeof answer.kept === 'boolean')) ? answer : null
}

export async function requestBuildSnapshots(game, stored) {
  const answer = await callStudioOnly(RPC_BUILDS, { game, stored, evidenceOnly: true }, 20_000)
  return answer?.ok && Array.isArray(answer.builds) ? answer.builds : false
}

// An ambiguous reference or compact result cannot safely select a snapshot.
function unique(map, key, value) {
  map.set(key, map.has(key) ? null : value)
}

/** Index each exact match once, even if thousands of builds reused one set of files. */
export function snapshotLookup(snapshots) {
  const byRef = new Map()
  const byCall = new Map()
  for (const snap of Array.isArray(snapshots) ? snapshots : []) {
    const id = String(snap.id)
    const refs = new Set(Array.isArray(snap.buildRefs) ? snap.buildRefs : [])
    for (const buildRef of refs) unique(byRef, buildRef, { id, buildRef })
    for (const { id: callId, ref, timestamp } of Array.isArray(snap.buildCalls) ? snap.buildCalls : []) {
      if (!callId || !refs.has(ref) || !Number.isFinite(timestamp)) continue
      if (!byCall.has(callId)) byCall.set(callId, new Map())
      unique(byCall.get(callId), timestamp, { id, buildRef: ref })
    }
  }
  return ({ buildRef, resultCall }) => buildRef
    ? byRef.get(buildRef) ?? null
    : byCall.get(resultCall?.id)?.get(resultCall?.timestamp) ?? null
}

export function snapshotFor(build, snapshots) {
  return snapshotLookup(snapshots)(build)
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

export function verifiedNumber(builds, game, current) {
  if (!current?.ref || !current.sha256 || game.rom?.sha256 !== current.sha256 ||
    (game.web && game.web.sha256 !== current.sha256)) return null
  const matches = builds.filter(build => build.state === 'built' && build.buildRef === current.ref &&
    (!build.romSha256 || build.romSha256 === current.sha256))
  return matches.length === 1 ? matches[0].n : null
}

// Matching the newest successful chat message is insufficient. A different conversation
// can have built the same game, or the browser may still have an older playable export.
export function historyRows(builds, snapshots, game) {
  const lookup = snapshotLookup(snapshots)
  const rows = builds.toReversed().map(build => ({ build, key: build.key, snapshot: lookup(build) }))
  rows.push(...datedSnapshots(snapshots, rows))
  const previews = new Map()
  for (const copy of snapshots || []) {
    if (copy.previews?.length) previews.set(String(copy.id), new Map(copy.previews.map(item => [item.ref, item])))
  }
  const playable = game.web?.sha256 ?? game.rom?.sha256
  for (const row of rows) {
    const preview = previews.get(row.snapshot?.id)?.get(row.snapshot?.buildRef)
    if (preview) {
      row.preview = preview.sha256
      row.live = preview.live
    }
    row.matches = Boolean(playable && (row.preview ?? row.build?.romSha256) === playable)
  }
  // Legacy listings have no file stamps. Never fall back to an unstamped chat
  // result when a stamped output has since been replaced or the request failed.
  const stamped = rows.some(row => row.live !== undefined)
  const candidates = rows.filter(row => row.matches && row.snapshot && (!stamped || row.live))
  if (candidates.length === 1 && game.state === 'ready' && (!game.rom || game.rom.sha256 === playable)) {
    candidates[0].current = true
  }
  return rows
}
