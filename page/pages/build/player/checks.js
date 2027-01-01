// The play-test checklist ("Try this") for one build. Items come from the build report: what
// HermRetro play-tested (worth trying yourself), what failed and what it did not test (worth trying
// first). A test-plan check is the same item on every build, whatever its words or result. Ticks
// are the user's own and are kept per game and build. A check the user reported as wrong comes back
// on the next build as "fixed, check it again" until it is ticked. Pure; no React, no storage.
import { questionFor } from './feedback.js'
import { checkLine } from '#pages/build/chat/report.js'

/** Builds kept per game; older ticks are dropped. */
export const KEPT_BUILDS = 12

const keyOf = text => String(text).trim().toLowerCase()

const STATE_OF_RESULT = { passed: 'todo', failed: 'failed', 'not run': 'untested', blocked: 'untested', 'needs review': 'review' }
const ORDER = { failed: 0, untested: 1, review: 1, todo: 2 }

function reportChecks(report) {
  const lines = (list, state) => (list ?? []).map(text => ({ key: keyOf(text), text, state }))
  const planned = (report?.checks ?? []).map(check => {
    const key = `#${keyOf(check.id)}`
    const state = STATE_OF_RESULT[check.result] ?? 'untested'
    const asked = state === 'todo' && questionFor({ key }, report)
    return { key, text: checkLine(check), state: asked ? 'review' : state }
  })
  const seen = new Set()

  return [...lines(report?.untested, 'untested'), ...planned, ...lines(report?.tested, 'todo')]
    .filter(item => item.key && !seen.has(item.key) && seen.add(item.key))
    .sort((a, b) => ORDER[a.state] - ORDER[b.state])
}

/** One build's saved state: { ticks: {key: true}, reported: {key: text} }. */
const emptyBuild = () => ({ ticks: {}, reported: {} })

export function checklist(report, n, saved = {}) {
  const own = saved[n] ?? emptyBuild()
  const status = (key, fallback) => own.ticks[key] ? 'done' : own.reported[key] ? 'reported' : own.notes?.[key] ? 'noted' : fallback
  const items = []
  const keys = new Set()

  for (const [from, entry] of Object.entries(saved)) {
    if (Number(from) >= n) {
      continue
    }

    for (const [key, text] of Object.entries(entry.reported ?? {})) {
      // Ticked after the report (on that build or a later one) and before this one: settled. Ticked on
      // this one: shown done.
      const settled = Object.entries(saved).some(([later, value]) => Number(later) >= Number(from) && Number(later) < n && value.ticks?.[key])

      if (!settled && !keys.has(key)) {
        keys.add(key)
        items.push({ key, text, state: status(key, 'fixed'), from: Number(from) })
      }
    }
  }

  for (const check of reportChecks(report)) {
    if (keys.has(check.key)) {
      continue
    }

    keys.add(check.key)

    const state = status(check.key, check.state)

    items.push({ key: check.key, text: check.text, state })
  }

  return items
}

export function withTick(saved, n, key, ticked) {
  const own = saved[n] ?? emptyBuild()
  const ticks = { ...own.ticks }

  if (ticked) {
    ticks[key] = true
  } else {
    delete ticks[key]
  }

  return trim({ ...saved, [n]: { ...own, ticks } })
}

export function withReport(saved, n, key, text) {
  const own = saved[n] ?? emptyBuild()
  const ticks = { ...own.ticks }

  delete ticks[key]

  return trim({ ...saved, [n]: { ...own, ticks, reported: { ...own.reported, [key]: text } } })
}

// A note answers the question for this build without marking a pass or filing a bug.
export function withNote(saved, n, key) {
  const own = saved[n] ?? emptyBuild()
  return trim({ ...saved, [n]: { ...own, notes: { ...own.notes, [key]: true } } })
}

function trim(saved) {
  const builds = Object.keys(saved)
    .map(Number)
    .sort((a, b) => b - a)

  return Object.fromEntries(builds.slice(0, KEPT_BUILDS).map(n => [n, saved[n]]))
}
