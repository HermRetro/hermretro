import { host, useEffect, useMemo, useRef, useState, useValue } from '#sdk'
import { describeRequestError } from '#core/backend.js'
import { useDraftPick } from '#areas/models/index.js'
import { playerSelection } from '#areas/player/index.js'
import { isUpdating, UPDATING_MESSAGE } from '#areas/update/index.js'
import { bindDraft } from '#pages/build/composer/draft.js'
import { buildRpc } from './binding.js'
import { attachRom, sameStudio } from './rom.js'
import { createBuildChat, openBuildChat, sendBuildChat } from './actions.js'
import { useReplyQueue } from './send-queued.js'
import { settleThoughts } from './history-answers.js'
import { BUILD_STARTING, BUILD_VIEWING, chatRequest, patchChat, useBuildChat, useBuildChatStates } from './store.js'
import { useInlinePlayer } from '#pages/build/player/use-inline-player.js'
import { useBuildSelection } from './selection.js'
import { switcherEntries } from '#pages/build/header/switcher.js'
import { buildHistory, deriveTurns } from '#pages/build/transcript/turns.js'

/** Owns Build page conversation state, selection, binding, rail/pending lists, and chat lifecycle actions. */
export function useBuildConversation({
  backendReady,
  changePending,
  ctx,
  games,
  loaded,
  localPending,
  onLibraryChanged,
  onSelect,
  pendingGames,
  playerVisit,
  selection,
  unavailable
}) {
  const startingGames = useValue(BUILD_STARTING)
  // Bindings made this visit, until the library answers with them.
  // released: game id → the stored id it let go of with Stop editing, until the library stops listing it.
  const [local, setLocal] = useState({ bound: {}, released: {} })
  const selected = useBuildSelection(ctx, selection, onSelect)

  const rail = useMemo(
    () =>
      games.map(game => {
        const session = game.session && local.released[game.id] !== game.session.storedId ? game.session : null
        const bound = local.bound[game.id]
        // Keep an accepted replacement visible while the game list still reports the old binding.
        const linked = session?.storedId
        const buildSession = (!linked || linked === bound?.replaces ? bound?.stored : null) ?? linked ?? null

        return { ...game, session, title: game.displayTitle || game.title, buildSession }
      }),
    [games, local.bound, local.released]
  )
  const pending = useMemo(
    () =>
      [
        ...(Array.isArray(pendingGames) ? pendingGames : []),
        ...localPending.filter(item => !(pendingGames ?? []).some(known => known.storedId === item.storedId))
      ].filter(item => !rail.some(game => game.buildSession === item.storedId)),
    [pendingGames, localPending, rail]
  )

  // Render the same conversation even on the first render where its game replaces the pending entry.
  const pendingId = selected.startsWith('pending:') ? selected.slice('pending:'.length) : null
  const made = pendingId ? rail.find(game => game.buildSession === pendingId) : null
  useEffect(() => {
    if (made) {
      onSelect(made.id)
    }
  }, [made?.id])

  const game = made ?? rail.find(item => item.id === selected) ?? null
  const pendingItem = pending.find(item => item.storedId === pendingId) ?? null
  // A conversation in another Hermes profile is not opened (or replaced) from here.
  const elsewhere = Boolean(game?.session && game.session.thisProfile === false)
  const stored = elsewhere ? null : (game?.buildSession ?? pendingItem?.storedId ?? null)
  const chat = useBuildChat(stored)
  const states = useBuildChatStates(stored)

  // While a New Game conversation has not made its game yet, look at the library after each turn.
  useEffect(() => {
    if (pending.some(item => states[item.storedId]?.busy === false)) {
      onLibraryChanged()
    }
  }, [pending.map(item => states[item.storedId]?.busy).join(',')])

  const missingSelection = selected !== 'new' && !game && !pendingItem
  const unreadable = loaded && missingSelection && !pendingId && unavailable.includes(selected)
  const removed = loaded && missingSelection && (pendingId ? !states[pendingId]?.busy : !unreadable)
  const waitingForSelection = missingSelection && (!loaded || !pendingId)

  const select = key => {
    if (backendReady) void playerVisit.choose(key === selected ? null : () => onSelect(key))
  }

  // A remembered selection that is gone (game removed, New Game discarded elsewhere) falls back to New game.
  useEffect(() => {
    if (removed) {
      select('new')
    }
  }, [removed, selected])

  // Presentations of the game shown here play in this conversation, not in a tab beside the chat.
  useEffect(() => {
    BUILD_VIEWING.set(game?.id ?? null)

    return () => BUILD_VIEWING.set(null)
  }, [game?.id])

  // A restart is permission to replace one missing conversation, not whatever is bound later.
  const [restartIds, setRestartIds] = useState({})
  const replaces = game && stored && restartIds[game.id] === stored ? stored : null
  const fresh = Boolean(game && !elsewhere && (!stored || replaces))
  useEffect(() => {
    setRestartIds(current => {
      const kept = Object.entries(current).filter(([id, expected]) => rail.some(item => item.id === id && item.buildSession === expected))

      return kept.length === Object.keys(current).length ? current : Object.fromEntries(kept)
    })
  }, [rail])
  const [draftPick, setDraftPick, draftOptions] = useDraftPick(ctx, selected === 'new' || fresh)
  const startingGame = startingGames.has(game?.id)
  // A stored conversation not attached yet is opening from its first frame, before the effect below asks for it.
  const opening = Boolean(chat?.opening || (stored && !fresh && !chat?.runtime && !chat?.failure && !chat?.missing && !chat?.deleted))

  const sendReply = useReplyQueue(ctx, stored, chat?.runtime)
  useEffect(() => {
    if (stored && chat?.runtime) {
      void settleThoughts(stored, chat.runtime)
    }
  }, [stored])

  useEffect(() => {
    if (!stored || chat?.runtime || chat?.opening || chat?.failure || chat?.deleted) {
      return
    }

    // The library already knows this profile has no such session: no resume needed to say so.
    if (game?.session?.storedId === stored && game.session.exists === false) {
      patchChat(stored, current => (current.missing ? current : { ...current, missing: true }))
    } else {
      void openBuildChat(stored, game?.id)
    }
  }, [stored, chat?.runtime])

  // A reply that finished while the user looked at this conversation is read.
  useEffect(() => {
    if (stored && chat && !chat.busy && (chat.lastCompleteAt ?? 0) > (chat.seenAt ?? 0)) {
      patchChat(stored, current => ({ ...current, seenAt: Date.now() }))
    }
  }, [stored, chat?.lastCompleteAt, chat?.busy])

  // Nothing that starts work in the hermretro profile runs while hermretro is updating (the update reloads it).
  const refuseWhileUpdating = () => {
    if (!isUpdating()) {
      return false
    }

    host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

    return true
  }

  // True once the conversation holds the idea (New Game then clears its kept draft); false leaves the draft as it is.
  const startGame = async ({ idea, name, plan, rom, onProgress, engineRelease }) => {
    if (refuseWhileUpdating()) {
      return false
    }

    let id = null
    let upload = null
    let submitted = false
    const current = () => !rom || sameStudio(rom)

    try {
      id = await createBuildChat(name.trim() || 'New game', draftPick, draftOptions.data)
      if (!current()) throw new Error('The studio connection changed.')
      // The backend tells the agent each turn that this is a New Game conversation (and how to start), so
      // the idea is sent as the user wrote it.
      const recorded = await buildRpc({ action: 'start', stored: id, name: name.trim() || null, plan, ...(engineRelease ? { engineRelease } : {}) })
      const firstTurn = await playerSelection(id, recorded?.pending?.createdAt)
      if (rom) upload = await attachRom(id, rom, onProgress)
      if (!current()) throw new Error('The studio connection changed.')

      // Keep the same conversation and ROM on a lost receipt. A definite refusal leaves the idea in New Game.
      submitted = await sendBuildChat(id, idea.trim(), idea.trim(), upload ? [upload.item] : [], { ctx, firstMessage: true, mustLand: true })
      if (!submitted) {
        if (!isUpdating()) {
          host.notify({ kind: 'error', message: 'Could not start the conversation: Hermes did not take the first message.' })
        }

        return false
      }

      const created = { storedId: id, name: name.trim() || null, createdAt: Date.now() / 1000 }

      changePending(current => [...current, created])
      playerVisit.accept(firstTurn, () => onSelect(`pending:${id}`))
      onLibraryChanged()

      return true
    } catch (error) {
      host.notify({ kind: 'error', message: `Could not start the conversation: ${describeRequestError(error).message}` })
      return false
    } finally {
      if (id && !submitted) {
        // Discard needs the active reservation to release this chat's bytes.
        if (upload) await upload.discard()
        if (current()) void buildRpc({ action: 'cancel', stored: id }).catch(() => {})
      }
    }
  }

  // A New Game conversation that has not made its game can be let go: it leaves the rail (the hidden
  // session stays in Hermes, reachable from Open in full chat before discarding).
  const discard = async item => {
    try {
      await buildRpc({ action: 'cancel', stored: item.storedId })
    } catch (error) {
      host.notify({ kind: 'error', message: `Could not discard it: ${describeRequestError(error).message}` })

      return
    }

    changePending(current => current.filter(entry => entry.storedId !== item.storedId))
    select('new')
    onLibraryChanged()
  }

  const shownStored = fresh ? null : stored
  const shownChat = shownStored ? chat : null
  // An opening conversation's history counts for nothing on the page until it is drawn.
  const shownItems = shownChat?.unsettled ? null : (shownChat?.items ?? null)
  const binding = local.bound[game?.id]
  // Keep a first edit's composer until handoff; a pending New Game uses its stored ID throughout.
  const composerKey = binding && binding.stored === stored ? (binding.replaces ?? game.id) : (stored ?? game?.id ?? '')

  // Derive turns and build history once per active conversation; keep settled builds between turns for the header.
  const turns = useMemo(() => deriveTurns(shownItems ?? [], Boolean(shownChat?.busy)), [shownItems, shownChat?.busy])
  const turnBuilds = useMemo(() => buildHistory(turns), [turns])
  const settledBuilds = useRef({ stored: null, value: null })

  if (!shownChat?.busy || settledBuilds.current.value === null || settledBuilds.current.stored !== shownStored) {
    settledBuilds.current = { stored: shownStored, value: turnBuilds }
  }

  const builds = settledBuilds.current.value
  const inlinePlayer = useInlinePlayer(playerVisit, game, chat, !waitingForSelection && !elsewhere, onLibraryChanged, builds.at(-1))

  // Bind a blank conversation to its game on the first message.
  const send = async (text, attachments = [], shown = text, options) => {
    if (refuseWhileUpdating()) {
      return false
    }

    const cursor = playerVisit.state.get().capture()
    if (!fresh) {
      if (cursor) await cursor
      return sendReply(text, shown, attachments, options)
    }

    const { id, title } = game
    // Check the shared atom directly, including two sends before React renders the disabled composer.
    if (BUILD_STARTING.get().has(id)) {
      return false
    }
    BUILD_STARTING.set(new Set([...BUILD_STARTING.get(), id]))
    try {
      const target = await createBuildChat(title, draftPick, draftOptions.data)

      if (refuseWhileUpdating()) {
        return false
      }
      await Promise.all([
        buildRpc({ action: 'bind', game: id, stored: target, ...(replaces ? { replace: replaces } : {}) }),
        cursor
      ])
      inlinePlayer.onBound(target)
      bindDraft(ctx, stored, game, target)
      setLocal(current => ({ ...current, bound: { ...current.bound, [id]: { stored: target, replaces: stored } } }))
      onLibraryChanged()
      return await sendBuildChat(target, text, shown, attachments, { ...options, ctx })
    } catch (error) {
      host.notify({ kind: 'error', message: `Could not start the conversation: ${describeRequestError(error).message}` })
      return false
    } finally {
      BUILD_STARTING.set(new Set([...BUILD_STARTING.get()].filter(gameId => gameId !== id)))
    }
  }

  const startOver = () => {
    if (game && stored && chat?.missing && !BUILD_STARTING.get().has(game.id)) {
      setRestartIds(current => ({ ...current, [game.id]: stored }))
    }
  }

  // Stop editing: the game leaves Editing now and is back under Edit a game. Its conversation is kept
  // and shown in the Hermes sidebar again, so it is not lost; the next edit starts a new one.
  const stopEditing = async target => {
    const storedId = target?.buildSession

    if (!storedId) {
      return
    }

    try {
      await buildRpc({ action: 'unbind', game: target.id, stored: storedId })
    } catch (error) {
      host.notify({ kind: 'error', message: `Could not stop editing ${target.title}: ${describeRequestError(error).message}` })

      return
    }

    void chatRequest('session.set_hidden', { session_id: storedId, hidden: false }).catch(error =>
      console.warn('[hermretro] could not show the old conversation in the sidebar:', describeRequestError(error).message)
    )
    setLocal(current => {
      const bound = { ...current.bound }

      delete bound[target.id]

      return { ...current, bound, released: { ...current.released, [target.id]: storedId } }
    })

    if (selected === target.id) {
      select('new')
    }

    onLibraryChanged()
  }

  const title = game?.title ?? pendingItem?.name ?? (waitingForSelection ? 'Build' : 'New game')
  const entries = useMemo(() => switcherEntries(rail, pending, states, selected), [rail, pending, states, selected])
  const library = useMemo(() => rail.filter(item => !item.buildSession && item.id !== selected), [rail, selected])

  // Ctrl+1…9 switches to the game in that place of the menu (Hermes binds no Ctrl+digit).
  useEffect(() => {
    if (!backendReady) return undefined

    const onKey = event => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || !/^[1-9]$/.test(event.key)) {
        return
      }

      const entry = entries[Number(event.key) - 1]

      if (entry) {
        event.preventDefault()
        select(entry.key)
      }
    }

    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [entries, backendReady])

  return {
    builds,
    composerKey,
    discard,
    draftOptions,
    draftPick,
    elsewhere,
    entries,
    fresh,
    game: useMemo(() => inlinePlayer.previewAt ? { ...game, previewAt: inlinePlayer.previewAt } : game, [game, inlinePlayer.previewAt]),
    inlinePlayer,
    library,
    opening,
    pendingItem,
    refuseWhileUpdating,
    select,
    selected,
    send,
    setDraftPick,
    shownChat,
    shownStored,
    startGame,
    startingGame,
    startOver,
    stopEditing,
    stored,
    title,
    turnBuilds,
    turns,
    unreadable,
    waitingForSelection
  }
}
