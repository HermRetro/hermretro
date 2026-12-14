import { callBackend } from '#core/backend.js'
import { RPC_STUDIO_PROFILE } from '#core/rpc.js'
import { isUpdating, UPDATING_MESSAGE } from '#areas/update/index.js'

async function createStudioProfile(profile) {
  if (isUpdating()) {
    throw new Error(UPDATING_MESSAGE)
  }

  const { data } = await callBackend(RPC_STUDIO_PROFILE, { create: !profile.studio?.exists }, 240_000)

  if (!data?.ok) {
    throw new Error(data?.error || 'The profile could not be set up.')
  }
}

// One profile creation at a time, whether started by the install or the Setup page's own button.
let profileCreation = null

export function createStudioProfileOnce(profile) {
  profileCreation ??= createStudioProfile(profile).finally(() => {
    profileCreation = null
  })

  return profileCreation
}
