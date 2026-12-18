import { requestRoute } from '#core/routing.js'
import { RPC_STATUS } from '#core/rpc.js'

export const identity = target => requestRoute(target.route, RPC_STATUS, { sync: false, activation_only: true }, 15_000)

// The studio can own a different installation. Check the copy before changing settings or switching it off.
export async function installedProcess(target, install, root) {
  const status = await identity(target)
  if (!status?.ok || status.plugin?.root !== root || status.plugin.installed_in?.profile !== install.profile) {
    throw new Error('Check the HermRetro installation for each profile in Hermes Market.')
  }
  return status.process
}

export async function checkInstallation(install, studio, root) {
  const targets = studio && studio.profile !== install.profile ? [install, studio] : [install]
  const processes = await Promise.all(targets.map(async target => {
    const process = await installedProcess(target, install, root)
    return [target.profile, process]
  }))
  return Object.fromEntries(processes)
}
