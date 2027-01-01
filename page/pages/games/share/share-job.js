import { useEffect, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP } from '#core/rpc.js'
import { running, startJob, useJobs, useSharing, useStarted } from '#pages/games/install/use-jobs.js'

export function useShareJob(ctx, game) {
  const jobs = useJobs(ctx, 'share', [game])
  const started = useStarted(ctx)
  const [request, setRequest] = useState(() => Object.keys(started || {}).find(id => {
    const entry = started[id]
    return entry.params.id === game.id && (!entry.progress?.identity || entry.progress.identity === game.gameIdentity) && [RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP].includes(entry.method)
  }))
  // A visible receipt can outlive the bounded job history.
  const receipt = useRef(null)
  const job = jobs[request] ?? (receipt.current?.id === request ? receipt.current : null)
  useEffect(() => {
    receipt.current = job?.state === 'succeeded' ? job : null
  }, [job])
  useSharing(game)
  const initial = started?.[request]
  const [progress, setProgress] = useState(() => initial?.progress)
  const [cancelling, setCancelling] = useState(false)
  const lock = useRef(false)
  const current = useRef(null)
  const cancellingId = useRef(null)
  useEffect(() => {
    current.current = request
    setCancelling(false)
    return () => { current.current = null }
  }, [request])
  const installing = initial?.method === RPC_GAME_SHARE_SETUP || ['installCli', 'installGit'].includes(job?.kind)
  const waiting = Boolean(request && (!job || running(job)))

  async function begin(action, params, details, setPending, failed) {
    if (lock.current || request) return
    lock.current = true
    setPending(action)
    if (details && game.gameIdentity) details = { ...details, identity: game.gameIdentity }
    setProgress(details)
    try {
      const method = action === 'confirm' ? RPC_GAME_SHARE : RPC_GAME_SHARE_SETUP
      const reply = await startJob(ctx, method, { action, id: game.id, ...params }, details)
      if (reply.error) failed(reply.error)
      else setRequest(reply.job?.id || reply.requestId)
    } catch (reason) {
      failed(studioError(reason, 'start sharing'))
    } finally {
      setPending(null)
      lock.current = false
    }
  }

  async function cancel(setError) {
    if (!request || cancelling || cancellingId.current === request || !waiting) return
    cancellingId.current = request
    setCancelling(true)
    try {
      const answer = await callStudioOnly(RPC_GAME_SHARE, { action: 'cancel', id: game.id, requestId: request })
      if (!answer?.ok && current.current === request) {
        setError(answer?.error || 'Could not cancel sharing.')
        setCancelling(false)
      }
    } catch (reason) {
      if (current.current === request) {
        setError(studioError(reason, 'cancel sharing'))
        setCancelling(false)
      }
    } finally {
      if (cancellingId.current === request) cancellingId.current = null
    }
  }

  return {
    request, job, progress, installing, waiting, begin, cancel, cancelling,
    kind: installing ? 'publish' : initial?.params.submit ? 'discover' : initial?.params.kind,
    lost: !!request && !job && !initial,
    clear: () => setRequest(null)
  }
}
