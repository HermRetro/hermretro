import { atom, host, useEffect, useRef, useState, useValue } from '#sdk'
import { saveCapture } from '#areas/player/index.js'
import { checklist } from './checks.js'
import { rememberChecks, savedChecks } from './playtest-records.js'
import { feedbackFrames, messageFor, promptFor } from './feedback.js'

// A send takes the inline frame out of the transcript before the gateway replies. Keep unsent
// notes in memory across that handoff and closing/reopening the player. Never store frames on disk as drafts.
const sessions = new Map()

export const playtestKey = (target, game, stored, build, rom) => JSON.stringify([target, game, stored, build, rom])

// Either the composer or the player can start the conversation. Only move this game's
// unbound sessions on the same gateway, preserving each ROM's separate drafts.
export function bindPlaytest(target, game, stored) {
  for (const [key, session] of [...sessions]) {
    const [gateway, id, conversation, build, rom] = JSON.parse(key)
    if (gateway !== target || id !== game || conversation !== null) continue
    sessions.delete(key)
    sessions.set(playtestKey(target, game, stored, build, rom), session)
  }
}

function sessionFor(key) {
  const session = sessions.get(key) ?? atom({ entries: [], sending: false })
  sessions.delete(key)
  sessions.set(key, session)
  if (sessions.size > 6) sessions.delete(sessions.keys().next().value)
  return session
}

export function levelReport(card) {
  const prompts = card?.playtest
  if (!prompts?.length) return null
  return {
    level: true,
    untested: prompts,
    questions: prompts.map(question => ({ check: question, question, works: 'Yes', issues: ['No'] }))
  }
}

export function playtestChecks(ctx, record, report) {
  const saved = savedChecks(ctx, record)
  const ids = new Map(report?.checks?.map(check => ['#' + check.id.toLowerCase(), check.id]))
  // Keep past drafts in Review when a revised report reuses the same check ID.
  const items = checklist(report, record.n, saved).map(item => {
    const prompt = promptFor(item, report)
    return { ...item, planId: ids.get(item.key), prompt, draftKey: JSON.stringify([item.key, prompt]), level: report?.level }
  })
  return { items, pending: items.filter(item => ['fixed', 'failed', 'untested', 'review'].includes(item.state)) }
}

export function usePlaytest({ ctx, game, build, record, items, sessionKey, onSend, canUseBackend, frameRef }) {
  const [session] = useState(() => sessionFor(sessionKey))
  const { entries, sending } = useValue(session)
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])
  const answers = entries.map(([, value]) => value).filter(value => value.text.trim())
  const update = (key, answer) => {
    const state = session.get()
    if (state.sending) return
    const next = new Map(state.entries)
    if (answer) next.set(key, answer)
    else next.delete(key)
    session.set({ entries: [...next], sending: false })
  }

  const send = async () => {
    if (!canUseBackend() || session.get().sending || !answers.length) return false
    const frame = frameRef.current
    const current = () => mounted.current && frame && frameRef.current === frame && canUseBackend()
    const attachments = []
    // Saving again gives the frame a different path and changes the prompt. Keep successful
    // captures with this draft until it is edited or accepted, including across a player remount.
    const paths = new Map(session.get().paths)
    session.set({ entries, sending: true })
    try {
      for (const { image, items: numbers } of feedbackFrames(answers)) {
        if (!current()) return false
        if (!paths.has(image)) {
          const { path, failure } = await saveCapture(game, image)
          if (!path) {
            host.notify({ kind: 'warning', message: 'Could not attach frame: ' + failure })
            return false
          }
          paths.set(image, path)
        }
        const path = paths.get(image)
        const name = 'Frame ' + numbers[0]
        const detail = 'Frame for ' + (numbers.length > 1 ? 'items ' : 'item ') + numbers.join(', ') + ': ' + path
        attachments.push({ path, name, image, detail })
      }
      if (!current()) return false
      const text = messageFor(game, build, answers, true)
      const shown = messageFor(game, build, answers)
      const options = { mustLand: true, retryInPlayer: true }
      if (!await onSend(text, shown, attachments, options)) return false
      session.set({ entries: [], sending: false })
      if (build) {
        const currentKeys = new Set(items.map(item => item.draftKey))
        // Sending an answer closes the level's card, so a retry no longer finds its question listed.
        const accepted = answers.filter(({ item }) => item?.level || currentKeys.has(item?.draftKey))
        if (!rememberChecks(ctx, record, accepted)) {
          host.notify({ kind: 'warning', message: 'Feedback sent. Could not save checkmarks.' })
        }
      }
      return true
    } finally {
      if (session.get().sending) session.set({ entries, sending: false, paths })
    }
  }

  return { answers, update, drafts: new Map(entries), sending, send }
}
