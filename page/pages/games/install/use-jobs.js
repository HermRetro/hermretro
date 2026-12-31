// Each job is started with a request id the page keeps first (ctx.storage), so a lost answer, a reload or a reconnect
// finds the same job with game_jobs.
import { atom, host, randomUuid, useEffect, useQuery, useQueryClient, useValue } from '#sdk'
import { createRegistration, emit } from '#core/events.js'
import { callStudioOnly, describeRequestError, studioError } from '#core/backend.js'
import { ID } from '#core/ids.js'
import { routingVisit, StudioProfileMissing } from '#core/routing.js'
import { RPC_GAME_GO_BACK, RPC_GAME_INSTALL, RPC_GAME_JOBS, RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP, RPC_GAME_UPDATE } from '#core/rpc.js'
import { revealOrCopy } from '#shared/ui/links.js'
import { finishSwap, holdForSwap, restoreSwap } from '#areas/player/index.js'
import { hasReader, sameJob, useJobReader, watchTransfers } from './job-reader.js'

// ctx.storage: { requestId: { method, params, sentAt? } } of the jobs this page started and has not settled yet
// (sentAt: when its start was answered, or failed on the way). OURS holds the same, so what shows them renders again
// when it changes. SENDING: the request ids whose start is on its way now. SHARING: the games whose Share dialog is open.
const STARTED = 'gameJobs'
const OURS = atom(null)
const SENDING = new Set()
const SHARING = new Map()
const JOBS = atom({})
const SHELF_JOBS = atom({})
const ended = new Set()
const swaps = new Map()
const sharing = method => method === RPC_GAME_SHARE || method === RPC_GAME_SHARE_SETUP
// Bumped when a job ends or the update check saw something: the shelf reads the library again.
const STALE = atom(0)
const refreshed = new WeakMap()
const activeByGame = new WeakMap()

const LABELS = { build: 'Building…', remix: 'Copying…', install: 'Installing…', update: 'Updating…', go_back: 'Going back…', delete: 'Deleting…' }

export const jobLabel = job => LABELS[job?.kind] ?? 'Working…'

export const running = job => job?.state === 'running'

const registerJobs = createRegistration()

export function watchJobs(ctx) {
  const registration = registerJobs(ctx, () => {
    for (const swap of swaps.values()) swap.stop()
    swaps.clear()
  })

  // An update survives a Desktop restart. Block a cold open until the gateway reconciles it,
  // including when no page observing the Games list is mounted.
  for (const [requestId, job] of Object.entries(ctx.storage?.get?.(STARTED, {}) ?? {})) {
    const known = JOBS.get()[requestId]
    if (known && !running(known)) continue
    const id = swapTarget(job?.method, job?.params ?? {})
    if (id && restoreSwap(id, requestId)) followSwap(ctx, id, requestId)
  }

  const pending = () => Object.entries(OURS.get() ?? ctx.storage?.get?.(STARTED, {}) ?? {})
    .filter(([id, entry]) => sharing(entry.method) && !SENDING.has(id))
    .map(([id]) => id)
  const update = watchTransfers(ctx, registration, pending,
    ids => callStudioOnly(RPC_GAME_JOBS, { ids }),
    (id, job) => job ? record(ctx, job) : lostSwap(ctx, id))
  registration.add(OURS.listen(update))

  const listen = typeof ctx.onEvent === 'function' ? ctx.onEvent : typeof host.onEvent === 'function' ? host.onEvent : null

  if (!listen) {
    return
  }

  registration.add(listen('plugin.hermretro.job', event => {
    if (registration.active() && event?.payload?.id) {
      record(ctx, event.payload)
    }
  }))
  registration.add(listen('plugin.hermretro.updates', () => {
    if (registration.active()) STALE.set(STALE.get() + 1)
  }))
}

