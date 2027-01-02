import { prepareProfile } from './start-profile.js'
import { host, useCallback, useEffect, useRef, useState, useValue } from '#sdk'
import { bindingCurrent, requestAt } from '#core/binding.js'
import { readWithin } from '#core/deadline.js'
import { confirmWorkspace, restoreWorkspace, studioWorkspace } from '#core/workspace.js'
import { IDLE_INTERVAL, returningStudio, toolChanges, verifiedStudio } from '#core/returning.js'

import { activeVisit, routeRevisions } from '#core/routing.js'
import { RPC_FIRST_RUN, RPC_INSTALL } from '#core/rpc.js'
import { DISCOVERY_WINDOW, readFirstRun } from './route.js'
import { newStudioRefresh } from './studio-refresh.js'
import { newStudioProbe } from './studio-probe.js'

const terminal = new Set(['failed', 'cancelled', 'interrupted'])
function installProgress({ install }) {
  if (typeof install?.state !== 'string') throw new Error('The installer could not be reached.')
  return install
}

const installerBusy = progress => progress.state === 'running' || progress.elsewhere || progress.worker_left
const RESTART = 'Restart Hermes to finish.'
const SLOW = 'The studio is taking longer to connect.'
const stepPending = data => data.provider_decision === 'pending' || data.image_decision === 'pending'
const opening = { state: 'checking' }
let confirmed = null

export function guided(data) {
  return Boolean(data?.session && !data.completed && data.provider_decision !== 'legacy' && data.profile_state === 'owned')
}

function sameOperation(before, current) {
  return Boolean(before?.operation && before.operation === current.operation &&
    before.installation === current.installation && before.session === current.session)
}

