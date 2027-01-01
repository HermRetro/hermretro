import { atom } from '#sdk'
import { remember, stored } from '#shared/storage.js'
import { STUDIO_PROFILE } from './ids.js'

// Background listeners outlive the page. Only use the workspace confirmed for this visit.
export const activeWorkspace = atom(null)

export function studioWorkspace(binding) {
  const data = binding?.data
  if (!data?.installation || !data.session || (data.profile_state !== 'owned' && !data.prepare_tools)) return null
  // The installer and the finished studio share the destination, even over a repair or reboot.
  return JSON.stringify([binding.owner.connectionId ?? 'local', STUDIO_PROFILE, data.installation, data.session])
}

export function workspaceKey(ctx, name) {
  return ctx.workspace ? name + ':' + ctx.workspace : name
}

export function confirmWorkspace(binding) {
  const { owner, revision, route, data } = binding
  if (!data?.studio_route) return
  const workspace = studioWorkspace(binding)
  if (data.state !== 'ready' && !(data.state === 'repair' && data.profile_state === 'owned' && workspace)) return
  const previous = activeWorkspace.get()
  if (previous?.owner !== owner || previous.revision !== revision || previous.workspace !== workspace || previous.route !== route) {
    activeWorkspace.set({ owner, revision, route, workspace })
  }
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