function record(ctx, job) {
  const before = JOBS.get()[job.id]

  // A start response or poll can arrive after the terminal event.
  if (before && (!running(before) || sameJob(before, job))) return
  // A late poll must not roll a transfer back to an earlier step or restore Cancel.
  if (before && running(job) && ['export', 'publish'].includes(job.kind)) {
    const steps = ['starting', 'checking', 'packing', 'saving', 'creating', 'publishing', 'submitting']
    if (steps.indexOf(before.step) > steps.indexOf(job.step) || before.percent > job.percent) return
  }
  const next = { ...JOBS.get(), [job.id]: job }
  // Match the gateway's 100-result history. Running jobs and choices are never evicted.
  if (job.state === 'succeeded' || job.state === 'failed') {
    ended.add(job.id)
    if (ended.size > 100) {
      const oldest = ended.values().next().value
      ended.delete(oldest)
      delete next[oldest]
    }
  }
  JOBS.set(next)
  // Packing percentages only concern the open transfer, not every cartridge on the shelf.
  if (job.step !== 'packing' || before?.step !== 'packing' || !running(job)) SHELF_JOBS.set(next)

  if (!running(job) && before?.state !== job.state) {
    STALE.set(STALE.get() + 1)
    endSwap(job.id, (job.state === 'succeeded' && job.result?.changed !== false) || job.error?.changed === true || job.error?.code === 'RECOVERY_NEEDED')
    removed(job)
    settle(ctx, job)
  }
}

/** `left`: the game left the library (a whole delete that finished; an overwrite may put the new game at the same id). */
function removed(job) {
  const done = job.kind === 'delete' ? (job.result ?? job.error) : null
  const replaced = job.kind === 'install' && job.state === 'succeeded' ? job.result?.replaced : null

  if (done?.part && (job.state === 'succeeded' || done.trashed?.length)) {
    const left = done.part === 'everything' && job.state === 'succeeded'

    emit('games.removed', { id: job.game, part: done.part, deleted: done.deleted ?? [], left })
  }

  if (replaced) {
    emit('games.removed', { id: replaced.id, part: 'everything', deleted: replaced.deleted ?? [], left: false })
  }
}

function settle(ctx, job) {
  const ours = started(ctx)[job.id]

  if (!ours) {
    return
  }

  const seen = sharing(ours.method) && SHARING.has(ours.params.id) &&
    (!ours.progress?.identity || SHARING.get(ours.params.id) === ours.progress.identity)

  if (job.state !== 'needsChoice') {
    forget(ctx, job.id)
  }

  if (job.state === 'failed' && job.error?.code !== 'CANCELLED' && !seen) {
    const message = job.error?.error || 'The change did not finish.'
    host.notify({ kind: 'error', message: job.kind === 'publish' ? `Upload failed: ${message}` : message })
  }

  if (job.state === 'succeeded' && job.result?.warning) {
    host.notify({ kind: 'warning', message: job.result.warning })
  }

  if (job.state === 'succeeded' && ours.method === RPC_GAME_SHARE && !seen) {
    host.notify(sharingNotice(ctx, job.result.settled || job.result))
  }
}

export function sharingNotice(ctx, { result, url, repo, version, path }) {
  if (result === 'dropped') {
    return { kind: 'warning', message: `Upload interrupted: ${repo} v${version}` }
  }

  if (url) {
    return { kind: 'success', message: `Uploaded ${repo} v${version}`, action: { label: 'Open on GitHub', onClick: () => void ctx.os.openExternal(url) } }
  }

  const reveal = () => void revealOrCopy(ctx, path, 'Export path copied.')

  return { kind: 'success', message: `Exported ${path.split(/[\\/]/).pop()}`, action: { label: 'Show in folder', onClick: reveal } }
}

/** The open Share dialog of a game reports its sharing jobs itself, from before they start. */
export function useSharing({ id, gameIdentity }) {
  useEffect(() => {
    SHARING.set(id, gameIdentity)
    return () => { SHARING.delete(id) }
  }, [id, gameIdentity])
}

