import { jsx, jsxs, useCallback, useContext, useSyncExternalStore } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { RPC_ASSETS } from '#core/rpc.js'
import { AssetGame, assetVisit } from './cache.js'

const catalogs = new Map()
const EMPTY = { items: [] }
const LOADING = { ...EMPTY, loading: true }

// Share one walk only while the game is being viewed. A failed page resumes at its own cursor.
function startCatalog(key, game) {
  const listeners = new Map()
  const paths = new Set()
  const cursors = new Set()
  let after, root, reading = false
  const entry = { listeners, result: LOADING, read }

  function publish(result) {
    entry.result = result
    for (const listener of listeners.keys()) listener()
  }

  async function read() {
    if (reading) return
    while (entry.result.loading && listeners.size && catalogs.get(key) === entry) {
      const { items } = entry.result
      // A sample can pause here. Opening the picker resumes from the same cursor.
      const remaining = Math.max(...listeners.values()) - items.length
      if (remaining <= 0) return
      const params = after ? { game, after } : { game }
      if (Number.isFinite(remaining)) params.limit = remaining
      reading = true
      const answer = await callStudioOnly(RPC_ASSETS, params, 20_000).catch(() => null)
      reading = false
      if (catalogs.get(key) !== entry || !listeners.size) return

      if (!answer?.ok || !Array.isArray(answer.assets) || (after && answer.root !== root)) {
        publish({ items, failed: true, retry })
        return
      }

      root = answer.root
      const added = answer.assets.filter(asset => {
        if (!asset?.path || paths.has(asset.path)) return false
        paths.add(asset.path)
        return true
      })
      const next = answer.truncated && answer.next
      const more = typeof next === 'string' && next.length > 0 && !cursors.has(next)
      publish({ items: items.concat(added), loading: more, partial: Boolean(answer.truncated && !more) })
      if (!more) return // Older studios can return a capped list without a continuation.
      cursors.add(next)
      after = next
    }
  }

  function retry() {
    if (!entry.result.failed) return
    publish({ items: entry.result.items, loading: true })
    void read()
  }

  catalogs.set(key, entry)
  return entry
}

export function useAssetCatalog(game, limit = Infinity) {
  const root = useContext(AssetGame)
  const id = game?.id
  const key = id && JSON.stringify([assetVisit(), id, game.gameIdentity, root ?? game.projectRoot, game.sourceDigest])
  const subscribe = useCallback(listener => {
    if (!key) return () => {}
    const entry = catalogs.get(key) ?? startCatalog(key, id)
    entry.listeners.set(listener, limit)
    queueMicrotask(entry.read)
    return () => {
      entry.listeners.delete(listener)
      if (!entry.listeners.size) catalogs.delete(key)
    }
  }, [key, id, limit])

  return useSyncExternalStore(subscribe, () => key ? catalogs.get(key)?.result ?? LOADING : EMPTY)
}

// The optional cover precedes sprites. Older studios may return a whole page for a sample.
export function useSpriteSample(game, count) {
  const { items } = useAssetCatalog(game, count + 1)
  return items.slice(0, count + 1).filter(item => item.kind === 'sprite').slice(0, count)
}

export function assetCount(catalog, count) {
  return catalog.loading || catalog.partial || catalog.failed ? `${count}+` : count
}

export function CatalogStatus({ catalog, empty, retryFocus }) {
  const { loading, failed, retry, partial } = catalog
  const message = failed ? 'Couldn’t load assets' : loading ? 'Loading…' : partial ? 'Partial list' : empty
  return message ? jsxs('span', {
    className: 'cs-small cs-faint',
    role: 'status',
    children: [message, retry ? jsx('button', {
      className: 'cs-v-b', type: 'button', onMouseDown: event => event.preventDefault(), children: 'Retry',
      onClick: () => {
        retryFocus?.current?.focus({ preventScroll: true })
        retry()
      }
    }) : null]
  }) : null
}
