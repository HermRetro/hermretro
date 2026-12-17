// The backend checks only the games that are due (never one more often than every 15 minutes) and downloads nothing.
import { useQuery, useQueryClient } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { useFlag } from '#core/feature-flags.js'
import { ID } from '#core/ids.js'
import { RPC_GAME_CHECK_UPDATES } from '#core/rpc.js'

const HOUR_MS = 3_600_000

export const discoverSource = origin => typeof origin === 'string' && origin.startsWith('discover:')
export const fromDiscover = install => !install?.local && discoverSource(install?.origin)

export function useUpdateCheck(viaProfile) {
  const discoverOn = useFlag('discover')
  const queryClient = useQueryClient()
  useQuery({
    queryKey: [ID, 'gameUpdates', viaProfile, discoverOn],
    queryFn: async () => {
      const answer = await callStudioOnly(RPC_GAME_CHECK_UPDATES, {})

      if (answer) {
        void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
      }

      return answer
    },
    refetchOnMount: 'always',
    refetchInterval: HOUR_MS,
    refetchOnWindowFocus: false,
    retry: false
  })
}

export function updateLabel(update) {
  const { version, remoteVersion } = update ?? {}

  return version && remoteVersion && version !== remoteVersion ? `Update available: ${version} → ${remoteVersion}` : 'Update available'
}
