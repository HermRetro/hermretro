import { Slot } from '#core/slots.js'
import { routingVisit, studioConnection } from '#core/routing.js'
import { Button, jsx, jsxs, useEffect, useRef, useState, useValue } from '#sdk'
import { Background } from '#core/background.js'
import { AGENT } from '#core/ids.js'
import { Working } from '#shared/ui/working.js'
import { AssetGame } from './assets/cache.js'
import { sendAssetChange } from './assets/changes.js'
import { restoreProjectBuild } from './header/build-restore.js'
import { BuildPill, BuildsMenu } from './header/builds-menu.js'
import { CartShelf } from './new-game/cart-shelf.js'
import { openInFullChat, reopenBuildChat, stopBuildChat } from './chat/actions.js'
import { BUILD_HELPER_PANEL } from './chat/store.js'
import { useContributions } from './header/contributions.jsx'
import { BuildComposer } from './composer/composer.js'
import { ChatModelPicker, DraftModelPicker } from './composer/model-picker.js'
import { HelperPanel } from './helper-panel/helper-panel.js'
import { useHelperWidth, widthStyle } from './helper-panel/helper-width.js'
import { BuildNewGame } from './new-game/new-game.js'
import { usePlanSession } from './plan/plan-session.js'
import { PlanQuiet, PlanView } from './plan/plan-view.js'
import { InlinePlayer } from './player/inline-player.js'
import { canPlayInBuild, PlayCard } from './player/play-card.js'
import { BuildSwitcher } from './header/switcher.js'
import { rootOf } from './transcript/project-root.js'
import { BuildPromptCard } from './transcript/questions.js'
import { BuildStatus } from './transcript/status.js'
import { Transcript } from './transcript/transcript.js'
import { useBuildConversation } from './chat/use-build-conversation.js'
import { AssetPopup } from './viewer/asset-popup.js'
import { OpenAsset } from './viewer/stage.js'

