import { pendingKey, saveActivation, useNotices } from './notices.js'
import { offerFor, readPlugin, sameOffer } from './offer.js'
import { host, useEffect, useQuery, useQueryClient, useRef, useState } from '#sdk'
import { remember, stored } from '#shared/storage.js'
import { LINKS } from '#shared/ui/links.js'
import { callBackend } from '#core/backend.js'
import { ID, PLUGINS_HREF, STUDIO_PROFILE } from '#core/ids.js'
import { RPC_RELEASES } from '#core/rpc.js'
import { routingVisit } from '#core/routing.js'
import { checkInstallation } from './installation.js'
import { busyChats, busySentence, installTarget, runReload, runUpdate, studioReloadTarget } from './flow.js'
import { canRestart, restartHere } from './activation.js'
import { setUpdating } from './lock.js'
import { isNewer, releasesBetween, stable } from './versions.js'

// Hermes checks for plugin updates about once a day; reading its answer is cheap but not free (every plugin's row).
// The releases (and their notes) are read from GitHub on the same clock.
const CHECK_EVERY_MS = 30 * 60_000
const BUSY_EVERY_MS = 5_000
const installingSentence = verb => `The game tools are being installed. You can ${verb} when that finishes.`
function queuedSentence(chats, installing) {
  if (installing) {
    return 'The game tools are being installed. The update starts as soon as that finishes.'
  }

  return chats.length === 1
    ? `"${chats[0]}" is building. The update starts as soon as it finishes.`
    : `Games are being built in ${chats.length} chats. The update starts as soon as they finish.`
}

/** While the toolchain installs or a chat in the hermretro profile builds, an update waits (`queued`): it must never
 *  swap the plugin under a build. */
