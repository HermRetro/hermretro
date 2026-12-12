import { host, jsx, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { buildRpc } from '#pages/build/binding.js'
import { lastSaid, notesMessage } from './art-card.js'
import { BuildProgress } from './build-progress.js'
import { PlanSheet } from './plan-sheet.js'
import { PlanTrack } from './plan-track.js'
import { APPROVED, PICKED_STAGES, STAGE_NAMES } from './plan-view.js'
import { QuestionForm } from './question-form.js'
import { ReviewBar } from './review-bar.js'
import { LevelCard, PlanTail, StageCard } from './stage-card.js'

function approvalMessage(plan, pick, rest) {
  const option = PICKED_STAGES.includes(plan.shown) ? plan.cards[plan.shown]?.options?.[pick] : null
  const what = `${STAGE_NAMES[plan.shown].toLowerCase()}${option ? ` (${option.name})` : ''}`

  return rest ? `${APPROVED}${what}. Skip the rest of the reviews and build the game.` : `${APPROVED}${what}.`
}

const BUSY_PLAN_DEBOUNCE_MS = 150

function usePlan(target, busy, steps) {
  const [plan, setPlan] = useState(null)
  const key = target ? JSON.stringify(target) : null
  const selection = useMemo(() => ({ key, seq: 0 }), [key])
  const active = useRef(null)
  useLayoutEffect(() => {
    active.current = selection
    return () => { active.current = null }
  }, [selection])
  const lastSig = useRef('')
  const prev = useRef({ key: null, busy: false })
  const load = () => {
    if (active.current !== selection) return Promise.resolve()
    const id = ++selection.seq

    if (!key) {
      lastSig.current = ''
      setPlan(null)
      return Promise.resolve()
    }

    return buildRpc({ action: 'plan', ...JSON.parse(key) })
      .then(answer => {
        if (active.current !== selection || id !== selection.seq) {
          return
        }
        const next = answer?.ok ? { key, ...answer.plan } : null
        const sig = next ? JSON.stringify(next) : ''
        if (sig !== lastSig.current) {
          lastSig.current = sig
          setPlan(next)
        }
      })
      .catch(() => {})
  }

  useEffect(() => {
    const stepOnly = prev.current.key === key && prev.current.busy && busy
    prev.current = { key, busy }

    if (!stepOnly) {
      void load()
      return undefined
    }

    const timer = setTimeout(() => void load(), BUSY_PLAN_DEBOUNCE_MS)

    return () => clearTimeout(timer)
  }, [key, busy, steps])

  return [plan?.key === key && plan.all ? plan : null, load, () => active.current === selection]
}

export function usePlanSession({ ctx, game, pending, chat, send, onPlay, playing, onLibraryChanged, hardwareOn }) {
  const target = game ? (game.stages ? { game: game.id } : null) : pending?.stages ? { stored: pending.storedId } : null
  const busy = Boolean(chat?.busy)
  const [found, load, selected] = usePlan(target, busy, target && busy ? (chat?.items?.length ?? 0) : 0)
  const [work, setWork] = useState(false)
  const [pick, setPick] = useState(null)
  const [notes, setNotes] = useState({})
  const shown = found?.shown ?? null

  useEffect(() => {
    setPick(null)
    setNotes({})
  }, [shown])

  useEffect(() => {
    if (target && !busy) {
      onLibraryChanged()
    }
  }, [busy])

  const plan = found
  const options = plan && PICKED_STAGES.includes(shown) ? (plan.cards[shown]?.options ?? []) : []
  const reviewing = Boolean(plan && shown) && !busy
  const noted = Object.keys(notes).length
  const noting = reviewing && shown === 'art'
  const tuning = reviewing && shown === 'level' ? (plan.cards.level?.tuning ?? []) : null
  const aside = useMemo(() => (tuning?.length ? jsx(LevelCard, { tuning }) : null), [tuning])
  const since = plan && reviewing && !plan.building ? lastSaid(chat?.items) : null
  const tailNode = useMemo(() => {
    if (!plan) {
      return null
    }
    let tail = null
    if (plan.building) {
      tail = jsx(BuildProgress, { busy, chat, ctx, game, hardwareOn, onPlay, plan })
    } else if (reviewing && !(playing && tuning?.length)) {
      tail = jsx(StageCard, { game, notes, onPick: setPick, pick, plan, since })
    }
    return tail ? jsx(PlanTail, { children: tail }, plan.building ? 'build' : shown) : null
  }, [plan, busy, plan?.building ? chat : null, ctx, game, hardwareOn, onPlay, reviewing, playing, tuning, notes, pick, since, shown])
  const view = useMemo(() => ({ aside, tail: tailNode }), [aside, tailNode])

  if (!plan) {
    return null
  }

  const approve = async rest => {
    const answer = await buildRpc({ action: 'approve', ...target, pick, rest, review: plan.review, stage: shown }).catch(() => null)

    if (!selected()) return
    if (!answer?.ok) {
      host.notify({ kind: 'error', message: answer?.error ?? 'Could not approve it.' })
    } else {
      void send(approvalMessage(plan, pick, rest))
    }

    void load()
  }

  return {
    ask: plan.questions.length && !busy ? jsx(QuestionForm, { onSend: text => void send(text), questions: plan.questions }, plan.questions.join('\n')) : null,
    notes: noting ? notes : null,
    onNotes: noting ? setNotes : null,
    placeholder: reviewing ? 'Or say what to change…' : null,
    review: reviewing
      ? jsx(ReviewBar, {
          notes: noted,
          onApprove: rest => void approve(rest),
          onNotes: () => {
            void send(notesMessage(notes))
            setNotes({})
          },
          plan,
          ready: !options.length || pick != null
        })
      : null,
    sheet: jsx(PlanSheet, { plan }),
    track: jsx(PlanTrack, { onWork: () => setWork(!work), plan, work }),
    quiet: !work,
    view
  }
}
