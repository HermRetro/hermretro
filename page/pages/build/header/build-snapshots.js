import { callStudioOnly } from '#core/backend.js'
import { RPC_BUILDS } from '#core/rpc.js'

export async function requestBuildSnapshots(game, stored) {
  const answer = await callStudioOnly(RPC_BUILDS, { game, stored }, 20_000)

  return answer?.ok && Array.isArray(answer.builds) ? answer.builds : false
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
  const represented = new Set(rows.map(row => row.snapshot?.id))
  const manual = []

  for (const saved of Array.isArray(snapshots) ? snapshots : []) {
    const id = String(saved.id)
    const backup = saved.reason === 'before-restore' || Number.isFinite(saved.backup?.at)
    const at = Number.isFinite(saved.backup?.at) ? saved.backup.at : saved.at
    if (!backup && (saved.reason !== 'build' || represented.has(id))) continue
    const savedAt = snapshotTime(at)
    if (!savedAt) continue

    // Any recorded reference pins this same copy on restore. It never assigns a build number.
    const refs = !backup && Array.isArray(saved.buildRefs) ? saved.buildRefs : []
    const ref = refs.find(value => typeof value === 'string' && value)
    if (refs.length && !ref) continue
    const snapshot = ref ? { id, buildRef: ref } : { id }

    manual.push({ key: `snapshot:${id}`, snapshot, at, savedAt, backup })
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
