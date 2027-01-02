import { useCallback, useEffect, useMemo, useRef, useState, useQuery } from '#sdk'
import { remember } from '#shared/storage.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, leaveLive, releaseLive, saveFailed } from '#shared/player/live.js'
import { studioError, studioPlayerRequest } from '#core/backend.js'
import { useChromatic } from '#areas/chromatic/index.js'
import { useGameImage, useGamesShelf, useRemovedGames } from '#areas/games/index.js'
import { DEMO_ID, ID } from '#core/ids.js'
import { readGameBuildStatus } from './build-status.js'
import { annotateGame, askAboutGame } from './capture.js'
import { EMULATOR_GAME, pickedGame, useMountedGame } from './continuity.js'
import { lendEmulator } from './open-emulator.js'
import { usePlayerQuery } from './query.js'
import { playableUpdate } from './stage.js'
import { useTitleScreen } from './title-screen.js'

/** Owns the persistent Studio emulator stage, game selection, live player claim, and bridge state. */
export function useStudioEmulator({
  actionsReady,
  buildFrame,
  canOpenPlayer,
  canUseBackend,
  ctx,
  frameRef,
  gated,
  gamesProfile,
  go,
  isCurrentGateway,
  liveOwner,
  metadataScope,
  optionsOpen,
  page,
  pageLive,
  playerTarget,
  readMetadata,
  returning,
  retainingBuild,
  retainingEmulator,
  skipDemo,
  running
}) {
  const onEmulator = page === 'emulator'
  const [emu, setEmu] = useState(() => ({ id: pickedGame(ctx), reload: 0 }))
  const [emuOpened, setEmuOpened] = useState(false)
  const [dismissed, setDismissed] = useState(null)
  const [capturesOpen, setCapturesOpen] = useState(false)
  const [watchingClip, setWatchingClip] = useState(false)
  const pickedLibraryGame = Boolean(emu.id && emu.id !== DEMO_ID)
  const checkPicked = actionsReady && pickedLibraryGame
  const buildStatus = useQuery({
    queryKey: [ID, 'gameBuildStatus', gamesProfile, emu.id, metadataScope],
    queryFn: query => readMetadata(query, request => readGameBuildStatus(request, emu.id)),
    enabled: checkPicked,
    refetchInterval: checkPicked && onEmulator && pageLive ? 5_000 : false,
    refetchOnWindowFocus: onEmulator && pageLive,
    retry: false
  })
  const current = buildStatus.data?.game
  const { games, shelf, demo, gameList, catalogPick, seedPlay } = useGamesShelf({
    enabled: actionsReady,
    returning,
    showingGames: page === 'games',
    usingShelf: page === 'games' || page === 'discover' || page === 'build' || optionsOpen,
    gamesProfile,
    metadataScope,
    readMetadata,
    selectedId: emu.id
  })
  useRemovedGames({
    emulator: retainingEmulator ? emu.id : null,
    inline: retainingBuild ? buildFrame : null,
    refetchBuild: buildStatus.refetch,
    refetchShelf: games.refetch,
    isCurrentGateway
  })
  const libraryError = shelf.isError ? studioError(shelf.error, 'list your games') : null
  const picked = gameList.find(item => item.id === emu.id)
  const missing = buildStatus.data?.code === 'NO_GAME' && !buildStatus.isFetching && !buildStatus.isError
  const removed = pickedLibraryGame && (running || retainingEmulator) && missing
  const fallback = removed || !pickedLibraryGame
  const selected = useMemo(
    () => (fallback
      ? (skipDemo ? null : demo)
      : current ? { ...(catalogPick ?? picked), ...current } : catalogPick ?? picked ?? null),
    [fallback, skipDemo, demo, current, catalogPick, picked]
  )
  const game = useMountedGame({ frameRef: pageLive ? frameRef : null, target: playerTarget, profile: gamesProfile, selection: emu, game: selected })
  const gameError = game ? null : buildStatus.isError ? studioError(buildStatus.error, 'read the game build') : libraryError

  // A picked game gone from the library is forgotten, so a different game made later in its folder (with the same
  // id) is never played here without a new Play.
  useEffect(() => {
    if (removed) {
      setEmu(curr => ({ id: null, reload: curr.reload }))
      remember(ctx, EMULATOR_GAME, null)
    }
  }, [removed, emu.id])

  useEffect(() => {
    if (onEmulator && game) {
      setEmuOpened(true)
    }
  }, [onEmulator, game?.id])

  // One game runs at a time. Visiting the Emulator page never takes the game from a tab beside the
  // chat (that would restart a game the user is playing); the page offers "Bring it here" instead and
  // only plays when nothing else does.
  useEffect(() => {
    if (onEmulator && running && liveOwner === null) {
      claimLive('page')
    }
  }, [onEmulator, running, liveOwner])

  useEffect(() => () => releaseLive('page'), [])

  const { player, opened, retryFrame, markSaved } = usePlayerQuery({
    id: game?.id ?? null,
    reload: emu.reload,
    game: current,
    queryFn: studioPlayerRequest(game?.id, () => Boolean(selected) && canOpenPlayer()),
    enabled: (running || retainingEmulator) && emuOpened && Boolean(game) && pageLive,
    canRequest: actionsReady && Boolean(selected),
    target: playerTarget
  })
  const stageRef = useRef(null)
  const currentBuild = playableUpdate(buildStatus.isError ? null : current, player.data)
  const rebuilt = Boolean(pageLive && currentBuild && dismissed !== currentBuild)

  const showPlayerStage = running && !gated && (emuOpened || onEmulator)
  const frameKey = (showPlayerStage || retainingEmulator) && pageLive && game && player.data?.url && !player.isError && !player.data.error
    ? `${opened}:${player.data.url}`
    : null
  const playerVisible = Boolean(showPlayerStage || frameKey) && pageLive && onEmulator
  const chromatic = useChromatic(game)
  const visible = playerVisible && !optionsOpen && !chromatic && !watchingClip
  const bridge = usePlayerBridge({ ctx, gameId: game?.id, frameKey, frameRef, onAnnotate: data => annotateGame(ctx, game, data, canUseBackend), visible })
  const { snap, saveForChat } = chromatic ?? bridge
  const ask = useCallback(() => askAboutGame(ctx, game, { snap, saveForChat }, canUseBackend), [ctx, game, snap, saveForChat, canUseBackend])

  const artwork = buildStatus.isError ? null : current
  const image = useGameImage(artwork, actionsReady && onEmulator && pageLive)
  const thumbnailGame = actionsReady && onEmulator && pageLive && artwork?.id === game?.id && image && !image.thumb ? artwork?.id : null
  const playing = visible && bridge.frame.ready && !bridge.frame.paused
  const onFrameLoad = useTitleScreen({ ctx, frameKey, frameRef, gameId: thumbnailGame, playing, snap: bridge.snap, canUseBackend })

  // Rapid Play requests share the outgoing frame's save. Only the last choice opens.
  const switching = useRef(null)
  useEffect(() => () => {
    switching.current?.drop?.()
    switching.current = null
  }, [frameKey])
  const play = useCallback(id => {
    if (switching.current) {
      switching.current.id = id
    } else {
      const choice = { id }
      switching.current = choice
      choice.drop = leaveLive('page', () => {
        switching.current = null
        markSaved()
        seedPlay(choice.id)
        setEmu(curr => ({ id: choice.id, reload: curr.reload + 1 }))
        remember(ctx, EMULATOR_GAME, choice.id)
      }, notified => {
        switching.current = null
        if (!notified) saveFailed()
      })
    }
    go('emulator')
  }, [ctx, go, markSaved, seedPlay])
  // Returning from an install notice must preserve a game already in progress.
  useEffect(() => lendEmulator(id => (id === emu.id ? go('emulator') : play(id))), [emu.id, go, play])

  return {
    ask,
    bridge,
    capturesOpen,
    currentBuild,
    empty: fallback && skipDemo,
    frameKey,
    game,
    gameError,
    gameList,
    games,
    libraryError,
    onEmulator,
    onFrameLoad,
    play,
    player,
    playerVisible,
    rebuilt,
    retryFrame,
    selected,
    setCapturesOpen,
    setWatchingClip,
    setDismissed,
    setEmu,
    shelf,
    showPlayerStage,
    stageRef
  }
}
