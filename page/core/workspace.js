import { remember, stored } from '#shared/storage.js'
import { STUDIO_PROFILE } from './ids.js'

export function studioWorkspace(binding) {
  const data = binding?.data
  if (!data?.installation || !data.session || (data.profile_state !== 'owned' && !data.prepare_tools)) return null
  // The installer and the finished studio share the destination, even over a repair or reboot.
  return JSON.stringify([binding.owner.connectionId ?? 'local', STUDIO_PROFILE, data.installation, data.session])
}

export function workspaceKey(ctx, name) {
  return ctx.workspace ? name + ':' + ctx.workspace : name
}

// Previous versions had one unscoped selection and idea. Claim them only at a known destination.
export function restoreWorkspace(ctx) {
  if (!ctx.workspace) return
  for (const name of ['buildSelected', 'buildNewGame']) {
    const legacy = stored(ctx, name)
    if (legacy == null) continue
    const key = workspaceKey(ctx, name)
    if (stored(ctx, key) == null && remember(ctx, key, legacy)) remember(ctx, name, null)
  }
}
