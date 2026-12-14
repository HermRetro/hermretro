import { jsx, useEffect, useQuery, useRef, useValue } from '#sdk'
import { DEMO_GAME, DEMO_ID, ID } from '#core/ids.js'
import { PlayerAway, PlayerNotice, PlayerStage } from '#areas/player/index.js'
import { RPC_PLAYER } from '#core/rpc.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'

// The bundled example needs neither the library nor a verified compiler. Keep its frame through verification.
export function SetupDemo({ ctx, flow }) {
  const owner = useValue(LIVE_PLAYER)
  const active = owner === 'setup'
  const frameRef = useRef(null)
  useEffect(() => {
    if (owner === null) claimLive('setup')
  }, [owner])
  useEffect(() => () => releaseLive('setup'), [])
  const player = useQuery({
    queryKey: [ID, 'setup-demo', flow.binding.owner.id, flow.binding.revision, flow.data.session],
    queryFn: () => flow.read(RPC_PLAYER, { id: DEMO_ID }, 30_000),
    enabled: active && flow.state !== 'offline',
    staleTime: Infinity,
    gcTime: 0,
    retry: false
  })
  const frameKey = active ? player.data?.url ?? null : null
  const bridge = usePlayerBridge({ ctx, frameRef, frameKey, visible: active })
  if (!active) return jsx(PlayerAway, { onBring: () => claimLive('setup'), where: 'Playing beside the chat' })
  if (player.isError) return jsx(PlayerNotice, { game: DEMO_GAME, player, onRefresh: player.refetch, refreshing: player.isFetching })
  return jsx(PlayerStage, { ctx, game: DEMO_GAME, visible: true, frameKey, frameRef, player, ready: bridge.frame.ready })
}
