// Each job is started with a request id the page keeps first (ctx.storage), so a lost answer, a reload or a reconnect
// finds the same job with game_jobs.
import { atom, host, randomUuid, useEffect, useQuery, useQueryClient, useValue } from '#sdk'
import { createRegistration, emit } from '#core/events.js'
import { callStudioOnly, describeRequestError, studioError } from '#core/backend.js'
import { ID } from '#core/ids.js'
import { bindingCurrent, studioBinding } from '#core/binding.js'
import { StudioProfileMissing } from '#core/routing.js'
import { RPC_GAME_DELETE, RPC_GAME_GO_BACK, RPC_GAME_INSTALL, RPC_GAME_JOBS, RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP, RPC_GAME_UPDATE } from '#core/rpc.js'
import { revealOrCopy } from '#shared/ui/links.js'
import { finishSwap, holdForSwap, restoreSwap } from '#areas/player/index.js'

// ctx.storage: { requestId: { method, params, sentAt? } } of the jobs this page started and has not settled yet
// (sentAt: when its start was answered, or failed on the way). OURS holds the same, so what shows them renders again
// when it changes. SENDING: the request ids whose start is on its way now. SHARING: the games whose Share dialog is open.
const STARTED = 'gameJobs'
const OURS = atom(null)
const SENDING = new Set()
const SHARING = new Set()
const JOBS = atom({})
const swaps = new Map()
let observers = 0
// Bumped when a job ends or the update check saw something: the shelf reads the library again.
const STALE = atom(0)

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

// Running records have only scalar fields. A poll can repeat the last event or start reply.
function sameJob(before, job) {
  if (before === job) return true
  const keys = Object.keys(before)
  return keys.length === Object.keys(job).length && keys.every(key => before[key] === job[key])
}

function record(ctx, job) {
  const before = JOBS.get()[job.id]

  // A start response or poll can arrive after the terminal event.
  if (before && (!running(before) || sameJob(before, job))) return
  JOBS.set({ ...JOBS.get(), [job.id]: job })

  if (!running(job) && before?.state !== job.state) {
    STALE.set(STALE.get() + 1)
    endSwap(job.id, playerChanged(job))
    removed(job)
    settle(ctx, job)
  }
}

function playerChanged(job) {
  if (job.kind === 'delete') {
    const done = job.result ?? job.error
    return done?.part !== 'source' && (job.state === 'succeeded' || done?.trashed?.length > 0)
  }
  if (job.state !== 'succeeded') return job.error?.changed === true || job.error?.code === 'RECOVERY_NEEDED'
  // An overwrite installs into a new folder first. A cleanup failure can leave the original game playable.
  if (job.kind === 'install' && job.result?.id && job.result.id !== swaps.get(job.id)?.id) {
    return Boolean(job.result.replaced)
  }
  return job.result?.changed !== false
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

  const seen = SHARING.has(ours.params.id) && [RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP].includes(ours.method)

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
export function useSharing(game) {
  useEffect(() => {
    SHARING.add(game)
    return () => { SHARING.delete(game) }
  }, [game])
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
  if (method === RPC_GAME_GO_BACK || method === RPC_GAME_DELETE) return params.id
  if (method === RPC_GAME_INSTALL && params.conflict?.choice === 'overwrite') return params.conflict.holder
  if (method === RPC_GAME_INSTALL) return params.holder
}

// Keep following a swap even if the player returns to Emulator and the job event is lost.
function followSwap(ctx, id, requestId) {
  let reading = false
  const stop = ctx.setInterval(async () => {
    if (observers || reading || SENDING.has(requestId)) return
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
  endSwap(requestId, true)
  forget(ctx, requestId)
}

export async function startJob(ctx, method, params, progress) {
  const requestId = randomUuid()
  const id = swapTarget(method, params)
  if (id) {
    const target = studioBinding()
    const error = await holdForSwap(id, requestId)
    if (error) return { error }
    if (!bindingCurrent(target)) {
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
      forget(ctx, requestId) // it never reached a backend that runs it
      return { error: studioError(error, 'install games') }
    }

    return { requestId }
  } finally {
    sent(ctx, requestId)
  }

  if (answer?.ok === true && answer.job) {
    record(ctx, answer.job)
    return { job: answer.job }
  }

  forget(ctx, requestId)
  return { error: answer?.error || 'The change could not start.' }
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
  const jobs = useValue(JOBS)
  const stale = useValue(STALE)
  const ours = useStarted(ctx)
  const waiting = Object.keys(ours ?? {}).some(requestId => !jobs[requestId])
  const active = waiting || Object.values(jobs).some(running) || (games ?? []).some(game => running(game.job))
  useEffect(() => {
    observers++
    return () => { observers-- }
  }, [])
  const known = useQuery({
    queryKey: [ID, 'gameJobs', viaProfile],
    queryFn: async () => {
      const askedAt = Date.now()

      return { ...(await callStudioOnly(RPC_GAME_JOBS, {})), askedAt }
    },
    refetchOnMount: 'always',
    refetchInterval: active ? 2_000 : false,
    refetchOnWindowFocus: false,
    retry: false
  })

  useEffect(() => {
    if (known.data?.ok !== true || !Array.isArray(known.data.jobs)) {
      return
    }

    const ids = new Set(known.data.jobs.map(job => job.id))
    const askedAt = known.data.askedAt ?? 0
    const gone = requestId => !ids.has(requestId) && couldSee(ctx, requestId, askedAt)

    for (const job of known.data.jobs) {
      record(ctx, job)
    }

    for (const requestId of Object.keys(started(ctx))) {
      if (gone(requestId)) {
        lostSwap(ctx, requestId)
      }
    }

    const lost = Object.values(JOBS.get()).filter(job => running(job) && gone(job.id))

    if (lost.length) {
      // The gateway that ran them stopped: what they left is what the shelf shows.
      JOBS.set(Object.fromEntries(Object.entries(JOBS.get()).filter(([id]) => !lost.some(job => job.id === id))))
      STALE.set(STALE.get() + 1)
    }
  }, [known.data])

  useEffect(() => {
    if (stale) {
      void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
      void queryClient.invalidateQueries({ queryKey: [ID, 'gameBuildStatus'] })
    }
  }, [stale])

  return jobs
}

export function jobFor(jobs, game) {
  const shelf = game.job ? (jobs[game.job.id] ?? game.job) : null

  return Object.values(jobs).find(job => job.game === game.id && running(job)) ?? shelf
}
