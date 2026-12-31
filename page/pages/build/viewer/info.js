import { useContext, useEffect, useState } from '#sdk'
import { AssetGame, AssetIdentity, assetVisit, subscribeAsset, usePutBack } from '#pages/build/assets/cache.js'
import { watchImage } from '#pages/build/assets/images.js'
import { callStudioOnly } from '#core/backend.js'
import { RPC_ASSET_INFO } from '#core/rpc.js'

export function useAssetInfo(path, refresh) {
  const root = useContext(AssetGame)
  const identity = useContext(AssetIdentity)
  const visit = assetVisit()
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!path) {
      setResult(null)

      return undefined
    }

    let live = true

    callStudioOnly(RPC_ASSET_INFO, { path, root }, 20_000)
      .then(answer => live && setResult(answer?.ok ? { path, root, visit, identity, refresh, answer } : null))
      .catch(() => live && setResult(null))

    return () => {
      live = false
    }
  }, [path, root, visit, identity, refresh])

  return result && result.visit === visit && result.identity === identity && result.path === path && result.root === root && result.refresh === refresh ? result.answer : null
}

export function useImages(paths, version) {
  const root = useContext(AssetGame)
  const identity = useContext(AssetIdentity)
  const putBack = usePutBack()
  const [batch, setBatch] = useState(null)
  const key = JSON.stringify([assetVisit(), identity, root, version, putBack, paths])

  useEffect(() => {
    const unsubscribe = paths.map(path => {
      let stopImage
      const stopAsset = subscribeAsset(path, version, root, ({ asset }) => {
        stopImage?.()
        stopImage = watchImage(asset, image => {
          if (!image) return
          setBatch(current => ({ key, images: { ...(current?.key === key ? current.images : {}), [path]: image } }))
        })
      }, true, identity)
      return () => {
        stopImage?.()
        stopAsset()
      }
    })
    return () => {
      for (const stop of unsubscribe) stop()
    }
  }, [key])

  return batch?.key === key ? batch.images : {}
}
