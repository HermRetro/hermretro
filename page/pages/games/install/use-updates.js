// The backend checks only the games that are due (never one more often than every 15 minutes) and downloads nothing.
import { useMemo, useQuery } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { useFlag } from '#core/feature-flags.js'
import { studioConnection } from '#core/routing.js'
import { ID } from '#core/ids.js'
import { RPC_GAME_CHECK_UPDATES } from '#core/rpc.js'

const CHECK_FLOOR = 15 * 60_000
const HOUR_MS = 3_600_000

export const discoverSource = origin => typeof origin === 'string' && origin.startsWith('discover:')
export const fromDiscover = install => !install?.local && discoverSource(install?.origin)

// A missing installed file can coexist with a playable local rebuild.
export const missingRom = game => Boolean(game.install?.repair && !game.rom && !game.webExport)

export function useUpdateCheck(viaProfile, games) {
  const discoverOn = useFlag('discover')
  const eligible = useMemo(() => games?.some(({ install }) =>
    install && !install.local && (discoverOn || !fromDiscover(install))), [games, discoverOn])
  useQuery({
    enabled: Boolean(eligible),
    queryKey: [ID, 'gameUpdates', viaProfile, discoverOn, studioConnection()],
    // The request only schedules checks. The updates event tells the shelf when data changed.
    queryFn: () => callStudioOnly(RPC_GAME_CHECK_UPDATES, {}),
    staleTime: CHECK_FLOOR,
    gcTime: CHECK_FLOOR,
    refetchInterval: HOUR_MS,
    refetchOnWindowFocus: false,
    retry: false
  })
}

export function updateLabel(update) {
  const { version, remoteVersion } = update ?? {}

  return version && remoteVersion && version !== remoteVersion ? `Update available: ${version} → ${remoteVersion}` : 'Update available'
}
