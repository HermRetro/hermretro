import { ToolsetConfigPanel, jsx, useMemo } from '#sdk'
import { bindingCurrent } from '#core/binding.js'
import { STUDIO_PROFILE } from '#core/ids.js'
import { ambientConnection } from '#core/routing.js'

export function ImageSettings({ binding }) {
  const connectionId = binding?.route?.connectionId ?? ambientConnection()
  const profile = useMemo(() => ({ profile: STUDIO_PROFILE, connectionId }), [connectionId])
  if (!binding?.data.completed || !binding.data.studio_route || !bindingCurrent(binding)) return null
  return jsx(ToolsetConfigPanel, { toolset: 'image_gen', profile }, connectionId)
}
