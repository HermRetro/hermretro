import { host, useCallback, useContext, useEffect, useRef, useValue } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { RPC_PLAYER } from '#core/rpc.js'
import { BUILD_PRESENTED, BUILD_PREVIEW, notePresented, StudioPlayerTarget } from '#areas/player/index.js'
import { LIVE_PLAYER } from '#shared/player/live.js'
import { buildRuntime } from '#pages/build/chat/store.js'
import { canPlayInBuild } from './play-card.js'
import { bindPlaytest } from './use-playtest.js'

export function useInlinePlayer({ state, mountedGame, leave }, game, chat, visible, onLibraryChanged, build) {
  const gameId = game?.id
  const { key: target, canUseBackend } = useContext(StudioPlayerTarget)
  const mounted = useValue(mountedGame)
  const onFrame = useCallback(frame => mountedGame.set(frame ? gameId : null), [mountedGame, gameId])
  const { openFor, previewOpen, since, capture } = useValue(state)
  const selectedAt = useValue(since)
  const presentations = useValue(BUILD_PRESENTED)
  const previews = useValue(BUILD_PREVIEW)
  const preview = previews[gameId]
  const sessionId = game?.buildSession
  const event = presentations[gameId]
  const fromHistory = event?.fromHistory ? event : null

  useEffect(() => { void capture() }, [capture, fromHistory])

  // The gateway may suppress tool progress. An empty notification wakes the selected conversation only.
  // A tool running outside the gateway may have no event service, so check again at turn end.
  useEffect(() => {
    if (!visible || !Number.isFinite(selectedAt) || chat?.opening || !canUseBackend()) return
    const pending = !gameId && state.get().startedChat
    if (!sessionId && !pending) return
    let active = true
    const check = () => {
      if (!active || !canUseBackend()) return
      if (pending) return onLibraryChanged()
      void callStudioOnly(RPC_PLAYER, { id: gameId, sessionId, previewSince: selectedAt }, 5000).then(answer => {
        const notice = answer?.preview
        if (active && canUseBackend() && answer?.ok && notice?.gameId === gameId
          && notice.sessionId === sessionId && notice.openedAt > selectedAt) {
          notePresented({ ...notice, desktopPreview: true })
        }
      }).catch(() => {}) // A closed worker leaves the normal Play target alone.
    }
    const stop = host.onEvent?.('plugin.hermretro.preview', event => { if (!event?.replayed) check() })
    if (!pending && ((!chat?.busy && chat?.lastCompleteAt) || state.get().startedChat)) check()
    return () => {
      active = false
      stop?.()
    }
  }, [state, visible, gameId, sessionId, selectedAt, chat?.lastCompleteAt, chat?.busy, chat?.opening, canUseBackend, onLibraryChanged])

  // A new message returns to chat after the current save. Later preview events in
  // this same turn must leave a player opened by the user alone.
  useEffect(() => {
    if (chat?.busy && gameId && state.get().openFor === gameId && !state.get().previewOpen) {
      return leave(() => state.set({ ...state.get(), openFor: null }))
    }
  }, [state, gameId, chat?.busy, leave])

  useEffect(() => {
    const current = state.get()
    if (!gameId || !preview || current.previews?.[gameId] === preview || current.since !== since
      || selectedAt === undefined || chat?.opening) return

    const surface = LIVE_PLAYER.get()
    const ours = preview.sessionId && (preview.sessionId === chat?.runtime || preview.sessionId === sessionId
      || (sessionId && buildRuntime.get(preview.sessionId) === sessionId))
    // A newer preview is also the retry target for a failed open. Never convert a manual Play into a preview.
    const show = ours && visible && (current.openFor !== gameId || current.previewOpen) && (surface === null || surface === `build:${gameId}`)
      && (selectedAt === null || preview.openedAt > selectedAt)
    state.set({ ...current, previews, ...(show ? { openFor: gameId, previewOpen: preview.openedAt } : {}) })
    onLibraryChanged()
  }, [state, gameId, preview, previews, since, selectedAt, chat?.opening, chat?.runtime, sessionId, visible, onLibraryChanged])

  const refreshed = useRef(null)
  useEffect(() => {
    // A preview can refresh Play during a turn. Only a click takes the live player.
    if (!gameId || (chat?.busy && !event?.preview) || chat?.opening) {
      return
    }
    const current = state.get()
    const unseen = event && event.seq > (current.seen[gameId]?.seq ?? 0)
    const newConversation = current.startedChat && [event?.sessionId, event?.conversationId]
      .some(id => id === current.startedChat || buildRuntime.get(id) === current.startedChat)
    const afterSelection = Number.isFinite(event?.t)
      ? typeof selectedAt === 'number' && event.t > selectedAt
      : !fromHistory && selectedAt !== undefined
    const presented = current.since === since && unseen && (newConversation || afterSelection)
    if (presented) state.set({ ...current, seen: presentations })

    // A restore or another compile can finish without presenting the game. Share
    // the presentation refresh so a single turn reads the finished ROM only once.
    const ref = !chat?.busy && chat?.lastCompleteAt && build?.buildRef
    const finished = ref && ref !== refreshed.current
    if (finished) refreshed.current = ref
    const stale = game?.state !== 'ready' || !build?.romSha256 || build.romSha256 !== game.rom?.sha256
    if (presented || (finished && stale)) onLibraryChanged()
  }, [state, gameId, presentations, event, fromHistory, since, selectedAt, chat?.busy, chat?.opening,
    chat?.lastCompleteAt, build?.buildRef, onLibraryChanged])

  const playerReady = selectedAt !== undefined
  const available = visible && !chat?.opening && !chat?.missing && !chat?.failure
  const playerOpen = Boolean(playerReady && available && gameId && openFor === gameId
    && (previewOpen || canPlayInBuild(game, mounted === gameId)))

  return {
    playerOpen,
    previewAt: playerOpen && previewOpen,
    onBound: stored => bindPlaytest(target, gameId, stored),
    onFrame,
    onPlay: useCallback(() => gameId && state.set({ ...state.get(), openFor: gameId }), [state, gameId]),
    onClosePlayer: () => leave(() => state.set({ ...state.get(), openFor: null, previewOpen: false, seen: BUILD_PRESENTED.get() }))
  }
}