export function BuildPage({ ctx, onShowGames, draftFocus, games, selection, onSelect, pendingGames, localPending, changePending, loaded, libraryError, unavailable = [], onLibraryChanged, playerVisit, hardwareOn = false, backendReady = true, updating = false, canAttachRom = false }) {
  const helperPanel = useValue(BUILD_HELPER_PANEL)
  const [helperWidth, setHelperWidth] = useHelperWidth(ctx)
  // A turn to scroll to (the Builds menu's Show).
  const [focusTurn, setFocusTurn] = useState(null)
  // The New Game shelf's All games tile opens the switcher: { view, seq }, a new seq each time.
  const [switcherRequest, setSwitcherRequest] = useState(null)

  const conv = useBuildConversation({
    backendReady, changePending, ctx, games, loaded, localPending,
    onLibraryChanged, onSelect, pendingGames, playerVisit, selection, unavailable
  })
  const {
    builds, composerKey, discard, draftOptions, draftPick, elsewhere, entries, fresh, game,
    inlinePlayer: { onClosePlayer, onFrame, onPlay, playerOpen },
    library, opening, pendingItem, refuseWhileUpdating, select, selected, send, setDraftPick,
    shownChat, shownStored, startGame, startingGame, startOver, stopEditing, stored, title,
    turnBuilds, turns, unreadable, waitingForSelection
  } = conv
  const [popup, setPopup] = useState(null)

  useEffect(() => setPopup(null), [shownStored, game?.id])

  const lastBuild = builds.at(-1)
  const completedBuild = lastBuild?.buildRef ?? lastBuild?.key
  const refreshed = useRef(null)
  // Some turns compile without presenting a player. Refresh the shelf once for that
  // result so the header and Builds use the ROM actually on disk, including after Undo.
  useEffect(() => {
    if (!shownStored || !completedBuild || shownChat?.busy || shownChat?.opening) return
    const previous = refreshed.current
    refreshed.current = { stored: shownStored, completedBuild }
    if (!shownChat?.lastCompleteAt || (previous?.stored === shownStored && previous.completedBuild === completedBuild)) return
    if (lastBuild.state !== 'built' || game?.state !== 'ready' || !lastBuild.romSha256 || lastBuild.romSha256 !== game.rom?.sha256) {
      onLibraryChanged()
    }
  }, [shownStored, completedBuild, shownChat?.busy, shownChat?.opening, shownChat?.lastCompleteAt])

  const switcher = jsx(BuildSwitcher, {
    entries,
    library,
    onRequestSeen: () => setSwitcherRequest(null),
    request: switcherRequest,
    onDiscard: item => discard(item),
    onOpenChat: openInFullChat,
    onSelect: select,
    onStop: stopEditing,
    selected,
    title
  })
  const plan = usePlanSession({ builds, liveBuilds: turnBuilds, onShowGames, stop: () => void stopBuildChat(shownStored), chat: shownChat, ctx, game, hardwareOn, onLibraryChanged, onPlay, pending: pendingItem, playing: playerOpen, send })
  const reply = plan?.answer ?? send
  // A turn that has not changed keeps the handler it was drawn with.
  const latest = useRef(reply)
  latest.current = reply
  const sendFromTurn = (text, shown, attachments, options) => latest.current(text, attachments ?? [], shown ?? text, options)
  const contributions = useContributions(ctx, !elsewhere && backendReady && !updating ? game : null, shownStored, shownChat?.busy)
  const header =
    selected === 'new'
      ? jsx('header', { className: 'cs-b-head', children: switcher })
      : jsxs('header', {
          className: 'cs-b-head',
          children: [
            switcher,
            contributions.header,
            plan ? plan.track : jsx(BuildPill, { builds, chat: shownChat, game }),
            plan ? null : jsx('span', { className: 'cs-grow' }),
            game && !elsewhere ? jsx(Slot, { name: 'build.gameActions', props: { ctx, game, busy: updating, conversation: conv } }) : null,
            game && !elsewhere
              ? jsx(BuildsMenu, {
                  ctx, builds,
                  busy: Boolean(shownChat?.busy || shownChat?.opening || shownChat?.missing || shownChat?.failure || startingGame || updating),
                  game,
                  stored: shownStored,
                  onRebuild: (text, shown) => !refuseWhileUpdating() && send(text, [], shown, { mustLand: true }),
                  onRestore: (snapshot, target, buildTitle, rebuild) => !refuseWhileUpdating() && restoreProjectBuild(
                    game.id, snapshot, target, buildTitle, rebuild, onLibraryChanged
                  ),
                  onShow: key => setFocusTurn({ key, stored: shownStored })
                }, JSON.stringify([routingVisit().id, studioConnection(), game.id, game.gameIdentity]))
              : null,
            pendingItem && !shownChat?.busy
              ? jsx(Button, { onClick: () => void discard(pendingItem), size: 'sm', variant: 'ghost', children: 'Discard' })
              : null
          ]
        })

  // Ask the oldest open request only while attached to its running turn. A detached
  // transcript can still contain unanswered cards until the next resume.
  const openPrompt = shownChat?.runtime && shownChat.busy
    ? shownChat.items?.find(item => (item.kind === 'clarify' || item.kind === 'approval') && !item.answered)
    : null
  const emptyState = jsx('div', {
    className: 'cs-b-hello',
    children: jsxs('div', {
      className: 'cs-col',
      children: [
        jsx('p', { className: 'cs-small', children: opening ? 'Opening the conversation…' : `Tell ${AGENT} what to make or change in ${title}.` }),
        opening ? jsx('div', { className: 'cs-b-skel', children: [jsx('i', {}, 'a'), jsx('i', {}, 'b'), jsx('i', {}, 'c')] }) : null
      ]
    })
  })

  const selectionError = libraryError || (unreadable ? 'Could not read the selected game.' : null)
  const libraryNotice = selectionError ? jsx('p', { className: 'cs-error cs-b-library-error', role: 'alert', children: selectionError }, 'library-error') : null
  let body

  if (waitingForSelection) {
    body = selectionError ? null : jsx('div', {
      className: 'cs-b-empty',
      children: jsx(Working, { quiet: true, children: 'Reading your games…' })
    })
  } else if (elsewhere) {
    body = jsx('div', {
      className: 'cs-b-empty',
      children: jsx('p', {
        className: 'cs-small',
        children: `This game\u2019s conversation is in the ${game.session.profileName ? `\u201c${game.session.profileName}\u201d` : 'other'} Hermes profile. Switch to that profile to keep working on it here.`
      })
    })
  } else if (shownChat?.missing) {
    body = jsxs('div', {
      className: 'cs-b-empty',
      children: [
        jsx('p', { className: 'cs-small', children: 'This game\u2019s conversation was removed from Hermes. The game itself is fine.' }),
        game ? jsx(Button, { disabled: startingGame, onClick: startOver, size: 'sm', children: 'Start a new conversation' }) : null
      ]
    })
  } else if (shownChat?.failure) {
    body = jsxs('div', {
      className: 'cs-b-empty',
      children: [
        jsx('p', { className: 'cs-error', children: `Could not open this conversation: ${shownChat.failure}` }),
        jsx(Button, { onClick: () => void reopenBuildChat(shownStored), size: 'sm', variant: 'outline', children: 'Try again' })
      ]
    })
  } else if ((!shownChat?.items?.length || shownChat.unsettled) && !shownChat?.busy) {
    // Nothing said yet: a playable game can still be played right here.
    body = jsx('div', {
      className: 'cs-b-tx',
      children: jsxs('div', {
        className: 'cs-b-col',
        children: [
          emptyState,
          contributions.inline,
          plan?.view.tail,
          (playerOpen || canPlayInBuild(game)) && !opening
            ? jsxs('div', {
                className: 'cs-b-her',
                children: [
                  (plan?.view.session && !plan.view.allowPlay) || !canPlayInBuild(game) ? null : jsx(PlayCard, { ctx, game, hardwareOn, onPlay }),
                  playerOpen
                  ? jsx(InlinePlayer, { delivery: null, ctx, game, onSend: sendFromTurn, note: null, onClose: onClosePlayer, onFrame, stored: shownStored }, `player:${game.id}`)
                  : null
                ]
              })
            : null
        ]
      })
    })
  } else {
    body = jsx(Transcript, {
      chat: shownChat,
      contributions: contributions.inline,
      ctx,
      empty: emptyState,
      game,
      hardwareOn,
      onClosePlayer,
      onFrame,
      onPlay,
      onSend: sendFromTurn,
      focusTurn: focusTurn?.stored === shownStored ? focusTurn : null,
      onFocusHandled: setFocusTurn,
      playerOpen,
      stored: shownStored,
      turnBuilds,
      turns
    }, shownStored ?? 'none')
  }

  // A known conversation can accept local edits while Hermes attaches it.
  // Keep submission, attachments and model changes behind the live session.
  const modelReady = Boolean(draftPick.model && !draftOptions.isFetching)
  const blocked = !backendReady || updating || startingGame || elsewhere || shownChat?.missing || shownChat?.failure || shownChat?.deleted
  const composer = !waitingForSelection && jsx(BuildComposer, {
    closePlayer: playerOpen ? onClosePlayer : null,
    busy: Boolean(shownChat?.busy),
    game,
    disabled: Boolean(blocked || shownChat?.opening || (!fresh && !shownChat?.runtime)),
    awaitingModel: fresh && !modelReady,
    draftOnly: Boolean(!blocked && shownStored && opening && game?.session?.exists !== false),
    onSend: reply,
    onStop: () => void stopBuildChat(shownStored),
    picker: elsewhere || shownChat?.missing
      ? null
      : fresh
        ? jsx(DraftModelPicker, { ctx, disabled: startingGame || updating, onPick: setDraftPick, options: draftOptions, pick: draftPick })
        : shownStored
          ? jsx(ChatModelPicker, { chat: shownChat, ctx, disabled: !shownChat?.runtime, stored: shownStored })
          : null,
    placeholder: updating
      ? 'hermretro is updating. You can send again in a moment.'
      : startingGame
        ? 'Starting the conversation…'
        : shownChat?.busy
          ? `Reply to ${AGENT}…`
          : (plan?.placeholder ?? `Tell ${AGENT} what to change in ${title}…`),
    status: shownChat ? jsx(BuildStatus, { chat: { ...shownChat, stored: shownStored }, onStop: () => void stopBuildChat(shownStored) }) : null,
    ask: openPrompt && shownStored ? jsx(BuildPromptCard, { item: openPrompt, stored: shownStored }, openPrompt.requestId ?? 'prompt') : (plan?.ask ?? null),
    review: plan?.review ?? null,
    stored: shownStored,
    ctx,
    conversation: stored
  }, `composer:${composerKey}`)

  const main =
    selected === 'new'
      ? jsxs('div', {
          className: 'cs-b-chat cs-b-attract',
          children: [
            jsx(Background, { id: 'platformer' }, 'level'),
            header,
            libraryNotice,
            jsx(BuildNewGame, { ctx, draftFocus, canAttachRom, onStart: startGame, modelReady, options: draftOptions, updating, picker: jsx(DraftModelPicker, { ctx, onPick: setDraftPick, options: draftOptions, pick: draftPick, up: false }) }, 'new'),
            jsx(CartShelf, { entries, onAll: view => setSwitcherRequest(current => ({ view, seq: (current?.seq ?? 0) + 1 })), onSelect: select, others: library }, 'shelf')
          ]
        })
      : jsxs('div', {
          className: 'cs-b-chat',
          children: [
            header,
            libraryNotice,
            jsxs('div', {
              className: 'cs-b-body',
              children: [
                ...(plan
                  ? [jsxs('div', { className: 'cs-b-plan', children: [jsxs('div', { className: 'cs-b-plan-main', children: [jsx(PlanView.Provider, { value: plan.view, children: jsx(PlanQuiet.Provider, { value: plan.quiet, children: body }) }, 'body'), composer] }, 'main'), plan.sheet] }, 'plan')]
                  : [body, composer]),
                popup
                  ? jsx(AssetPopup, { ...popup, chat: shownChat, game, notes: plan?.notes, onClose: () => setPopup(null), onNotes: plan?.onNotes,
                      onSend: shownStored ? (...args) => sendAssetChange(shownStored, ...args) : null }, 'popup')
                  : null
              ]
            })
          ]
        })

  // A helper's own chat opens beside this conversation's (always two children, so opening it keeps the chat mounted),
  // one panel per helper: another helper's opens empty, never showing the last one's chat.
  const panel = selected !== 'new' && shownChat && helperPanel?.stored === shownStored
    ? jsx(HelperPanel, { chat: shownChat, onWidth: setHelperWidth, picked: helperPanel, stored: shownStored, turns, width: helperWidth }, `helper:${shownStored}:${helperPanel.key}`)
    : null
  // The game whose images this page shows (the backend answers no other game's).
  return jsx(AssetGame.Provider, { value: rootOf(game, shownChat?.items ?? []), children: jsx(OpenAsset.Provider, { value: setPopup, children: jsxs('div', { className: 'cs-b', 'data-helper': panel ? 'true' : undefined, style: panel ? widthStyle(helperWidth) : undefined, children: [main, panel] }) }) })
}
