import { jsx, useEffect, useQuery, useRef, useState, useValue } from '#sdk'
import { DEMO_GAME, DEMO_ID, ID } from '#core/ids.js'
import { PlayerAway, PlayerNotice, PlayerStage } from '#areas/player/index.js'
import { RPC_PLAYER } from '#core/rpc.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'

// Keep one player through verification. Only a pending preparation can repeat the RPC.
export function SetupDemo({ ctx, flow }) {
  const owner = useValue(LIVE_PLAYER)
  const active = owner === 'setup'
  const frameRef = useRef(null)
  useEffect(() => {
    if (owner === null) claimLive('setup')
  }, [owner])
  useEffect(() => () => releaseLive('setup'), [])
  const [attempt, setAttempt] = useState(0)
  const player = useQuery({
    queryKey: [ID, 'setup-demo', flow.binding.owner.id, flow.binding.revision, flow.data.session, attempt],
    queryFn: () => flow.read(RPC_PLAYER, { id: DEMO_ID, preparing: flow.state === 'installing' }, 30_000),
    enabled: active && flow.state !== 'offline',
    staleTime: Infinity,
    gcTime: 0,
    retry: false
  })
  useEffect(() => {
    if (!active || !player.data?.pending || player.isFetching || player.isError || flow.retry) return
    if (flow.state !== 'ready' && flow.state !== 'installing') return
    const timer = setTimeout(() => player.refetch(), flow.state === 'ready' ? 0 : 600)
    return () => clearTimeout(timer)
  }, [active, player.data?.pending, player.dataUpdatedAt, player.isFetching, player.isError, player.refetch, flow.state, flow.retry])
  const frameKey = active && player.data?.url ? JSON.stringify([player.data.url, attempt]) : null
  const retryFrame = flow.state === 'offline' || player.isFetching ? null : () => setAttempt(attempt + 1)
  const bridge = usePlayerBridge({ ctx, frameRef, frameKey, visible: active })
  if (!active) return jsx(PlayerAway, { onBring: () => claimLive('setup'), where: 'Playing beside the chat' })
  if (player.isError || player.data?.error) return jsx(PlayerNotice, { game: DEMO_GAME, player, onRefresh: player.refetch, refreshing: player.isFetching })
  return jsx(PlayerStage, { ctx, game: DEMO_GAME, visible: true, frameKey, frameRef, player, retryFrame, ready: bridge.frame.ready })
}
