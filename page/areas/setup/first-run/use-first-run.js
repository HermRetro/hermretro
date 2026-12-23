import { host, useCallback, useEffect, useRef, useState, useValue } from '#sdk'
import { restoreWorkspace, studioWorkspace } from '#core/workspace.js'
import { IDLE_INTERVAL, returningStudio, toolChanges, verifiedStudio } from '#core/returning.js'

import { activeVisit, routeRevisions } from '#core/routing.js'
import { RPC_FIRST_RUN, RPC_INSTALL } from '#core/rpc.js'
import { bindingCurrent, DISCOVERY_WINDOW, readFirstRun, requestAt, restartNeeded } from './route.js'

const terminal = new Set(['failed', 'cancelled', 'interrupted'])
const RESTART = 'Restart Hermes to finish.'
const stepPending = data => data.provider_decision === 'pending' || data.image_decision === 'pending'
const opening = { state: 'checking' }
let confirmed = null

export function canDraft(data) {
  return ['installing', 'repair'].includes(data?.state) && data.profile_state === 'owned' && data.session && !data.completed &&
    ['imported', 'empty', 'skipped'].includes(data.provider_decision)
}

function buildAccess(data, code) {
  const buildReady = Boolean(canDraft(data) && data.studio_route && data.build_ready && !stepPending(data) &&
    !['STUDIO_REQUIRED', 'RESTART_REQUIRED'].includes(code))
  return { buildReady, arrived: buildReady }
}

function sameOperation(before, current) {
  return Boolean(before?.operation && before.operation === current.operation &&
    before.installation === current.installation && before.session === current.session)
}

// Speed up only the brief interval between SDK completion and compiler verification.
function nextDelay(data, progress, burst) {
  if (stepPending(data) || data.build_ready !== false) return 1500
  if (burst.operation !== data.operation) Object.assign(burst, { operation: data.operation, remaining: 10 })
  const parts = progress.run?.components
  if (progress.run?.staged && progress.run_id === data.operation && progress.state === 'running' &&
      parts?.gbdk?.state === 'done' && parts.cli?.state === 'running' && burst.remaining > 0) {
    burst.remaining--
    return 100
  }
  return 500
}

