import { useEffect, useRef, useState } from '#sdk'
import { remember, stored } from '#shared/storage.js'
import { UPDATE_MARKER, UPDATE_PENDING } from './flow.js'
import { isNewer, stable } from './versions.js'

const MARKER_FRESH_MS = 15 * 60_000

export function belongs(marker, scope) {
  return !marker?.profile || (marker.profile === scope.profile && marker.connectionId === scope.connectionId)
}

// Wait for status before consulting storage. A cold start has no previous version to announce.
// A completed in-page update already has its own message, even when the profile was reloaded.
export function useNotices({ ctx, scope, studioOwnsInstall, version, stale, settled, resolving, state, setState, offer, latest }) {
  const key = JSON.stringify([scope.connectionId, scope.profile])
  const initialized = useRef(null)
  const [manual, setManual] = useState(null)
  const [dismissed, setDismissed] = useState(null)
  const seen = dismissed?.key === key ? dismissed : stored(ctx, 'updateLater' + key) ?? stored(ctx, 'updateLater')
  const putAway = Boolean(offer && (seen?.target === offer.revision || (latest && seen?.version === latest)))
  const notice = JSON.stringify([key, offer?.source, offer?.revision])
  const idle = state.phase === 'idle' && !state.queued
  const initializedHere = initialized.current?.key === key
  // If the gateway failed to reload, keep its recovery details accessible on this connection.
  const recovery = !scope.profile && initialized.current?.connectionId === scope.connectionId && state.phase === 'partial'
  const open = idle ? Boolean(offer && (manual === notice || (!resolving && !putAway))) : manual === key

  useEffect(() => {
    if (!settled) return
    const previous = stored(ctx, 'updateVersion' + key)
    const first = initialized.current?.key !== key
    initialized.current = { key, connectionId: scope.connectionId }
    if (!stale && stable(version) && (!stable(previous) || isNewer(version, previous))) remember(ctx, 'updateVersion' + key, version)
    if (first) {
      const marker = stored(ctx, UPDATE_MARKER)
      const pending = stored(ctx, UPDATE_PENDING)
      if (marker && belongs(marker, scope)) {
        remember(ctx, UPDATE_MARKER, null)
        if (Date.now() - Number(marker.at ?? 0) < MARKER_FRESH_MS) {
          // The installing gateway may still require a restart after the studio reloaded.
          const restart = marker.restart && !(studioOwnsInstall && !stale && isNewer(version, marker.from))
          setState({ phase: restart ? 'restart' : 'done', step: 0, announce: restart, restartFor: 'hermes', from: marker.from, external: marker.external })
          setManual(restart ? null : key)
          return
        }
      }
      if (pending && belongs(pending, scope)) {
        setState({ phase: 'partial', step: 0, error: pending.error ?? null })
        setManual(null)
        return
      }
      setState({ phase: 'idle', step: 0 })
      setManual(null)
    }
    if (!stale && (first || idle) && isNewer(version, previous)) {
      setState({ phase: 'done', step: 0, from: previous, external: true })
      setManual(key)
    }
  }, [key, version, stale, settled, studioOwnsInstall])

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
        setManual(null)
        if (state.phase === 'done') setState({ phase: 'idle', step: 0 })
      }
    }
  }
}
