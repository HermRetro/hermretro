// A Desktop with one local source can route both halves of a plugin reload to the same studio.
export function localStudioRoute(scenario) {
  const studio = { connectionId: 'local', profile: 'hermretro', targetProfile: 'hermretro' }
  const owner = { connectionId: 'local', profile: 'default', targetProfile: 'default' }
  scenario.routes = [studio, owner]
  scenario.requestProfileHook = (route, method, params) => {
    if ((route !== studio && route !== owner) || !(method in scenario.byMethod)) throw Object.assign(new Error('method not found'), { code: -32601 })
    return scenario.byMethod[method](params)
  }
  return studio
}