export function useFirstRun(ctx) {
  const gateway = useValue(host.state.gateway)
  const revision = useValue(routeRevisions)
  const owner = useValue(activeVisit)
  const tools = useValue(toolChanges)
  const live = useRef(null)
  const begun = useRef(null)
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
    if (action === 'begin' && !binding.route && binding === live.current && (data.prepare_tools || data.choosing_engines) &&
        data.session && data.operation && data.state === 'installing' && data.profile_state === 'missing' &&
        data.snapshot === identity && data.installation === binding.data.installation) {
      begun.current = { ...binding, data }
    }
    return data
  }, [owner])
  const visited = useRef(null)
  const repaired = useRef(null)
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
    const reads = new AbortController()
    const status = async binding => {
      const read = requestAt(binding, RPC_INSTALL, { action: 'status', progress_only: true })
      const reply = await readWithin(read, DISCOVERY_WINDOW, 'The installer did not respond.', reads.signal)
      return installProgress(reply)
    }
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
      confirmWorkspace(confirmed)
      const arrived = Boolean(data.session && visited.current === data.session)
      publish({ data, state: 'ready', returning: arrived ? null : returningStudio(live.current), arrived })
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') readyPaused = true
      else later(verifiedStudio(live.current) ? IDLE_INTERVAL : 30_000)
    }
    async function verify(binding) {
      const data = await request('verify')
      if (!mounted) return
      if (data?.studio_route && bindingCurrent(binding) && sameOperation(binding.data, data) &&
          binding.data.snapshot === data.snapshot && !stepPending(data) && data.completed && data.state === 'ready') {
        live.current = { ...binding, data }
        ready(data)
      } else later(0)
    }
    // Only the first read on remount can reuse a confirmed route. A scoped progress
    // lookup lasts only until reconnect, explicit retry or a different visit.
    let reopening = !snapshot && !lastOperation.current ? confirmed : null
    let reopen = !snapshot && !lastOperation.current && !reopening
    let refreshStudio, polling, rescan
    const wakeDiscovery = () => {
      if (timer !== undefined) later(0)
      else rescan = true // A poll is in flight. Let it finish before deciding whether to scan again.
    }
    const startup = newStudioProbe(reads.signal, wakeDiscovery)
    async function tick() {
      timer = undefined
      rescan = false
      readyScheduled = false
      const previous = reopening
      const known = polling
      reopening = polling = null
      let verifying = false, deferring = false, creating = false, published = false, earlyError
      try {
        // A probe may have committed before its reply was lost. Ask the same gateway what it saved.
        const fresh = begun.current
        begun.current = null
        let binding = uncertainVerification
          ? { ...uncertainVerification, data: await readWithin(requestAt(uncertainVerification, RPC_FIRST_RUN), DISCOVERY_WINDOW, 'Hermes did not respond.', reads.signal) }
          : fresh && fresh.owner === owner && fresh.revision === revision && bindingCurrent(fresh)
            ? fresh : await readFirstRun(owner, { previous, known, startup, reopen, signal: reads.signal })
        if (!mounted) return
        const before = binding.data
        reopen = reopen && before.state === 'connect' && !before.studio_route
        if (!uncertainVerification && (before.state === 'recover' ||
            (before.state === 'installing' && before.profile_state === 'missing'))) {
          confirmed = null
          live.current = binding
          workspace.current = before.prepare_tools ? studioWorkspace(binding) : null
          creating = true
          const { created, admissionError } = await prepareProfile(binding, publish, status, reads.signal)
          creating = false
          earlyError = admissionError
          if (!mounted) return
          if (!sameOperation(before, created) || created.state !== 'installing' || created.profile_state !== 'owned' ||
              created.completed || created.studio_route) {
            later(0)
            return
          }
          // Only the window that just accepted Start setup may request a foreground handoff.
          if (binding === fresh && guided(created)) refreshStudio = newStudioRefresh(created, live, reads.signal, wakeDiscovery)
          binding = { ...binding, data: created }
          published = true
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
            publish({ state: 'error', data,
              error: uncertainVerification.problem || 'Studio verification could not be confirmed.' })
            later(4000)
            return
          }
          uncertainVerification = null
        }
        const state = data.state
        // One gateway scan plus slack. A slow scan never stops downloads, retries installation
        // or loses a choice. Keep looking at a lower rate once only discovery remains.
        if (data.studio_route || !['installing', 'connect', 'verify'].includes(state)) discovery.current = null
        else if (!discovery.current || discovery.current.installation !== data.installation || discovery.current.session !== data.session ||
            discovery.current.operation !== data.operation) discovery.current = { ...lastOperation.current, until: Date.now() + DISCOVERY_WINDOW }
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
          if (binding.stale || (discovery.current && !discovering)) {
            publish({ data, state: 'error', error: binding.stale ? RESTART : SLOW })
            later(4000)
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
        if (state === 'installing' && (data.choosing_engines || data.portable_setup)) {
          if (!data.studio_route && (binding.stale || !discovering)) {
            publish({ state: 'error', data, error: binding.stale ? RESTART : SLOW })
            later(4000)
            return
          }
          publish({ state, data })
          if (!data.studio_route) {
            if (binding.studioMissing) refreshStudio?.()
            later(published || rescan ? 0 : 1200)
          }
          return
        }
        // Offer the studio catalog while the broker starts. A different run retires the old controls.
        if (state === 'installing' && guided(data)) {
          setSnapshot(previous => {
            if (previous?.owner === owner && previous.revision === revision && previous.state === state &&
                sameOperation(previous.data, data) && previous.data.snapshot === data.snapshot &&
                previous.data.studio_route === data.studio_route && previous.data.provider_decision === data.provider_decision &&
                previous.data.image_decision === data.image_decision && previous.data.game_checked === data.game_checked) return previous
            return { owner, revision, state, data }
          })
        }
        let progress = await status(binding)
        if (!mounted) return
        let applying = installerBusy(progress)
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
          progress = installProgress(await request('install'))
          if (!mounted) return
          applying = installerBusy(progress)
        }
        if (!applying && progress.state !== 'done' && !terminal.has(progress.state)) {
          throw new Error('The installer could not confirm progress.')
        }
        const retry = !applying && (terminal.has(progress.state) || state === 'repair')
        if (discovery.current && !discovering && progress.state === 'done' && !applying && !retry) {
          const error = binding.stale && !stepPending(data) ? RESTART : SLOW
          publish({ data, state: stepPending(data) ? 'installing' : 'error', error, progress })
          later(4000)
          return
        }
        publish({ data, state: 'installing', progress, retry })
        // Image generation stays opt-in in Settings. Older setup records also need a decision before verification.
        if (guided(data) && data.image_decision === 'pending') {
          deferring = true
          await request('skip_image')
          later(0)
          return
        }
        // Ask for the new route immediately, even when the installer is paused.
        if (published || (rescan && !data.studio_route)) { later(0); return }
        if (retry) { later(4000); return }
        if (discovering && binding.studioMissing && progress.run_id === data.operation && !progress.cancel_requested_at) {
          refreshStudio?.()
        }
        if (data.studio_route && guided(data)) polling = binding
        if (progress.state === 'done' && data.studio_route && !applying) {
          if (guided(data)) {
            if (data.game_checked) { later(4000); return }
            if (progress.run_id !== data.operation || !data.admitted) { later(500); return }
            try {
              const checked = await request('check_game')
              if (!mounted) return
              if (checked.game_checked && checked.studio_route && sameOperation(data, checked) &&
                  bindingCurrent(binding) && data.snapshot === checked.snapshot) {
                live.current = { ...binding, data: checked }
                publish({ data: checked, state: 'installing', progress })
                later(4000)
              } else if (checked.state === 'installing' && sameOperation(data, checked)) {
                throw new Error('Restart Hermes to load the updated plugin.')
              } else later(0)
            } catch (error) {
              if (['SETUP_CHANGED', 'INSTALL_IN_PROGRESS'].includes(error.code)) { later(1500); return }
              publish({ data, state: 'installing', progress, failedCheck: error })
            }
          } else if (!stepPending(data)) {
            verifying = true
            await verify(binding)
          } else later(1500)
        } else later(discovery.current && progress.state === 'done' ? (discovering ? 1500 : 4000) : 1000)
      } catch (error) {
        if (mounted) {
          confirmed = null
          lastReadySig = ''
          const binding = live.current
          const data = binding?.owner === owner && binding.revision === revision ? binding.data : null
          const picking = !verifying && !deferring && data?.state === 'installing' && guided(data)
          publish({ state: picking ? 'installing' : 'error', error: error.message, data })
          if (verifying && !error.answered) uncertainVerification = { ...binding, problem: error.message }
          if (error.code === 'SETUP_CHANGED' || error.code === 'INSTALL_IN_PROGRESS') later(1500)
          else if (!creating && (!verifying || uncertainVerification)) later(4000)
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
      reads.abort()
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
    state: gateway === 'open' || state.state === 'ready' ? state.state : 'offline', request, reload, binding,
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
