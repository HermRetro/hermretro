import { useEffect, useRef, useState } from '#sdk'
import { remember, stored } from '#shared/storage.js'
import { routingVisit } from '#core/routing.js'
import { UPDATE_MARKER, UPDATE_PENDING } from './flow.js'
import { isNewer, stable } from './versions.js'
import { PAGE_BUILD, verifyActivation } from './activation.js'

function belongs(marker, scope) {
  return !marker?.profile || (marker.profile === scope.profile && marker.connectionId === scope.connectionId)
}

const scopeKey = scope => JSON.stringify([scope.connectionId, scope.profile])

// Keep a previous install's in-flight request on its original key until it is resolved.
export function pendingKey(ctx, scope) {
  const legacy = stored(ctx, UPDATE_PENDING)
  return legacy && belongs(legacy, scope) ? UPDATE_PENDING : UPDATE_PENDING + scopeKey(scope)
}

export function saveActivation(ctx, scope, marker) {
  return remember(ctx, UPDATE_MARKER + scopeKey(scope), marker ? { ...marker, ...scope } : null)
}

function receipt(ctx, scope) {
  const current = stored(ctx, UPDATE_MARKER + scopeKey(scope))
  if (current) return current
  const legacy = stored(ctx, UPDATE_MARKER)
  if (!legacy || !belongs(legacy, scope)) return null
  // Older pages wrote a temporary announcement before asking Desktop to reload.
  if (Date.now() - Number(legacy.at ?? 0) > 15 * 60_000 && !legacy.restart && !legacy.sha) return null
  if (saveActivation(ctx, scope, legacy)) remember(ctx, UPDATE_MARKER, null)
  return legacy
}

export function useNotices({ ctx, scope, studioExists, status, version, stale, settled, resolving, state, setState, offer, latest }) {
  const key = scopeKey(scope)
  const visit = routingVisit()
  const initialized = useRef(null)
  const [manual, setManual] = useState(null)
  const [dismissed, setDismissed] = useState(null)
  const seen = dismissed?.key === key ? dismissed : stored(ctx, 'updateLater' + key) ?? stored(ctx, 'updateLater')
  const putAway = Boolean(offer && (seen?.target === offer.revision || (latest && seen?.version === latest)))
  const notice = JSON.stringify([key, offer?.source, offer?.revision])
  const idle = state.phase === 'idle' && !state.queued
  const initializedHere = initialized.current?.key === key && initialized.current.visit === visit
  const recovery = !scope.profile && initialized.current?.connectionId === scope.connectionId && state.phase === 'partial'
  const open = idle ? Boolean(offer && (manual === notice || (!resolving && !putAway))) : manual === key
  const build = status?.desktop_build

  useEffect(() => {
    if (!settled) return
    const previous = stored(ctx, 'updateVersion' + key)
    const first = !initializedHere
    initialized.current = { key, visit, connectionId: scope.connectionId }
    if (!first && !idle) return
    if (first) {
      setManual(null)
      const pending = stored(ctx, pendingKey(ctx, scope))
      if (pending && belongs(pending, scope)) {
        setState({ phase: 'partial', step: 0, error: pending.error ?? null })
        return
      }
      setState({ phase: 'idle', step: 0 })
    }
    let marker = receipt(ctx, scope)
    if (!marker && !stale && (isNewer(version, previous) || (build && build !== PAGE_BUILD))) {
      marker = { result: 'updated', from: previous, external: true, at: Date.now(), root: status.plugin.root }
      saveActivation(ctx, scope, marker)
    }
    if (marker) {
      setState({ phase: 'verify', step: 2, marker })
    } else if (!stale && stable(version) && !stable(previous)) {
      remember(ctx, 'updateVersion' + key, version)
    }
  }, [key, visit, version, build, stale, settled])

  // Verification is read-only. A pending receipt outlives this component, including a quit or a lost restart reply.
  useEffect(() => {
    if (state.phase !== 'verify' || !initializedHere) return
    const owner = routingVisit()
    const marker = state.marker
    let active = true
    const finish = result => {
      if (!active || owner !== routingVisit()) return
      const current = stored(ctx, UPDATE_MARKER + key)
      if (current && current.at !== marker.at) return
      if (result.replacement && !state.followed && saveActivation(ctx, scope, result.replacement)) {
        setState({ phase: 'verify', step: 2, marker: result.replacement, followed: true })
        return
      }
      if (result.replacement) result = { restartFor: 'manager' }
      const common = { step: 2, from: marker.from, external: marker.external }
      if (!result.version) {
        const next = { ...marker, restart: result.restartFor === 'hermes' || marker.restart }
        if (result.gateway) Object.assign(next, { gateway: result.gateway, processes: result.processes })
        saveActivation(ctx, scope, next)
        setState({ ...common, ...result, phase: 'restart', marker: next })
        return
      }
      if (!remember(ctx, 'updateVersion' + key, result.version) || !saveActivation(ctx, scope, null)) {
        setState({ ...common, phase: 'restart', restartFor: 'manager', marker })
        return
      }
      if (marker.replaced && !isNewer(result.version, marker.from)) {
        setState({ phase: 'idle', step: 0 })
        setManual(null)
        return
      }
      setState({ ...common, phase: 'done', activated: result.version, revision: marker.revision ?? marker.sha })
      if (!marker.deferred && !current?.deferred) setManual(key)
    }
    void verifyActivation(scope, marker, studioExists).then(finish, () => finish({ restartFor: 'manager' }))
    return () => { active = false }
  }, [key, state.phase, state.marker, initializedHere])

  // A deferred completion stays on the chip until a different update is available.
  useEffect(() => {
    if (state.phase === 'done' && !open && offer && offer.revision !== state.revision &&
        (!latest || isNewer(latest, state.activated))) setState({ phase: 'idle', step: 0 })
  }, [state.phase, open, offer?.revision, latest])

  const later = () => {
    if (offer) {
      const value = { key, version: latest, target: offer.revision }
      setDismissed(value)
      remember(ctx, 'updateLater' + key, value)
    }
    setManual(null)
  }
  return {
    open: (initializedHere || recovery) && open, initializedHere, later,
    show: () => setManual(key),
    hide: () => setManual(null),
    setOpen(value) {
      if (value) setManual(idle ? notice : key)
      else if (idle) later()
      else {
        if (state.phase === 'restart' && initializedHere) {
          const marker = { ...state.marker, deferred: true }
          if (stored(ctx, UPDATE_MARKER + key)?.at === marker.at) {
            saveActivation(ctx, scope, marker)
            remember(ctx, 'updateLater' + key, { target: marker.revision ?? marker.sha, version: marker.expected })
            setState({ ...state, marker })
          }
        }
        setManual(null)
        if (state.phase === 'done') setState({ phase: 'idle', step: 0 })
      }
    }
  }
}
