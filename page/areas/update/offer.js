import { ID } from '#core/ids.js'
import { RPC_STATUS } from '#core/rpc.js'
import { requestRoute } from '#core/routing.js'
import { isNewer, stable } from './versions.js'

// A reviewed catalog install can itself have pinned_sha. A catalog --ref override has no
// reviewed pin in Hermes's install record. Only the profile that owns the install can tell.
export async function readPlugin(target) {
  const list = await requestRoute(target.route, 'plugins.manage', { action: 'list' }, 60_000)
  const row = list?.plugins?.find(entry => (entry?.key || entry?.name) === ID)
  if (row?.catalog_name && row.update_available) {
    const status = await requestRoute(target.route, RPC_STATUS, { catalog_only: true }, 15_000)
    if (status?.follows_catalog !== true) return { ...row, update_available: false }
  }
  return row ?? null
}

export function offerFor(row, version) {
  if (row?.update_available !== true) return null
  const catalog = row.catalog_name
  if (!catalog && row.pinned_sha) return null
  const revision = catalog ? row.catalog_sha : row.update_target
  if (!revision || revision === row.installed_sha) return null
  const latest = stable(catalog ? row.catalog_version : revision)
  if (latest && version && !isNewer(latest, version)) return null
  return { source: catalog ? 'catalog/' + catalog : 'git', revision, latest }
}

export function sameOffer(a, b) {
  return a && b && a.source === b.source && a.revision === b.revision && a.latest === b.latest
}

// A lost reply is not proof of installation. A confirmed partial install resumes only its reload.
export async function checkOffer(install, version, expected, pending) {
  const row = await readPlugin(install)
  if (!row) throw new Error('Hermes could not confirm the installed plugin.')
  const offer = offerFor(row, version)
  if (pending) {
    const revision = pending.sha ?? pending.offer?.revision
    const source = row.catalog_name ? 'catalog/' + row.catalog_name : 'git'
    if ((pending.offer?.source && pending.offer.source !== source) || (row.pinned_sha && !row.catalog_name) ||
      (revision && row.installed_sha && revision !== row.installed_sha)) {
      throw new Error('The HermRetro installation changed. Check Hermes Market before continuing.')
    }
    if (pending.confirmed || (row.installed_sha && row.installed_sha === revision) ||
      (!revision && isNewer(row.version, pending.from ?? version))) {
      return { reload: true, restart: pending.restart }
    }
    // Older pages saved neither source nor version. Without evidence of a newer installed
    // copy, retire that request and let the user review any live offer from scratch.
    if (!pending.offer && !pending.from) return { changed: row }
    throw new Error('Hermes could not confirm the earlier installation. Check Hermes Market before continuing.')
  }
  if (expected && !sameOffer(expected, offer)) return { changed: row }
  return { offer }
}
