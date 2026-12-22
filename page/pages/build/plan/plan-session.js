import { host, jsx, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { buildRpc } from '#pages/build/chat/binding.js'
import { GameDesign } from './game-design.jsx'
import { injectBuildDraft } from '#pages/build/chat/store.js'
import { shortTool } from '#pages/build/transcript/step-words.js'
import { GuidedBuild } from './guided-build.jsx'
import { Decisions, GuidedReview } from './guided-review.jsx'
import { GuidedRecovery, recoveryFor } from './guided-recovery.jsx'
import { GuidedQuestions } from './guided-questions.jsx'
import { lastSaid, notesMessage } from './art-card.js'
import { BuildProgress } from './build-progress.js'
import { LevelCard, PlanTail, ReviewBar, StageCard } from './plan-cards.js'
import { APPROVED, PICKED_STAGES, PlanSheet, PlanTrack, STAGE_NAMES } from './plan-view.js'
import { QuestionForm } from './question-form.js'

function approvalMessage(plan, { pick, rest, audio }, builds) {
  const card = plan.cards[plan.shown]
  let choice = PICKED_STAGES.includes(plan.shown) ? card?.options?.[pick]?.name : null
  if (plan.guided && plan.shown === 'art' && audio) {
    choice = Object.entries(audio)
      .map(([key, indices]) => {
        if (indices === 'auto') return key === 'music' ? 'Music delegated' : 'Effects delegated'
        const count = indices === 'off' ? 0 : Array.isArray(indices) ? indices.length : 1
        return count + ' ' + (key === 'music' ? 'track' : 'effect') + (count === 1 ? '' : 's')
      })
      .join(' · ')
  }
  if (plan.guided && plan.shown === 'level') {
    const build = builds.findLast((entry) => entry.state === 'built')
    const muted = Object.entries(audio ?? {}).flatMap(([key, kept]) =>
      card.sounds[key].filter((_, index) => kept === 'off' || (Array.isArray(kept) && !kept.includes(index))).map((cue) => cue.name)
    )
    choice = [card.name, build && 'Build ' + String(build.n).padStart(2, '0'), muted.length && 'Muted: ' + muted.join(', ')]
      .filter(Boolean)
      .join(' · ')
  }
  if (plan.shown === 'presentation') {
    const { title, cover } = pick
    choice = `title #${title + 1} ${card.title[title].name}, cover #${cover + 1} ${card.cover[cover].name}`
  }
  const what = `${STAGE_NAMES[plan.shown].toLowerCase()}${choice ? ` (${choice})` : ''}`

  return rest ? `${APPROVED}${what}. Skip the rest of the reviews and build the game.` : `${APPROVED}${what}.`
}

const BUSY_PLAN_DEBOUNCE_MS = 150
const PLAN_TOOLS = new Set(['plan_ask', 'plan_review', 'plan_progress', 'present_game', 'rom_build', 'web_build'])

function planStepsCount(items) {
  if (!items?.length) return 0
  let count = 0
  let turnStarted = false
  for (const item of items) {
    if (item.kind === 'user') {
      turnStarted = false
      continue
    }
    // Count the first item after each user turn so pre_llm_call closing a delivered plan is picked up promptly.
    if (!turnStarted) {
      turnStarted = true
      count += 1
    }
    if (item.kind !== 'tools') continue
    for (const tool of item.tools) {
      if (tool.state !== 'running' && PLAN_TOOLS.has(shortTool(tool.name))) count += 1
    }
  }
  return count
}

function usePlan(target, busy, steps, failedEnd) {
  const [checked, setChecked] = useState(null)
  const [plan, setPlan] = useState(null)
  const key = target ? JSON.stringify(target) : null
  const selection = useMemo(() => ({ key, seq: 0 }), [key])
  const active = useRef(null)
  useLayoutEffect(() => {
    active.current = selection
    return () => {
      active.current = null
    }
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
      .then((answer) => {
        if (active.current !== selection || id !== selection.seq) {
          return
        }
        const next = answer?.ok ? { key, ...answer.plan } : null
        setChecked(failedEnd)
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
  }, [key, busy, steps, failedEnd])

  return [plan?.key === key && plan.all ? plan : null, load, checked]
}

export function usePlanSession({
  builds: settled = [],
  liveBuilds,
  onShowGames,
  stop,
  ctx,
  game,
  pending,
  chat,
  send,
  onPlay,
  playing,
  onLibraryChanged,
  hardwareOn
}) {
  const target = game
    ? game.stages
      ? { game: game.id, ...(game.stages.guided ? { stored: game.session?.storedId } : {}) }
      : null
    : pending?.stages
      ? { stored: pending.storedId }
      : null
  const busy = Boolean(chat?.busy)
  const planSteps = target && busy ? planStepsCount(chat?.items) : 0
  const failure = target && recoveryFor(chat)
  const [found, load, checked] = usePlan(target, busy, planSteps, failure?.end)
  const [work, setWork] = useState(false)
  const [pick, setPick] = useState(null)
  const [notes, setNotes] = useState({})
  const [decisions, setDecisions] = useState(false)
  const [sheet, setSheet] = useState(false)
  const [replied, setReplied] = useState(null)
  const sending = useRef(new Set())
  const shown = found?.shown ?? null
  const revision = JSON.stringify([found?.key, found?.review, shown])

  useLayoutEffect(() => {
    setPick(null)
    setNotes({})
    setDecisions(false)
  }, [revision])
  useLayoutEffect(() => {
    setSheet(false)
    setWork(false)
  }, [found?.key])

  // A card shown mid-turn needs the project, art and build made since the turn began.
  useEffect(() => {
    if (shown && busy) onLibraryChanged()
  }, [revision])

  const wasBusy = useRef(busy)
  useEffect(() => {
    if (wasBusy.current && !busy && target) onLibraryChanged()
    wasBusy.current = busy
  }, [busy])

  const plan = found
  if (!plan) return null
  const guided = Boolean(plan.guided)
  const open = !busy || (Boolean(plan.ahead) && revision !== replied)
  const reviewing = Boolean(shown) && open && (shown === 'brief' || Boolean(game))
  const builds = busy && reviewing ? liveBuilds : settled
  const stored = game?.session?.storedId ?? pending?.storedId
  const asking = open && plan.questions.length > 0
  const withdraw = async () => {
    await buildRpc({ action: 'withdraw', ...target, stored, review: plan.review })
    setReplied(revision)
  }
  const answer = async (text, attachments, shownText, options) => {
    if (!reviewing && !asking) return send(text, attachments, shownText, options)
    if (sending.current.has(revision)) return false
    sending.current.add(revision)
    if (!busy) setReplied(revision)
    try {
      const sent = await send(text, attachments, shownText, { ...options, now: true, first: withdraw })
      if (sent === false) setReplied(null)
      return sent
    } finally {
      sending.current.delete(revision)
      void load()
    }
  }
  const mutate = async (action, values) => {
    if (sending.current.has(revision)) return
    sending.current.add(revision)
    try {
      const reply = await buildRpc({ action, ...target, ...(guided ? { stored } : {}), stage: shown, review: plan.review, ...values })
      if (!reply?.ok) throw new Error(reply?.error ?? 'Review unavailable.')
      if (action === 'approve') {
        const text = values.delegate
          ? 'Decide the ' + STAGE_NAMES[shown].toLowerCase() + ' for me and continue.'
          : approvalMessage(plan, values, builds)
        if ((await send(text, [], text, { now: true })) === false) host.notify({ kind: 'error', message: 'Decision saved. Send a message to continue.' })
      }
    } catch (error) {
      host.notify({ kind: 'error', message: error.message })
    } finally {
      await load()
      sending.current.delete(revision)
    }
  }
  const options = PICKED_STAGES.includes(shown) ? (plan.cards[shown]?.options ?? []) : []
  const tuning = !guided && reviewing && shown === 'level' ? plan.cards.level?.tuning : null
  const aside = tuning?.length ? jsx(LevelCard, { tuning, onEdit: null }) : null
  const since = reviewing ? lastSaid(chat?.items) : null
  let tail = null
  if (guided && decisions && !reviewing && !busy) {
    tail = jsx(Decisions, { plan, game, change: false, back: () => setDecisions(false) })
  } else if (plan.building) {
    tail = jsx(guided ? GuidedBuild : BuildProgress, {
      builds,
      stop,
      onShowGames,
      busy,
      chat,
      ctx,
      game,
      hardwareOn,
      onPlay,
      plan,
      send,
      stored,
      work,
      onWork: () => setWork(!work)
    })
  } else if (plan && guided && asking) {
    tail = jsx(GuidedQuestions, { plan, send: answer })
  } else if (plan && guided && reviewing) {
    tail = jsx(GuidedReview, {
      plan,
      game,
      chat,
      notes,
      setNotes,
      ctx,
      builds,
      onPlay,
      since,
      send: answer,
      decisions,
      closeDecisions: () => setDecisions(false),
      onStale: load,
      onSave: (skip) => void mutate('preferences', { skip }),
      onApprove: (values) => void mutate('approve', values),
      onRevisit: (stage) => void mutate('revisit', { stage })
    })
  } else if (guided && failure && checked === failure.end && !shown) {
    tail = jsx(GuidedRecovery, { stored, plan, failure })
  } else if (reviewing && !(playing && aside)) {
    tail = jsx(StageCard, { game, notes, onPick: setPick, pick, plan, since })
  }
  const noting = reviewing && shown === 'art'
  const noted = Object.keys(notes).length
  return {
    answer,
    ask: !guided && asking ? jsx(QuestionForm, { onSend: send, questions: plan.questions }, revision) : null,
    notes: noting ? notes : null,
    onNotes: noting ? setNotes : null,
    placeholder: guided ? 'Message HermRetro…' : reviewing ? 'Or say what to change…' : null,
    review:
      !guided && reviewing
        ? jsx(ReviewBar, {
            notes: noted,
            onApprove: (rest) => void mutate('approve', { pick, rest }),
            onNotes: () => void send(notesMessage(notes)),
            plan,
            ready: !options.length || pick != null
          })
        : null,
    sheet: guided
      ? sheet &&
        jsx(GameDesign, {
          plan,
          game,
          close: () => setSheet(false),
          edit: () => {
            setSheet(false)
            injectBuildDraft(stored, 'Change the game design: ')
          },
          decisions:
            reviewing && plan.approved.length
              ? () => {
                  setDecisions(true)
                  setSheet(false)
                }
              : null
        })
      : jsx(PlanSheet, { plan, open: sheet }),
    track: jsx(PlanTrack, {
      onWork: () => setWork(!work),
      work,
      plan,
      decisions,
      onSheet: () => setSheet(!sheet),
      sheet,
      onDecisions: guided && !busy && (reviewing || plan.delivered) && plan.approved.length ? () => setDecisions(!decisions) : null
    }),
    quiet: !work,
    view: {
      aside,
      session: guided ? plan : null,
      guided: guided && reviewing && shown === 'level',
      tail: tail ? jsx(PlanTail, { children: tail, follow: guided }, plan.delivered ? revision + ':ready' : revision) : null
    }
  }
}
