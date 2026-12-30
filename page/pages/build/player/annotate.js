import { host, useCallback, useEffect, useState } from '#sdk'
import { attachToBuild } from '#pages/build/composer/composer.js'
import { saveCapture } from '#areas/player/index.js'
import { CMD } from '#shared/player/protocol.js'
import { targetRect } from '#shared/player/targets.js'
import { markAttachments } from './feedback.js'

export function useAnnotate(bridge) {
  const [notes, setNotes] = useState({})
  const active = bridge.frame.annotating

  useEffect(() => {
    if (!active) {
      setNotes({})
    }
  }, [active])

  return {
    active,
    marks: active ? bridge.marks : [],
    notes,
    setNote: useCallback((id, text) => setNotes(current => ({ ...current, [id]: text })), []),
    start: () => bridge.send(CMD.ANNOTATE, { on: true }),
    cancel: () => bridge.send(CMD.ANNOTATE, { on: false }),
    setColor: (id, index, value) => bridge.send(CMD.MARK_COLOR, { id, index, value }),
    remove: id => bridge.send(CMD.MARK_REMOVE, { id })
  }
}

export function markPosition(metadata) {
  const rect = targetRect(metadata)

  return rect ? `at ${rect.x}, ${rect.y} \u00b7 ${rect.w} \u00d7 ${rect.h}` : ''
}

export async function sendMarks({ bridge, game, stored, build, notes, canUseBackend, sameFrame, defer }) {
  if (!canUseBackend()) return
  const taken = await bridge.takeMarks()
  if (!sameFrame()) return

  if (!taken) {
    host.notify({ kind: 'warning', message: 'The game did not hand over the marks in time. Mark them again, then Add to message.' })

    return
  }

  if (!taken.marks.length) {
    return
  }

  let capture = null
  const submit = async () => {
    if (!sameFrame()) return
    if (canUseBackend()) capture ??= await saveCapture(game, taken.image)
    if (!sameFrame()) return
    if (!canUseBackend()) {
      defer(submit)
      return
    }

    attachMarks({ stored, build, notes, taken, capture })
  }

  await submit()
}

function attachMarks({ stored, build, notes, taken, capture }) {
  const { path, failure } = capture
  const attachments = markAttachments(taken.marks, path, build)
  const text = taken.marks.map(mark => `${mark.n}. ${(notes[mark.id] ?? '').trim()}`).join('\n')

  attachToBuild(stored, attachments, text)

  if (failure) {
    host.notify({ kind: 'warning', message: `The frame was not saved: ${failure}` })
  }
}