function started(ctx) {
  if (OURS.get() === null) {
    OURS.set(ctx.storage.get(STARTED, {}) ?? {})
  }

  return OURS.get()
}

function keep(ctx, next) {
  ctx.storage.set(STARTED, next)
  OURS.set(next)
}

export function forget(ctx, requestId) {
  const { [requestId]: _gone, ...rest } = started(ctx)

  endSwap(requestId, false)
  keep(ctx, rest)
}

export function useStarted(ctx) {
  started(ctx)
  return useValue(OURS)
}

function swapTarget(method, params) {
  if (method === RPC_GAME_UPDATE) return params.updateId
  if (method === RPC_GAME_GO_BACK) return params.id
  if (method === RPC_GAME_INSTALL) return params.holder
}

// Keep following a swap even if the player returns to Emulator and the job event is lost.
function followSwap(ctx, id, requestId) {
  let reading = false
  const stop = ctx.setInterval(async () => {
    if (hasReader() || reading || SENDING.has(requestId)) return
    reading = true
    try {
      const answer = await callStudioOnly(RPC_GAME_JOBS, { ids: [requestId] })
      if (!swaps.has(requestId) || !answer?.ok || !Array.isArray(answer.jobs)) return
      const job = answer.jobs.find(item => item.id === requestId)
      if (job) record(ctx, job)
      else lostSwap(ctx, requestId)
    } catch {
      // The gateway is unavailable. Wait for a definitive answer before releasing the player.
    } finally {
      reading = false
    }
  }, 2_000)
  swaps.set(requestId, { id, stop })
}

function endSwap(requestId, changed) {
  const swap = swaps.get(requestId)
  if (!swap) return
  swaps.delete(requestId)
  swap.stop()
  finishSwap(swap.id, requestId, changed)
}

// A gateway restart can lose the result after the folder was swapped. Reopen to be safe.
function lostSwap(ctx, requestId) {
  const entry = started(ctx)[requestId]
  if (sharing(entry?.method)) {
    return refused(ctx, requestId, 'Connection lost. Check the destination before retrying.', 'CONNECTION_LOST')
  }
  endSwap(requestId, true)
  forget(ctx, requestId)
}

// A refused start has no gateway job. Settle it just like an event, including
// when the initiating dialog has already closed or another one has reopened.
function refused(ctx, requestId, error, code) {
  const entry = started(ctx)[requestId]
  if (sharing(entry?.method)) {
    const job = { id: requestId, game: entry.params.id, kind: entry.params.kind || entry.params.action,
      state: 'failed', step: null, error: { error, code } }
    record(ctx, job)
    return { job }
  }
  forget(ctx, requestId)
  return { error }
}

export async function startJob(ctx, method, params, progress) {
  const requestId = randomUuid()
  const id = swapTarget(method, params)
  if (id) {
    const visit = routingVisit()
    const error = await holdForSwap(id, requestId)
    if (error) return { error }
    if (visit !== routingVisit()) {
      finishSwap(id, requestId, false)
      return { error: 'The connection changed. Try again.' }
    }
    followSwap(ctx, id, requestId)
  }

  // Optional display details stay local when a dialog is reopened. Only params go to the gateway.
  keep(ctx, { ...started(ctx), [requestId]: { method, params, ...(progress && { progress }) } })
  SENDING.add(requestId)

  let answer

  try {
    answer = await callStudioOnly(method, { ...params, requestId })
  } catch (error) {
    if (error instanceof StudioProfileMissing || describeRequestError(error).notLoaded) {
      return refused(ctx, requestId, studioError(error, sharing(method) ? 'share the game' : 'install games'))
    }

    return { requestId }
  } finally {
    sent(ctx, requestId)
  }

  if (answer?.ok === true && answer.job) {
    record(ctx, answer.job)
    return { job: answer.job }
  }

  return refused(ctx, requestId, answer?.error || 'The change could not start.', answer?.code)
}

