import { useEffect, useState } from '#sdk'
import { canDraft } from '#areas/setup/index.js'
import { stored } from '#shared/storage.js'

export function useSetupView(ctx, flow, backend) {
  const [playing, setPlaying] = useState(null)
  const { binding, data, state } = flow
  const demo = !!playing && playing.session === data?.session && playing.installation === data.installation &&
    playing.owner === binding?.owner && playing.revision === binding.revision
  // Leave an unscoped idea untouched until the studio owns it and can migrate it.
  const choosing = ctx.workspace && !data?.completed && data?.provider_decision === 'pending' &&
    (data.profile_state === 'owned' || (data.prepare_tools && stored(ctx, 'buildNewGame') == null)) &&
    ['profile', 'installing', 'error'].includes(state)
  const draft = Boolean(choosing || (canDraft(data) && (!flow.buildReady || demo)) ||
    (flow.arrived && backend === 'checking'))
  // Verification must not interrupt the demo. Only a user action brings the draft back.
  const preparing = draft || (demo && data.state === 'ready' && data.studio_route)
  useEffect(() => {
    if (playing && (!demo || !preparing)) setPlaying(null)
  }, [playing, demo, preparing])

  const onGo = id => setPlaying(id === 'emulator' ? {
    session: data.session, installation: data.installation, owner: binding.owner, revision: binding.revision
  } : null)
  return { preparing, demo, draft, onGo, choosing }
}
