import { Button, Codicon, jsx, jsxs, SandboxedFrame, useEffect, useState } from '#sdk'
import { describeRequestError, studioError } from '#core/backend.js'
import { chatless, openGameChat } from '#core/chat-insert.js'
import { buildPrompt } from '#areas/games/index.js'
import { DEMO_ID } from '#core/ids.js'
import { AsyncButton } from '#shared/ui/page.js'
import { Lede } from '#shared/ui/text.jsx'
import { Working } from '#shared/ui/working.js'

/** The last build's ROM for a backend that predates `web`. */
export function playableSha(game) {
  return game?.web === undefined ? game?.rom?.sha256 ?? null : game.web?.sha256 ?? null
}

/** A direct frame also changes when its settings change without changing ROM bytes. */
export function playableIdentity(game) {
  return game?.web?.buildId ?? playableSha(game)
}

/** An older web export can still be played while a direct build's sources are being edited. */
export function playableUpdate(game, player) {
  const loaded = player?.url && (player.buildId ?? player.romSha256)
  const candidate = playableIdentity(game)
  const sameOrOlderExport = player?.buildId && !game?.web?.buildId
    && (candidate === player.romSha256 || game?.web?.builtAt < player.builtAt)

  return loaded && candidate !== loaded && !sameOrOlderExport ? candidate : null
}

function playerFailure(game, player) {
  if (player?.isError) {
    return describeRequestError(player.error).notLoaded
      ? 'This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.'
      : studioError(player.error, 'run the player')
  }

  // A rejected preview can be retried. Manual Play keeps the missing-build prompt in the stage.
  return (game?.previewAt || game?.id === DEMO_ID) && player?.data?.error ? String(player.data.error) : null
}

export function PlayerNotice({ game, gameError, player, onRefresh, refreshing }) {
  const reason = gameError || playerFailure(game, player)

  if (!reason) {
    return null
  }

  return jsxs('div', {
    className: 'cs-rp-note',
    role: 'alert',
    children: [
      jsxs('div', { children: [jsx('b', { children: 'The player could not start' }), jsx('span', { children: reason })] }),
      jsxs(Button, { disabled: refreshing, onClick: onRefresh, size: 'sm', variant: 'outline', children: [jsx(Codicon, { name: 'refresh', size: 14 }), 'Refresh'] })
    ]
  })
}

function Starting({ game }) {
  return jsx('div', { className: 'cs-rp-msg cs-rp-starting', children: jsx(Working, { children: `Starting the player for ${game.title}…` }) })
}

const UNSEEN_MS = 8_000

function useSlowFrame(frameKey, ready, onTimeout) {
  const [late, setLate] = useState(null)

  useEffect(() => {
    setLate(null)

    if (!frameKey || ready) {
      return undefined
    }

    const timer = setTimeout(onTimeout ?? (() => setLate(frameKey)), UNSEEN_MS)

    return () => clearTimeout(timer)
  }, [frameKey, ready, onTimeout])

  return !ready && frameKey !== null && late === frameKey
}

export function PlayerStage({ game, gameError, player, visible, onAddGame, ready = false, retryFrame, frameRef, stageRef, frameKey, onLoad, onTimeout, ctx, query = '', over = null }) {
  const slow = useSlowFrame(retryFrame === undefined && !onTimeout ? null : frameKey ?? null, ready, onTimeout)
  let inner = null

  if (game) {
    const data = player?.data

    if (playerFailure(game, player)) {
      inner = jsx('div', { 'aria-hidden': true, className: 'cs-rp-void' })
    } else if (data?.error) {
      inner = jsxs('div', {
        className: 'cs-rp-msg',
        children: [
          jsx('p', { className: 'cs-eyebrow', children: 'The player could not start' }),
          jsx(Lede, { children: data.error }),
          chatless(game) ? null : jsx(AsyncButton, { icon: 'comment-discussion', run: () => openGameChat(ctx, game, buildPrompt(game)), variant: 'default', children: 'Build it in chat' })
        ]
      })
    } else if (data?.url) {
      inner = [
        ready ? null : slow ? jsxs('div', {
          className: 'cs-rp-msg cs-rp-starting',
          role: 'status',
          children: [
            jsx('span', { children: 'Player is taking longer than expected' }),
            jsx(Button, { disabled: !retryFrame, onClick: retryFrame, size: 'sm', variant: 'outline', children: 'Retry' })
          ]
        }, 'slow') : jsx(Starting, { game }, 'starting'),
        jsx(
          SandboxedFrame,
          { onLoad, ref: frameRef, sandbox: data.player ? 'allow-scripts' : 'allow-scripts allow-downloads', src: query ? `${data.url}?${query}` : data.url, title: data.player ? `${game.title} in ${data.player.id}` : `${game.title} in ModRetro's Chromatic player` },
          frameKey
        )
      ]
    } else {
      inner = jsx(Starting, { game })
    }
  } else if (onAddGame && !gameError) {
    inner = jsx('div', { className: 'cs-rp-msg', children: jsx(Button, { onClick: onAddGame, children: 'Add package or game' }) })
  } else if (!gameError) {
    inner = jsx('div', { className: 'cs-rp-msg', children: jsx(Working, { quiet: true, children: 'Reading your games…' }) })
  }

  return jsxs('div', { 'aria-hidden': visible ? undefined : true, className: visible ? 'cs-rp-stage' : 'cs-rp-stage off', 'data-shown': ready || undefined, ref: stageRef, tabIndex: -1, children: [inner, over] })
}

export function PlayerAway({ where, onBring, stageRef, over = null }) {
  const message = jsxs('div', {
    className: 'cs-rp-msg cs-rp-away',
    children: [
      jsx('p', { className: 'cs-eyebrow', children: where }),
      jsx(Lede, { children: 'The game runs in one place at a time. Bringing it here starts it again from the title screen.' }),
      jsxs(Button, { onClick: onBring, size: 'sm', variant: 'default', children: [jsx(Codicon, { name: 'arrow-swap', size: 14 }), 'Bring it here'] })
    ]
  })

  return jsxs('div', { className: 'cs-rp-stage', ref: stageRef, children: [message, over] })
}
