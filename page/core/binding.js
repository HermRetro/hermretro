import { requestRoute, routeRevisions, routeStillPresent, routingVisit, studioTarget } from './routing.js'

// Work that began in one studio visit stays with it: nothing it still has to ask reaches another studio.
export function studioBinding() {
  return { owner: routingVisit(), revision: routeRevisions.get(), route: studioTarget()?.route }
}

export function bindingCurrent({ owner, route, revision }) {
  return owner === routingVisit() && routeStillPresent(owner, route, revision)
}

function requireAnswer(data) {
  if (data?.ok === true) return data
  throw Object.assign(new Error(data?.error || 'HermRetro could not confirm setup.'), {
    answered: data?.ok === false, code: data?.code, browser: data?.browser, source: data?.source
  })
}

export async function readAt(binding, method, params = {}, timeout = 60_000) {
  const { route } = binding
  const current = () => bindingCurrent(binding)
  if (!current()) throw new Error('The studio connection changed.')
  const data = await requestRoute(route, method, params, timeout)
  if (!current()) throw new Error('The studio connection changed.')
  return data
}

export async function requestAt(binding, method, params, timeout) {
  return requireAnswer(await readAt(binding, method, params, timeout))
}
