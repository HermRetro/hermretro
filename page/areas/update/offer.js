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

const sourceOf = row => row.catalog_name ? 'catalog/' + row.catalog_name : 'git'

// Git targets may be versions. Only compare a revision to a SHA when it actually identifies a commit.
export function activationTarget(offer, installed, expected) {
  const revision = offer?.revision
  return { source: offer?.source, revision, sha: installed || (stable(revision) ? null : revision), expected: expected ?? offer?.latest }
}

function conflictingCommits({ revision, sha }) {
  return revision && !stable(revision) && sha && revision !== sha
}

export function differentInstall(marker, row) {
  const version = stable(row.version)
  return (marker.source && sourceOf(row) !== marker.source) ||
    (marker.sha && row.installed_sha && marker.sha !== row.installed_sha) ||
    conflictingCommits(marker) ||
    (marker.expected && version && marker.expected !== version && version !== stable(marker.from))
}

// A different revision returned by Hermes can still require a restart. A Git listing may omit its SHA.
function sameReply(marker, row) {
  if (!marker.sha || marker.source !== sourceOf(row)) return false
  if (row.installed_sha) return marker.sha === row.installed_sha
  return !row.catalog_name && conflictingCommits(marker)
}

// A source change alone cannot establish which copy was installed.
export function replacementFor(marker, row) {
  const version = stable(row.version)
  if (!row.installed_sha && !isNewer(version, marker.from)) return null
  const keep = sameReply(marker, row)
  return {
    external: true, replaced: true, source: sourceOf(row), expected: version,
    sha: row.installed_sha ?? (keep ? marker.sha : null), root: marker.root, from: marker.from, at: Date.now(),
    deferred: Boolean(marker.deferred && version && version === marker.expected),
    restart: keep && marker.restart, gateways: keep ? marker.gateways : [], processes: keep ? marker.processes : {}
  }
}

export async function checkOffer(install, version, expected, pending) {
  const row = await readPlugin(install)
  if (!row) throw new Error('Hermes could not confirm the installed plugin.')
  const offer = offerFor(row, version)
  if (pending) {
    const target = activationTarget(pending.offer, pending.sha, pending.expected)
    const revision = target.sha
    const newer = isNewer(row.version, pending.from ?? version)
    if (row.pinned_sha && !row.catalog_name) return { changed: row }
    if (differentInstall({ ...target, from: pending.from }, row) && !(pending.confirmed && sameReply(target, row))) {
      return { changed: row }
    }
    if (pending.confirmed || (revision && row.installed_sha === revision) ||
      (!revision && newer) || (newer && !row.installed_sha && !row.catalog_name && !offer)) {
      // An unacknowledged manual install with no SHA proves only the new version, never the requested commit.
      const external = !pending.confirmed && !row.installed_sha && newer
        ? { external: true, source: sourceOf(row), expected: stable(row.version) } : null
      return { reload: true, restart: pending.restart, external }
    }
    if (offer && pending.offer && !sameOffer(offer, pending.offer)) return { changed: row }
    // Older pages saved neither source nor version. Without evidence of a newer installed
    // copy, retire that request and let the user review any live offer from scratch.
    if (!pending.offer && !pending.from) return { changed: row }
    throw new Error('Hermes could not confirm the earlier installation. Check Hermes Market before continuing.')
  }
  if (expected && !sameOffer(expected, offer)) return { changed: row }
  return { offer }
}