export function usePluginUpdate({ ctx, status, running, installing = false, installError = null, confirmInstallIdle }) {
  const queryClient = useQueryClient()
  const installedIn = status.data?.plugin?.installed_in ?? null
  const profile = installedIn && !installedIn.linked ? (installedIn.profile ?? null) : null
  const version = status.data?.plugin?.version ?? null
  const owner = routingVisit()
  const scope = { connectionId: owner.connectionId ?? 'local', profile }
  const progress = pendingKey(ctx, scope)
  const offerKey = [ID, 'plugin-update', profile, scope.connectionId]
  const check = useQuery({
    queryKey: offerKey,
    queryFn: async () => {
      const target = await installTarget(installedIn, owner)

      return target ? { target, row: await readPlugin(target) } : { target: null, row: null }
    },
    enabled: running && Boolean(profile),
    refetchInterval: CHECK_EVERY_MS,
    staleTime: CHECK_EVERY_MS / 2,
    refetchOnWindowFocus: false,
    retry: false
  })
  const [state, setState] = useState({ phase: 'idle', step: 0 })
  const stale = Boolean(status.data?.restart_needed)
  const settled = running && Boolean(profile) && !status.isFetching && !status.isPlaceholderData && !status.isError
  const target = check.data?.target ?? null
  const row = check.data?.row ?? null
  const offer = running && profile && target && !stale && !check.isError ? offerFor(row, version) : null
  const tags = Boolean(offer && !offer.latest)
  const releases = useQuery({
    queryKey: [ID, 'releases', tags],
    queryFn: async () => (await callBackend(RPC_RELEASES, { tags: tags }, 30_000)).data,
    enabled: running && Boolean(profile) && (Boolean(offer) || state.phase === 'done'),
    refetchInterval: CHECK_EVERY_MS,
    staleTime: CHECK_EVERY_MS / 2,
    refetchOnWindowFocus: false,
    retry: false
  })
  const published = releases.data?.ok ? releases.data.releases : []
  const latest = offer?.latest ?? (tags ? stable(published.find(item => item.sha === offer.revision)?.version) : null)
  const ready = Boolean(offer) && (!latest || isNewer(latest, version))
  const notes = releasesBetween(published, version, latest)
  const studioExists = Boolean(status.data?.profile?.is_studio || status.data?.profile?.studio?.exists)
  const { open, setOpen, later, show, hide, initializedHere } = useNotices({
    ctx, scope, version, stale, state, setState, settled,
    studioExists, status: status.data,
    resolving: tags && releases.isFetching && !releases.data,
    offer: ready ? offer : null, latest
  })
  const busy = useRef(false)
  // The outside update this page is loading or loaded (`tried`), and the busy check a build refused it after (`after`):
  // it is tried again only on a newer idle answer, never in a loop.
  const auto = useRef({ tried: false, after: -1 })
  // Files on disk newer than what Hermes runs, in a copy Hermes installed (a linked checkout has the dev loop).
  const outside = settled && initializedHere && stale
  const needsBusyPoll = (ready && state.phase === 'idle' && (open || Boolean(state.queued))) || state.phase === 'partial' || outside
  const building = useQuery({
    queryKey: [ID, 'update-busy', scope.connectionId],
    queryFn: async () => busyChats(await studioReloadTarget(studioExists)),
    enabled: running && needsBusyPoll,
    refetchInterval: BUSY_EVERY_MS,
    retry: false
  })
  const fresher = state.raced && (building.dataUpdatedAt ?? 0) > state.racedAt
  const chats = (!fresher && state.raced) || (Array.isArray(building.data) ? building.data : [])

  useEffect(() => {
    if (fresher) {
      setState(current => ({ ...current, raced: undefined, racedAt: undefined }))
    }
  }, [fresher])
  const blockedFor = verb => (installing ? installingSentence(verb) : installError || (chats.length ? busySentence(chats, verb) : null))
  const blocked = blockedFor('update')

  const start = async (attempt = { options: {}, offer, latest, owner, profile }) => {
    if (busy.current || !target) return
    const pending = stored(ctx, progress)
    const resume = Boolean(pending)
    const { options } = attempt
    if (attempt.owner !== routingVisit() || attempt.profile !== profile || (!resume && !sameOffer(attempt.offer, offer))) {
      setState({ phase: 'idle', step: 0 })
      hide()
      return
    }
    show()
    if (blocked) {
      // A build or the toolchain install finishes by itself: the update waits for it. An install error does not.
      if (!installError) {
        setState(current => ({ ...current, queued: attempt }))
      }

      return
    }

    busy.current = true
    setUpdating(true)
    setState({ phase: 'updating', step: 0 })

    let outcome
    let marker

    try {
      let studio = null

      try {
        studio = await studioReloadTarget(studioExists)
      } catch (error) {
        outcome = { kind: 'failed', error: `Could not reach the hermretro profile (${String(error?.message ?? error)})` }
      }

      outcome ??= await runUpdate({
        install: target,
        studio,
        options,
        expected: attempt.offer,
        latest: attempt.latest,
        root: status.data?.plugin?.root,
        owner,
        pending,
        version,
        busy: () => busyChats(studio),
        confirmInstallIdle,
        onStep: step => setState(current => ({ ...current, step })),
        onWaiting: waiting => setState(current => ({ ...current, waiting })),
        mark: data => remember(ctx, progress, { ...scope, ...data, at: Date.now() }),
        refused: () => remember(ctx, progress, null),
        remember: result => {
          marker = { ...result, from: pending?.from ?? version, root: status.data?.plugin?.root }
          if (saveActivation(ctx, scope, marker)) remember(ctx, progress, null)
        }
      })
    } finally {
      busy.current = false
      setUpdating(false)
    }

    if (owner !== routingVisit()) return
    if (outcome.kind === 'changed') {
      queryClient.setQueryData(offerKey, { target, row: outcome.row })
      setState({ phase: 'idle', step: 0 })
      hide()
      return
    }
    void queryClient.invalidateQueries({ queryKey: [ID] })
    // Installed but not finished (now or by an earlier run): what is left is shown as a half-done update, never as
    // "nothing was changed".
    const half = outcome.kind === 'partial' || (stored(ctx, progress) && ['failed', 'blocked'].includes(outcome.kind))

    if (half) {
      remember(ctx, progress, { ...stored(ctx, progress), at: Date.now(), error: outcome.error ?? null })
      setState({ phase: 'partial', step: 0, error: outcome.error ?? null })
    } else if (outcome.kind === 'updated') {
      setState({ phase: 'verify', step: 2, marker })
    } else if (outcome.kind === 'current') {
      setState({ phase: 'idle', step: 0 })
      later()
      host.notify({ kind: 'success', message: 'hermretro is already up to date.' })
    } else if (outcome.kind === 'busy') {
      // A build started after the last check: the update waits for it, said until the next check answers.
      setState(current => ({
        phase: resume ? 'partial' : 'idle',
        step: 0,
        error: resume ? (current.error ?? null) : null,
        queued: resume ? false : attempt,
        raced: outcome.chats,
        racedAt: building.dataUpdatedAt ?? 0
      }))
    } else if (outcome.kind === 'review') {
      setState({ phase: 'review', step: 0, review: outcome, attempt })
    } else {
      setState({ phase: 'failed', step: 0, error: outcome.error, attempt })
    }
  }

  const reload = async () => {
    if (busy.current) {
      return
    }

    busy.current = true
    setUpdating(true)
    setState({ phase: 'updating', step: 1 })
    let outcome

    try {
      let studio = null

      try {
        const owner = routingVisit()
        studio = (await studioReloadTarget(studioExists)) ?? { ...owner.discovery.selection, owner }
      } catch (error) {
        outcome = { kind: 'failed', error: `Could not reach the hermretro profile (${String(error?.message ?? error)})` }
      }

      const install = await installTarget(installedIn, owner)

      // Installed into another profile than hermretro: its settings come from there, so that profile must be reached.
      if (!outcome && !install && profile && profile !== STUDIO_PROFILE) {
        outcome = { kind: 'failed', error: `Could not reach the ${profile} profile, where hermretro is installed` }
      }

      if (!outcome && install && status.data?.plugin?.root) {
        try {
          await checkInstallation(install, studio, status.data.plugin.root)
        } catch (error) {
          outcome = { kind: 'failed', error: String(error.message ?? error) }
        }
      }
      outcome ??= await runReload({
        root: status.data?.plugin?.root,
        install,
        studio,
        busy: () => busyChats(studio),
        confirmInstallIdle,
      })
    } finally {
      busy.current = false
      setUpdating(false)
    }

    if (owner !== routingVisit()) return
    if (outcome.kind === 'busy') {
      // A build started meanwhile: tried again once a newer check says nothing is building.
      auto.current = { tried: false, after: Date.now() }
      setState({ phase: 'idle', step: 0 })
    } else if (outcome.kind === 'failed') {
      setState({ phase: 'partial', step: 0, error: outcome.error, reloadOnly: true })
    } else {
      const restart = outcome.kind === 'restart'
      const marker = { result: 'updated', external: true, restart, gateways: restart ? [outcome.gateway] : [],
        processes: restart ? { [outcome.gateway]: outcome.process } : {},
        from: version, at: Date.now(), root: status.data?.plugin?.root }
      saveActivation(ctx, scope, marker)
      setState({ phase: 'verify', step: 2, marker })
    }

    void queryClient.invalidateQueries({ queryKey: [ID] })
  }

  // An update made outside this page: loaded as soon as nothing is being built, once per update (a later one, after
  // Hermes caught up with the last, is loaded again). Not over an update of this page's own under way or asking.
  const canLoad =
    outside && ['idle', 'failed'].includes(state.phase) && Array.isArray(building.data) && (building.dataUpdatedAt ?? 0) > auto.current.after && !blockedFor('reload')

  useEffect(() => {
    if (settled && initializedHere && !stale) {
      auto.current = { tried: false, after: -1 }
    }
  }, [settled, initializedHere, stale])

  useEffect(() => {
    if (canLoad && !auto.current.tried && !busy.current) {
      auto.current = { ...auto.current, tried: true }
      void reload()
    }
  }, [canLoad])

  useEffect(() => {
    const attempt = state.queued || state.attempt
    if (attempt && (!sameOffer(attempt.offer, offer) || attempt.owner !== owner || attempt.profile !== profile)) {
      setState({ phase: 'idle', step: 0 })
      hide()
    } else if (state.queued && state.phase === 'idle' && !blocked && !busy.current) {
      void start(state.queued)
    }
  }, [state.queued, state.attempt, state.phase, owner, profile, blocked, offer?.revision, offer?.source, offer?.latest])

  const restart = async () => {
    if (busy.current || blocked) return
    busy.current = true
    setUpdating(true)
    setState({ ...state, restarting: true })
    try {
      const restarted = await restartHere(owner, state.gateway, studioExists, confirmInstallIdle)
      if (owner !== routingVisit()) return
      if (restarted) {
        void queryClient.invalidateQueries({ queryKey: [ID] })
        // Even a successful SDK reply can precede a fresh status from the replacement process.
        setState(current => ({ phase: 'verify', step: 2, marker: current.marker }))
      } else setState(current => ({ ...current, restarting: false }))
    } catch (error) {
      if (owner === routingVisit()) setState(current => ({ ...current, restarting: false, restartError: String(error.message ?? error) }))
    } finally {
      busy.current = false
      setUpdating(false)
    }
  }

  const commands = () => {
    hide()
    if (!ctx.runAction?.('nav.commandPalette')?.ok) host.navigate(PLUGINS_HREF)
  }
  const phase = state.phase === 'verify' ? 'updating' : state.phase
  const current = state.activated ?? version

  return {
    visible: phase !== 'idle' || (initializedHere && ready),
    ready,
    external: state.external,
    from: state.from,
    checked: Boolean(row),
    linked: Boolean(installedIn?.linked),
    phase,
    step: state.step,
    blocked: state.queued && blocked && !installError ? queuedSentence(chats, installing) : blocked,
    queued: Boolean(state.queued),
    // whether what blocks it finishes by itself, so Update may wait for it
    queueable: !installError,
    waiting: state.waiting ?? null,
    error: state.error ?? null,
    discard: () => {
      if (busy.current || owner !== routingVisit() || !initializedHere || !settled || stored(ctx, progress)?.confirmed) return
      if (!remember(ctx, progress, null)) return
      hide()
      setState({ phase: 'idle', step: 0 })
      void queryClient.invalidateQueries({ queryKey: offerKey })
    },
    uncertain: phase === 'partial' && !state.reloadOnly && !stored(ctx, progress)?.confirmed,
    review: state.review ?? null,
    version: current,
    latest,
    notes,
    installedNotes: state.from ? releasesBetween(published, state.from, current) : published.filter(release => release.version === current),
    restartFor: state.restartFor,
    gateway: state.gateway,
    restarting: state.restarting,
    restartError: state.restartError,
    restart: canRestart(owner, state.gateway) ? restart : null,
    commands: typeof ctx.runAction === 'function' ? commands : null,
    recheck: () => setState({ phase: 'verify', marker: state.marker, step: 2 }),
    open,
    setOpen,
    start: () => void start(),
    canFinish: settled && initializedHere && (state.reloadOnly || Boolean(target)),
    finish: () => void (state.reloadOnly ? reload() : start()),
    agree: () => void start({ ...state.attempt, options: state.review.retry }),
    cancel: () => {
      setState({ phase: 'idle', step: 0 })
      if (!state.attempt || sameOffer(state.attempt.offer, offer)) later()
      else hide()
    },
    whatsNew: () => void ctx.os?.openExternal?.(LINKS.releases),
    openPlugins: () => { hide(); host.navigate(PLUGINS_HREF) }
  }
}
