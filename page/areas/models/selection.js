import { ambientStudioRevision, routeRevisions, routingVisit, studioConnection, studioTarget } from '#core/routing.js'

export function confirmedProvider(rows, id) {
  const exact = rows.find(row => row.slug === id)
  if (exact || !id?.startsWith('custom:')) return exact
  const named = rows.find(row => row.is_user_defined && 'custom:' + row.slug === id)
  if (named) return named
  const aliases = rows.filter(row => row.is_user_defined && row.aliases?.includes(id))
  return aliases.length === 1 ? aliases[0] : null
}

export function allowedDraft(catalog, pick) {
  if (!pick?.model || !pick.provider || pick.provider === 'auto') return false
  const row = confirmedProvider(catalog?.providers ?? [], pick.provider)
  return row?.authenticated && row.models?.includes(pick.model)
}

export function requireDraftRoute(catalog, pick) {
  if (!studioTarget() || !catalog?.latest() || catalog.owner !== routingVisit() || catalog.source !== studioConnection() || catalog.revision !== routeRevisions.get() ||
      catalog.studio !== ambientStudioRevision.get() || !allowedDraft(catalog, pick)) {
    throw new Error('Choose an available studio model.')
  }
}
