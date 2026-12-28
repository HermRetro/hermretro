import { host, jsx, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { buildRpc } from '#pages/build/chat/binding.js'
import { GameDesign } from './game-design.jsx'
import { injectBuildDraft } from '#pages/build/chat/store.js'
import { shortTool } from '#pages/build/transcript/step-words.js'
import { GuidedBuild } from './guided-build.jsx'
import { GuidedReview } from './guided-review.jsx'
import { Decisions } from './decisions.jsx'
import { GuidedRecovery, recoveryFor } from './guided-recovery.jsx'
import { GuidedQuestions } from './guided-questions.jsx'
import { canPlayInBuild } from '#pages/build/player/play-card.js'
import { lastSaid, notesMessage } from './art-card.js'
import { BuildProgress } from './build-progress.js'
import { LevelCard, PlanTail, ReviewBar, StageCard } from './plan-cards.js'
import { approvalMessage } from './approval.js'
import { PICKED_STAGES, PlanSheet, PlanTrack, STAGE_NAMES } from './plan-view.js'
import { QuestionForm } from './question-form.js'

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
    // Count the first item after each user turn so we pick up a new edit after delivery.
    if (!turnStarted) {
      turnStarted = true
      count += 1
    }
    if (item.kind !== 'tools') continue
    for (const tool of item.tools) {
      if (tool.state !== 'running' && (tool.info?.guidedPlaytest || PLAN_TOOLS.has(shortTool(tool.name)))) count += 1
    }
  }
  return count
}

function usePlan(target, busy, steps, failedEnd) {
  const [checked, setChecked] = useState(null)
  const [plan, setPlan] = useState(null)
  const key = target ? JSON.stringify(target) : null
  // A new project replaces its pending entry mid-turn. Reload from the new target,
  // but keep the same conversation's card mounted until its review changes.
  const owner = target?.stored ? 'stored:' + target.stored : key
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
        const next = answer?.ok ? { key: owner, ...answer.plan } : null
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

  return [plan?.key === owner && plan.all ? plan : null, load, checked]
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
  const [stale, setStale] = useState(null)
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
    const firstQuestion = !game && (found?.live || found?.approved?.includes('brief')) && found.questions.length
    if (busy && (shown || found?.trySample || firstQuestion)) onLibraryChanged()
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
  const reviewing = Boolean(shown) && open && (shown === 'brief' || shown === 'proposal' || Boolean(game))
  const builds = busy && reviewing ? liveBuilds : settled
  const stored = game?.session?.storedId ?? pending?.storedId
  const asking = open && plan.questions.length > 0
  const withdraw = async () => {
    const reply = await buildRpc({ action: 'withdraw', ...target, stored, review: plan.review })
    if (!reply?.ok) throw new Error('Review unavailable.')
    setReplied(revision)
  }
  const answer = (text, attachments, shownText, options) => {
    if (plan.continuous && !options?.retryInPlayer) {
      return send(text, attachments, shownText, reviewing || asking ? { ...options, now: true } : options)
    }
    return requestChanges(text, attachments, shownText, options)
  }
  const requestChanges = async (text, attachments, shownText, options) => {
    if (!reviewing && !asking) return send(text, attachments, shownText, options)
    if (sending.current.has(revision)) return false
    sending.current.add(revision)
    if (!busy && !plan.continuous) setReplied(revision)
    try {
      const sent = await send(text, attachments, shownText, { ...options, now: true, first: busy || plan.continuous ? withdraw : undefined })
      if (sent === false) setReplied(null)
      return sent
    } finally {
      sending.current.delete(revision)
      void load()
    }
  }
  const mutate = async (action, values, message) => {
    if (sending.current.has(revision)) return
    sending.current.add(revision)
    try {
      const reply = await buildRpc({ action, ...target, ...(guided ? { stored } : {}), stage: shown, review: plan.review, ...values })
      if (!reply?.ok) throw new Error(reply?.error ?? 'Review unavailable.')
      if (action === 'approve' || action === 'answer') {
        setReplied(revision)
        const text = message ?? (values.delegate
          ? 'Decide the ' + (plan.continuous && shown === 'level' ? 'playtest' : STAGE_NAMES[shown].toLowerCase()) + ' for me and continue.'
          : approvalMessage(plan, values, builds))
        if ((await send(text, [], text, { now: true })) === false) host.notify({ kind: 'error', message: 'Decision saved. Send a message to continue.' })
      }
    } catch (error) {
      if (action === 'answer' && error.code === 'STALE') setStale(revision)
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
  const onSave = (skip) => void mutate('preferences', { skip })
  const onRevisit = (stage, decision, topics) => void mutate('revisit', { stage, decision, ...(topics ? { topics } : {}) })
  const onAnswer = plan.continuous ? (answers, message) => void mutate('answer', { answers }, message) : null
  const hasDecisions = plan.live || plan.approved.length || plan.decisions?.length
  const showBuild = plan.building && (!plan.continuous || plan.delivered || busy || plan.openTopics?.length || plan.tasks.length || game?.state === 'failed')
  if (guided && decisions && !reviewing && !busy) {
    tail = jsx(Decisions, { plan, game, change: plan.continuous, back: () => setDecisions(false), onSave, onRevisit, send: requestChanges })
  } else if (guided && failure && checked === failure.end && !shown && !asking) {
    tail = jsx(GuidedRecovery, { stored, plan, failure })
  } else if (showBuild) {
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
    const subject = plan.live && plan.subjects?.[0]
    const refresh = () => requestChanges(`Refresh ${subject ? JSON.stringify(subject) : 'these choices'} with current examples from my game.`)
    const tryGame = plan.trySample && canPlayInBuild(game) ? onPlay : null
    const back = plan.backToBrief ? () => onRevisit('brief') : null
    tail = jsx(GuidedQuestions, { plan, game, refresh, stale: stale === revision, tryGame, send: answer, onAnswer, back }, revision)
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
      send: requestChanges,
      decisions,
      closeDecisions: () => setDecisions(false),
      onStale: load,
      onSave,
      onApprove: (values) => void mutate('approve', values),
      onRevisit
    })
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
          steer: plan.live && !plan.shown && !plan.questions.length
            ? (topics, finish) => mutate('preferences', { skip: plan.delegated, topics, finish })
            : null,
          edit: () => {
            setSheet(false)
            injectBuildDraft(stored, 'Change the game design: ')
          },
          decisions:
            !asking && (reviewing || (plan.continuous && !busy)) && hasDecisions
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
      onDecisions: guided && !busy && !asking && (reviewing || plan.delivered || plan.continuous) && hasDecisions ? () => setDecisions(!decisions) : null
    }),
    quiet: !work,
    view: {
      aside,
      session: guided ? plan : null,
      allowPlay: plan.continuous && !tail,
      guided: guided && reviewing && shown === 'level',
      tail: tail ? jsx(PlanTail, { children: tail, follow: guided }, plan.delivered ? revision + ':ready' : revision) : null
    }
  }
}