/** A start that is no longer on its way: from now, a game_jobs answer without its job means the gateway does not
 *  know it. */
function sent(ctx, requestId) {
  SENDING.delete(requestId)

  const ours = started(ctx)[requestId]

  if (ours) {
    keep(ctx, { ...started(ctx), [requestId]: { ...ours, sentAt: Date.now() } })
  }
}

/** Whether a game_jobs answer asked at `askedAt` could have seen the job `requestId` admitted: not while its start is
 *  on its way, nor before that start was answered. A job not started here could always be seen. */
function couldSee(ctx, requestId, askedAt) {
  return !SENDING.has(requestId) && (started(ctx)[requestId]?.sentAt ?? 0) < askedAt
}

/** Jobs the gateway no longer knows (it restarted, or the start never reached it) are dropped, by an answer that could
 *  have seen them. */
export function useJobs(ctx, viaProfile, games) {
  const queryClient = useQueryClient()
  const reader = useJobReader()
  const jobs = useValue(viaProfile === 'share' ? JOBS : SHELF_JOBS)
  const stale = useValue(STALE)
  const ours = useStarted(ctx)
  const waiting = Object.keys(ours ?? {}).some(requestId => !jobs[requestId])
  const active = waiting || Object.values(jobs).some(running) || (games ?? []).some(game => running(jobs[game.job?.id] ?? game.job))
  const known = useQuery({
    queryKey: [ID, 'gameJobs', routingVisit().id, ctx.workspace],
    enabled: reader,
    queryFn: async () => {
      const askedAt = Date.now()

      return { ...(await callStudioOnly(RPC_GAME_JOBS, {})), askedAt }
    },
    refetchOnMount: 'always',
    refetchInterval: reader && active ? 2_000 : false,
    refetchOnWindowFocus: false,
    retry: false
  })

  useEffect(() => {
    if (!reader || known.data?.ok !== true || !Array.isArray(known.data.jobs)) {
      return
    }

    const ids = new Set(known.data.jobs.map(job => job.id))
    const askedAt = known.data.askedAt ?? 0
    const gone = requestId => !ids.has(requestId) && couldSee(ctx, requestId, askedAt)

    // Preserve the gateway's choice order. Only completed records need oldest-first eviction.
    const finished = []
    for (const job of known.data.jobs) {
      if (job.state === 'succeeded' || job.state === 'failed') finished.push(job)
      else record(ctx, job)
    }
    for (const job of finished.reverse()) record(ctx, job)

    for (const requestId of Object.keys(started(ctx))) {
      if (gone(requestId)) {
        lostSwap(ctx, requestId)
      }
    }

    const lost = Object.values(JOBS.get()).filter(job => running(job) && gone(job.id))

    if (lost.length) {
      // The gateway that ran them stopped: what they left is what the shelf shows.
      const next = { ...JOBS.get() }
      for (const job of lost) delete next[job.id]
      JOBS.set(next)
      SHELF_JOBS.set(next)
      STALE.set(STALE.get() + 1)
    }
  }, [known.data, reader])

  useEffect(() => {
    if (reader && stale && refreshed.get(queryClient) !== stale) {
      refreshed.set(queryClient, stale)
      void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
      void queryClient.invalidateQueries({ queryKey: [ID, 'gameBuildStatus'] })
    }
  }, [stale, queryClient, reader])

  return jobs
}

export function jobFor(jobs, game) {
  const shelf = game.job ? (jobs[game.job.id] ?? game.job) : null

  // The job store replaces the whole snapshot on change. Index it once for cards and announcements.
  let active = activeByGame.get(jobs)
  if (!active) {
    active = new Map()
    for (const job of Object.values(jobs)) {
      if (running(job) && !active.has(job.game)) active.set(job.game, job)
    }
    activeByGame.set(jobs, active)
  }
  return active.get(game.id) ?? shelf
}