export function useFirstRun(ctx) {
  const gateway = useValue(host.state.gateway)
  const revision = useValue(routeRevisions)
  const owner = useValue(activeVisit)
  const tools = useValue(toolChanges)
  const live = useRef(null)
  const begun = useRef(null)
  const [choice, setChoice] = useState(null)
  const workspace = useRef(null)
  const [snapshot, setSnapshot] = useState(null)
  const [refresh, setRefresh] = useState(0)
  const reload = useCallback(() => setRefresh(n => n + 1), [])
  const request = useCallback(async (action, args = {}, timeout) => {
    const binding = live.current
    if (!binding || binding.owner !== owner) throw new Error('Reconnect to the current studio.')
    const { session, operation, snapshot: identity } = binding.data
    const data = await requestAt(binding, RPC_FIRST_RUN, { session, operation, snapshot: identity, ...args, action }, timeout)
    // Use this consent response once, only on the same local route. Admission still checks the live record.
    if (action === 'begin' && !binding.route && binding === live.current && data.prepare_tools &&
        data.session && data.operation && data.state === 'installing' && data.profile_state === 'missing' &&
        data.snapshot === identity && data.installation === binding.data.installation) {
      begun.current = { ...binding, data }
    }
    return data
  }, [owner])
  const stale = useCallback(async () => {
    if (live.current?.owner !== owner) throw new Error('Reconnect to the current studio.')
    return restartNeeded(live.current)
  }, [owner])
  const visited = useRef(null)
  const repaired = useRef(null)
  const checkedBuild = useRef(null)
  const burst = useRef({})
  const discovery = useRef(null)
  // The gateway can reopen or a provider choice can refresh the poll between
  // an online event and this operation's terminal status.
  const reconnect = useRef(null)
  const lastOperation = useRef(null)
  useEffect(() => {
    const online = () => { reconnect.current = lastOperation.current }
    const offline = () => { reconnect.current = null }
    window.addEventListener('online', online)
    window.addEventListener('offline', offline)
    return () => {
      window.removeEventListener('online', online)
      window.removeEventListener('offline', offline)
    }
  }, [])
  useEffect(() => {
    let mounted = true, timer, uncertainVerification, readyPaused = false, readyScheduled = false, lastReadySig = ''
    const publish = state => {
      if (!mounted) return
      if (state.state === 'ready') {
        const sig = JSON.stringify([owner, revision, state.arrived ?? false, state.data])
        if (sig === lastReadySig) return
        lastReadySig = sig
      } else {
        lastReadySig = ''
      }
      setSnapshot({ owner, revision, tools, ...state })
    }
    const later = delay => {
      if (!mounted) return
      clearTimeout(timer)
      readyScheduled = delay === 30_000 || delay === IDLE_INTERVAL
      timer = setTimeout(tick, delay)
    }
    const onVisibility = () => {
      if (!mounted) return
      if (document.visibilityState === 'hidden') {
        if (readyScheduled) {
          clearTimeout(timer)
          readyPaused = true
        }
        return
      }
      if (!readyPaused) return
      readyPaused = false
      later(0)
    }
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibility)
    function ready(data) {
      confirmed = { owner, revision, route: live.current.route, data, workspace: workspace.current }
      const arrived = Boolean(data.session && visited.current === data.session)
      publish({ data, state: 'ready', returning: arrived ? null : returningStudio(live.current), arrived })
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') readyPaused = true
      else later(verifiedStudio(live.current) ? IDLE_INTERVAL : 30_000)
    }
    async function verify(binding, progress) {
      const action = progress ? 'verify_build' : 'verify'
      const data = await request(action)
      if (!mounted) return
      // Only the same studio's complete acknowledgement can replace another route and status read.
      if (data?.studio_route && bindingCurrent(binding) && sameOperation(binding.data, data) &&
          binding.data.snapshot === data.snapshot && !stepPending(data)) {
        if (!progress && data.completed && data.state === 'ready') {
          live.current = { ...binding, data }
          ready(data)
          return
        }
        if (progress?.state === 'running' && data.build_ready && data.state === 'installing') {
          live.current = { ...binding, data }
          publish({ data, state: data.state, progress, ...buildAccess(data) })
          later(500)
          return
        }
      }
      later(0)
    }
    // Only the first read on remount can reuse a route. Periodic checks,
    // gateway reconnects and explicit retries rediscover the roster.
    let reopening = !snapshot && !lastOperation.current ? confirmed : null
    async function prepareProfile(binding) {
      const data = binding.data
      const { session, operation, snapshot } = data
      const params = { session, operation, snapshot }
      publish({ state: 'profile', data })
      // Admission starts the existing broker worker. Only wait for its durable claim,
      // then run Hermes activation while the engine prepares and verifies the downloads.
      let progress, admissionError
      if (data.prepare_tools && !data.admitted) {
        try {
          progress = (await requestAt(binding, RPC_FIRST_RUN, { ...params, action: 'install' })).install
        } catch (error) {
          if (error.code === 'SETUP_CHANGED') throw error
          // Keep profile creation available on a refused or unacknowledged install.
          // The published record and installer status decide whether it needs a retry.
          admissionError = error
        }
      }
      if (!mounted) return {}
      let watching = data.prepare_tools && (data.admitted || progress?.run_id === operation)
      const show = install => {
        if (!watching || !mounted || !bindingCurrent(binding)) return
        if (install?.run_id === operation) publish({ state: 'profile', data, progress: install })
        if (!install || install.state === 'running') timer = setTimeout(observe, 1000)
      }
      async function observe() {
        try {
          show((await requestAt(binding, RPC_INSTALL, { action: 'status', progress_only: true })).install)
        } catch {
          show(null)
        }
      }
      try {
        if (watching) show(progress)
        const created = await requestAt(binding, RPC_FIRST_RUN, { ...params, action: 'profile' }, 240_000)
        return { created, admissionError }
      } finally {
        watching = false
        clearTimeout(timer)
      }
    }
    async function tick() {
      readyScheduled = false
      const previous = reopening
      reopening = null
      let verifying = false, deferring = false, earlyError
      try {
        // A probe may have committed before its reply was lost. Ask the same gateway what it saved.
        const fresh = begun.current
        begun.current = null
        let binding = uncertainVerification
          ? { ...uncertainVerification, data: await requestAt(uncertainVerification, RPC_FIRST_RUN) }
          : fresh && fresh.owner === owner && fresh.revision === revision && bindingCurrent(fresh)
            ? fresh : await readFirstRun(owner, previous)
        if (!mounted) return
        const before = binding.data
        if (!uncertainVerification && (before.state === 'recover' ||
            (before.state === 'installing' && before.profile_state === 'missing'))) {
          confirmed = null
          live.current = binding
          workspace.current = before.prepare_tools ? studioWorkspace(binding) : null
          const { created, admissionError } = await prepareProfile(binding)
          earlyError = admissionError
          if (!mounted) return
          if (!sameOperation(before, created) || created.state !== 'installing' || created.profile_state !== 'owned' ||
              created.completed || created.studio_route) {
            later(0)
            return
          }
          binding = { ...binding, data: created }
        }
        live.current = binding
        workspace.current = studioWorkspace(binding)
        restoreWorkspace({ storage: ctx.storage, workspace: workspace.current })
        const data = binding.data
        lastOperation.current = { installation: data.installation, session: data.session, operation: data.operation }
        if (!sameOperation(reconnect.current, data)) reconnect.current = null
        if (uncertainVerification) {
          const before = uncertainVerification.data
          if (binding.data.installation === before.installation && binding.data.state === before.state &&
              binding.data.snapshot === before.snapshot && binding.data.studio_route === before.studio_route &&
              binding.data.session === before.session && binding.data.operation === before.operation) {
            publish({ state: 'error', data, ...buildAccess(data),
              error: uncertainVerification.problem || 'Studio verification could not be confirmed.' })
            later(4000)
            return
          }
          uncertainVerification = null
        }
        const state = data.state
        // One gateway scan plus slack. A slow scan never stops downloads, retries installation
        // or invalidates the draft. Keep looking at a lower rate once only discovery remains.
        if (data.studio_route || state !== 'installing' || data.completed) discovery.current = null
        else if (!sameOperation(discovery.current, data)) discovery.current = { ...lastOperation.current, until: Date.now() + DISCOVERY_WINDOW }
        const discovering = discovery.current && Date.now() < discovery.current.until
        if (state !== 'ready' || !data.studio_route) confirmed = null
        if (state === 'ready' && data.studio_route) {
          ready(data)
          return
        }
        if (['welcome', 'conflict', 'legacy', 'repair_profile'].includes(state)) {
          publish({ data, state, shown: binding })
          // Observe consent or repair from another window without starting any work.
          later(4000)
          return
        }
        if (!data.completed && data.session && data.provider_decision !== 'legacy') visited.current = data.session
        if (state === 'verify' || state === 'connect') {
          if (binding.stale) {
            publish({ data, state: 'error', error: RESTART })
            later(1800)
            return
          }
          publish({ data, state: 'connect' })
          if (data.studio_route) {
            verifying = true
            await verify(binding)
          } else later(1800)
          return
        }
        if (!['installing', 'repair'].includes(state)) throw new Error('Reconnect to the updated HermRetro plugin.')
        // Discovery and the local draft need only an owned profile. Do not wait for the broker
        // to start, and never carry install controls across an operation or route change.
        if (state === 'installing' && data.profile_state === 'owned' && !data.completed && !data.build_ready &&
            (data.provider_decision === 'pending' || canDraft(data))) {
          setSnapshot(previous => {
            if (previous?.owner === owner && previous.revision === revision && previous.state === state &&
                sameOperation(previous.data, data) && previous.data.snapshot === data.snapshot &&
                previous.data.studio_route === data.studio_route && previous.data.provider_decision === data.provider_decision &&
                previous.data.image_decision === data.image_decision && !previous.buildReady) return previous
            return { owner, revision, state, data }
          })
        }
        let progress = (await requestAt(binding, RPC_INSTALL, { action: 'status', progress_only: true })).install
        if (!mounted) return
        if (!progress || typeof progress.state !== 'string') throw new Error('The installer could not be reached.')
        const applying = progress.state === 'running' || progress.elsewhere || progress.worker_left
        const interrupted = progress.state === 'interrupted' && progress.resumable
        const network = progress.state === 'failed' && progress.code === 'NETWORK' && progress.retry_network &&
          sameOperation(reconnect.current, data) && window.navigator.onLine !== false
        const resume = data.admitted && progress.run_id === data.operation && (interrupted || network)
        const repair = state === 'repair' && !['cancelled', 'interrupted'].includes(progress.state)
        if (!applying && (repair || resume) && !progress.cancel_requested_at && !data.repair_paused && repaired.current !== data.operation) {
          reconnect.current = null
          repaired.current = data.operation
          const result = await request('retry_install', { automatic: true })
          repaired.current = result.operation ?? data.operation
          later(0)
          return
        }
        if (!applying && state === 'installing' && (!data.admitted || progress.run_id !== data.operation)) {
          if (earlyError && !data.admitted) throw earlyError
          progress = (await request('install')).install
          if (!mounted) return
        }
        const retry = !applying && (terminal.has(progress.state) || state === 'repair')
        if (!discovering && binding.stale && progress.state === 'done' && !applying && !retry && !stepPending(data)) {
          publish({ data, state: 'error', error: RESTART })
          later(1500)
          return
        }
        publish({ data, state: 'installing', progress, retry, ...buildAccess(data) })
        // Image generation stays opt-in in Settings. Older setup records also need a decision before verification.
        if (canDraft(data) && data.image_decision === 'pending') {
          deferring = true
          await request('skip_image')
          later(0)
          return
        }
        // A pause or playtesting failure can precede the last provider choice.
        if (canDraft(data) && data.studio_route && data.build_ready === false && !stepPending(data) &&
            progress.state !== 'done' && progress.run_id === data.operation && !progress.worker_left &&
            checkedBuild.current !== data.operation && ['gbdk', 'cli'].every(id => progress.run?.components?.[id]?.state === 'done')) {
          await verify(binding, progress)
          if (mounted) checkedBuild.current = data.operation
          return
        }
        if (retry) { later(4000); return }
        if (progress.state === 'done' && data.studio_route && !stepPending(data) && !applying) {
          verifying = true
          await verify(binding)
        } else if (discovery.current && progress.state === 'done') {
          later(discovering ? 1500 : 4000)
        } else later(nextDelay(data, progress, burst.current))
      } catch (error) {
        if (error.code === 'SETUP_CHANGED' || error.code === 'INSTALL_IN_PROGRESS') later(1500)
        else if (mounted) {
          confirmed = null
          lastReadySig = ''
          const binding = live.current
          const data = binding?.owner === owner && binding.revision === revision ? binding.data : null
          const access = buildAccess(data, error.code)
          // Keep the active picker mounted, but discard stale progress and controls. Draft and
          // demo continuity follow the last confirmed studio data even in the error state.
          const picking = !verifying && !deferring && data?.state === 'installing' &&
            data.profile_state === 'owned' && data.provider_decision === 'pending'
          publish({ state: picking ? 'installing' : 'error', error: error.message, data, ...access })
          if (verifying && (!error.answered || access.buildReady)) uncertainVerification = { ...binding, problem: error.message }
          if (!verifying || uncertainVerification) later(4000)
        }
      }
    }
    if (gateway === 'open') void tick()
    // Keep the last operation for an online event during the outage, but wait for a new
    // binding before mounting any installer controls or reopening the workspace.
    else {
      live.current = null
      setSnapshot(null)
    }
    return () => {
      mounted = false
      clearTimeout(timer)
      if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [gateway, owner, revision, tools, refresh, request])

  const current = snapshot?.owner === owner && snapshot.revision === revision && (!snapshot.returning || snapshot.tools === tools)
  const reopened = !snapshot && confirmed?.owner === owner && confirmed.revision === revision
  const state = current ? snapshot : reopened ? { data: confirmed.data, state: 'ready' } : opening
  const reconciling = !current && snapshot?.state === 'ready'
  const binding = current ? live.current : null
  const awaiting = reopened ? verifiedStudio({ data: confirmed.data }) : reconciling && Boolean(snapshot.returning)
  return { ...state, workspace: reopened ? confirmed.workspace : workspace.current, awaiting, reconciling,
    state: gateway === 'open' || state.state === 'ready' ? state.state : 'offline', request, reload, restartNeeded: stale,
    binding,
    selectModel: pick => setChoice({ owner, session: state.data.session, pick }),
    setupModel: choice?.owner === owner && choice.session === state.data?.session ? choice.pick : null,
    read: binding ? (method, params, timeout) => requestAt(binding, method, params, timeout) : null,
    adopt: () => requestAt(state.shown, RPC_FIRST_RUN, {
      action: 'adopt', session: state.data.session, snapshot: state.data.snapshot, adoptable: state.data.adoptable
    }),
    cancel: async () => {
      const binding = live.current
      if (!binding || state.progress?.run_id !== binding.data.operation) throw new Error('This install changed.')
      await requestAt(binding, RPC_INSTALL, { action: 'cancel', run_id: binding.data.operation })
      if (!binding.data.prepare_tools) reload()
    }
  }
}
