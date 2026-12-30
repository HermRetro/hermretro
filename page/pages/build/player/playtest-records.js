import { studioConnection } from '#core/routing.js'
import { playableIdentity } from '#areas/player/index.js'
import { remember } from '#shared/storage.js'
import { KEPT_BUILDS, withNote, withReport, withTick } from './checks.js'

const KEY = 'playtest'
const KEPT_CHATS = 40

// The shelf describes the launcher. An open player may still be showing
// a different build, so the frame's identity takes precedence once loaded.
export function playtestRecord(ctx, game, build, conversation, player) {
  const thread = conversation ?? game.buildSession ?? game.session?.storedId
  const playable = player?.url ? player.buildId ?? player.romSha256 : playableIdentity(game)
  const scope = JSON.stringify([studioConnection(), ctx.workspace, game.id, game.projectRoot, thread])
  const identity = playable ? JSON.stringify([build?.buildRef, playable]) : null
  return { scope, identity, n: build?.n }
}

function readAll(ctx) {
  try {
    const data = ctx.storage.get(KEY, null)
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {}
  } catch {
    // A temporary read failure must not let a new answer overwrite every conversation.
    return null
  }
}

function records(data, scope) {
  const rows = data?.[scope]
  if (!Array.isArray(rows)) return []
  return rows.filter(row => Number.isInteger(row?.n) && typeof row.identity === 'string' && row.answers?.ticks && row.answers?.reported)
}

// Previous reports become rechecks in this conversation. Only this exact
// build owns completed checks. Legacy game/number-only ticks have no proof.
export function savedChecks(ctx, { scope, identity, n }) {
  if (!n || !identity) return {}
  const saved = {}
  for (const row of records(readAll(ctx), scope)) {
    if (row.n < n || (row.n === n && row.identity === identity)) saved[row.n] = row.answers
  }
  return saved
}

export function rememberChecks(ctx, { scope, identity, n }, answers) {
  if (!n || !identity || !answers.some(answer => answer.item?.key)) return true
  const data = readAll(ctx)
  if (!data) return false
  const rows = records(data, scope)
  const own = rows.find(row => row.n === n && row.identity === identity)
  let saved = own ? { [n]: own.answers } : {}
  for (const { item, outcome } of answers) {
    if (!item?.key) continue
    if (!outcome) saved = withNote(saved, n, item.key)
    else saved = outcome === 'works'
      ? withTick(saved, n, item.key, true)
      : withReport(saved, n, item.key, item.text)
  }
  const recent = rows.filter(row => row !== own).slice(-(KEPT_BUILDS - 1))
  recent.push({ n, identity, answers: saved[n] })
  const others = Object.entries(data).filter(([key]) => key !== scope)
  return remember(ctx, KEY, Object.fromEntries([...others.slice(-(KEPT_CHATS - 1)), [scope, recent]]))
}
