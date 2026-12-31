import { host, useContext, useState } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { RPC_ASSET_RESTORE } from '#core/rpc.js'
import { AssetGame, forgetAsset, useAsset } from '#pages/build/assets/cache.js'

export function CompareVersions({ path, previous, current, game, review, onStale, onClose }) {
  const root = useContext(AssetGame)
  const { asset, state } = useAsset(path, 'kept:' + previous.id, true)
  const [saving, setSaving] = useState(false)
  async function restore() {
    setSaving(true)
    try {
      const guided = { game: game.id, stored: game.session?.storedId, review, current: current.versionId, digest: current.digest }
      const answer = await callStudioOnly(RPC_ASSET_RESTORE, { path, root, version: previous.id, guided }, 20_000)
      if (answer?.code === 'CONFLICT' || answer?.code === 'MISSING') {
        forgetAsset(path, current.path)
        await onStale()
      }
      if (!answer?.ok) throw new Error(answer?.error ?? 'Could not restore this image.')
      forgetAsset(path, answer.path)
      onClose()
    } catch (error) {
      host.notify({ kind: 'error', message: error.message })
      setSaving(false)
    }
  }

  return (
    <div className="cs-gd-compare cs-grow">
      <button type="button" disabled={!asset || saving} onClick={restore}>
        {asset ? <img alt="Original" src={asset.dataUrl} /> : state === 'none' ? 'Original unavailable' : 'Loading…'}
        Keep original
      </button>
      <button type="button" disabled={saving} onClick={onClose}>
        <img alt="Revision" src={current.dataUrl} />
        Keep revision
      </button>
    </div>
  )
}
