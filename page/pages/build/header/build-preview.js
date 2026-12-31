import { Button, jsx, jsxs, useEffect, useLayoutEffect, useRef, useState, useValue } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { RPC_BUILD_PREVIEW } from '#core/rpc.js'
import { PlayerStage } from '#areas/player/index.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'

// A preview uses the guest player. It has no path to a library save, capture or playtest.
export function BuildPreview({ ctx, game, selected, back }) {
  const { snapshot, title, sha256 } = selected
  const surface = `history:${game.id}:${snapshot.buildRef}`
  const live = useValue(LIVE_PLAYER) === surface
  const had = useRef(false)
  const frameRef = useRef(null)
  const backButton = useRef(null)
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)
  const [failed, setFailed] = useState(null)
  const data = live && result?.attempt === attempt ? result.data : null
  const frameKey = data?.url ?? null
  const bridge = usePlayerBridge({ ctx, frameKey, frameRef, visible: live })
  const ready = bridge.frame.ready

  useLayoutEffect(() => {
    backButton.current?.focus()
    claimLive(surface, () => setFailed('Couldn’t save the running game'))
    return () => releaseLive(surface)
  }, [surface])

  useEffect(() => {
    if (!live) {
      if (had.current) back()
      return undefined
    }
    had.current = true
    let active = true
    callStudioOnly(RPC_BUILD_PREVIEW, { game: game.id, ...snapshot }, 20_000)
      .catch(() => null)
      .then(answer => {
        if (!active) return
        if (answer?.ok && answer.url && answer.romSha256 === sha256) setResult({ attempt, data: answer })
        else setFailed('Preview unavailable')
      })
    return () => { active = false }
  }, [live, attempt])

  useEffect(() => {
    if (!frameKey || ready) return undefined
    const timer = setTimeout(() => setFailed('Preview didn’t start'), 8_000)
    return () => clearTimeout(timer)
  }, [frameKey, ready])

  return jsxs('div', {
    className: 'cs-b-preview',
    children: [
      jsxs('div', { className: 'cs-row', children: [
        jsx(Button, { ref: backButton, onClick: back, size: 'sm', variant: 'ghost', children: '‹ Builds' }),
        jsx('b', { className: 'cs-grow', children: title })
      ] }),
      failed ? jsxs('div', { className: 'cs-row cs-b-sw-empty', children: [
        jsx('span', { role: 'alert', className: 'cs-grow cs-small', children: failed }),
        jsx(Button, { size: 'sm', variant: 'outline', onClick: () => {
          setFailed(null)
          setAttempt(value => value + 1)
          if (!live) claimLive(surface, () => setFailed('Couldn’t save the running game'))
        }, children: 'Retry' })
      ] }) : jsx(PlayerStage, {
        ctx, game: { id: surface, title }, player: { data }, frameKey, frameRef, ready, visible: live
      })
    ]
  })
}
