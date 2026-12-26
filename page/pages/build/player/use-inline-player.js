import { useCallback, useContext, useEffect, useValue } from '#sdk'
import { BUILD_PRESENTED, BUILD_PREVIEW, StudioPlayerTarget } from '#areas/player/index.js'
import { LIVE_PLAYER } from '#shared/player/live.js'
import { buildRuntime } from '#pages/build/chat/store.js'
import { canPlayInBuild } from './play-card.js'
import { bindPlaytest } from './use-playtest.js'

export function useInlinePlayer({ state, mountedGame, leave }, game, chat, visible, onLibraryChanged) {
  const gameId = game?.id
  const { key: target } = useContext(StudioPlayerTarget)
  const mounted = useValue(mountedGame)
  const onFrame = useCallback(frame => mountedGame.set(frame ? gameId : null), [mountedGame, gameId])
  const { openFor, since, capture } = useValue(state)
  const selectedAt = useValue(since)
  const presentations = useValue(BUILD_PRESENTED)
  const previews = useValue(BUILD_PREVIEW)
  const preview = previews[gameId]
  const event = presentations[gameId]
  const fromHistory = event?.fromHistory ? event : null

  useEffect(() => { void capture() }, [capture, fromHistory])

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
    const ours = preview.sessionId && (preview.sessionId === chat?.runtime || preview.sessionId === game?.session?.storedId
      || (game?.session?.storedId && buildRuntime.get(preview.sessionId) === game.session.storedId))
    const show = ours && visible && (surface === null || surface === `build:${gameId}`)
      && (selectedAt === null || preview.openedAt > selectedAt)
    state.set({ ...current, previews, ...(show ? { openFor: gameId, previewOpen: true } : {}) })
    onLibraryChanged()
  }, [state, gameId, preview, previews, since, selectedAt, chat?.opening, chat?.runtime, game?.session?.storedId, visible, onLibraryChanged])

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
    if (current.since === since && unseen && (newConversation || afterSelection)) {
      state.set({ ...current, seen: presentations })
      // The shelf can still describe the project before its first build or before a revision.
      onLibraryChanged()
    }
  }, [state, gameId, presentations, event, fromHistory, since, selectedAt, chat?.busy, chat?.opening, onLibraryChanged])

  const playerReady = selectedAt !== undefined
  const available = visible && !chat?.opening && !chat?.missing && !chat?.failure
  const playerOpen = Boolean(playerReady && available && gameId && openFor === gameId
    && canPlayInBuild(game, mounted === gameId))

  return {
    playerOpen,
    onBound: stored => bindPlaytest(target, gameId, stored),
    onFrame,
    onPlay: useCallback(() => gameId && state.set({ ...state.get(), openFor: gameId }), [state, gameId]),
    onClosePlayer: () => leave(() => state.set({ ...state.get(), openFor: null, previewOpen: false, seen: BUILD_PRESENTED.get() }))
  }
}
