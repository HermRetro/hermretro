import { useCallback, useContext, useEffect, useValue } from '#sdk'
import { BUILD_PRESENTED, StudioPlayerTarget } from '#areas/player/index.js'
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
  const event = presentations[gameId]
  const fromHistory = event?.fromHistory ? event : null

  useEffect(() => { void capture() }, [capture, fromHistory])

  useEffect(() => {
    // Starting a turn dismisses the popup. A presentation refreshes the launch card
    // but only a click can take the live game from another surface.
    if (chat?.busy && state.get().openFor === gameId) {
      state.set({ ...state.get(), openFor: null })
    }
    if (!gameId || chat?.busy || chat?.opening) {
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
  const idle = visible && !chat?.busy && !chat?.opening && !chat?.missing && !chat?.failure
  const playerOpen = Boolean(playerReady && idle && gameId && openFor === gameId
    && canPlayInBuild(game, mounted === gameId))

  return {
    playerOpen,
    onBound: stored => bindPlaytest(target, gameId, stored),
    onFrame,
    onPlay: useCallback(() => gameId && state.set({ ...state.get(), openFor: gameId }), [state, gameId]),
    onClosePlayer: () => leave(() => state.set({ ...state.get(), openFor: null, seen: BUILD_PRESENTED.get() }))
  }
}
