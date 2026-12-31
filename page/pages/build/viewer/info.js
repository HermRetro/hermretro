import { useContext, useEffect, useState } from '#sdk'
import { AssetGame, AssetIdentity, assetVisit, subscribeAsset, useAssetRetry, usePutBack } from '#pages/build/assets/cache.js'
import { watchImage } from '#pages/build/assets/images.js'
import { callStudioOnly } from '#core/backend.js'
import { RPC_ASSET_INFO } from '#core/rpc.js'

export function useAssetInfo(path, refresh) {
  const root = useContext(AssetGame)
  const identity = useContext(AssetIdentity)
  const visit = assetVisit()
  const [result, setResult] = useState(null)
  const [attempt, refreshInfo] = useState(0)
  const key = JSON.stringify([path, root, visit, identity, refresh, attempt])

  useEffect(() => {
    if (!path) {
      setResult(null)

      return undefined
    }

    let live = true

    callStudioOnly(RPC_ASSET_INFO, { path, root }, 20_000)
      .catch(() => null)
      .then(answer => live && setResult({ key, info: answer?.ok ? answer : null }))

    return () => {
      live = false
    }
  }, [key])

  const current = result?.key === key
  return { info: current ? result.info : null, failed: current && !result.info, retry: () => refreshInfo(value => value + 1) }
}

export function useImages(paths, version) {
  const root = useContext(AssetGame)
  const identity = useContext(AssetIdentity)
  const retry = useAssetRetry(version)
  const putBack = usePutBack()
  const [batch, setBatch] = useState(null)
  const key = JSON.stringify([assetVisit(), identity, root, version, putBack, paths])

  useEffect(() => {
    const unsubscribe = paths.map(path => {
      let stopImage
      const record = image => setBatch(current => ({
        key, images: { ...(current?.key === key ? current.images : {}), [path]: image }
      }))
      const stopAsset = subscribeAsset(path, version, root, ({ state, asset }) => {
        stopImage?.()
        if (state !== 'ok') record(state === 'none' ? false : null)
        else stopImage = watchImage(asset, record)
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

  const images = batch?.key === key ? batch.images : {}
  const missing = paths.filter(path => images[path] === false)
  return { images, retry: missing.length ? () => retry(...missing) : null }
}
