import { host } from '#sdk'
import { callStudioOnly, describeRequestError } from '#core/backend.js'
import { RPC_BUILD_RESTORE } from '#core/rpc.js'
import { snapshotTime } from './build-snapshots.js'

/** A complete or incomplete restore already acted on the project. */
export async function restoreProjectBuild(game, snapshot, target, title, rebuild, onLibraryChanged) {
  const label = target[0].toUpperCase() + target.slice(1)
  let answer

  try {
    answer = await callStudioOnly(RPC_BUILD_RESTORE, { game, ...snapshot }, 60_000)
  } catch (error) {
    onLibraryChanged()
    host.notify({ kind: 'error', message: `Could not confirm restore of ${target}: ${describeRequestError(error).message}` })

    return true
  }

  if (answer?.code === 'PARTIAL' || answer?.problems?.length) {
    onLibraryChanged()
    const detail = answer.problems?.[0]
    const savedAt = snapshotTime(answer.backupAt)
    const backup = savedAt ? ` on ${savedAt}` : ''

    host.notify({ kind: 'error', message: `Restore of ${target} was incomplete. The previous files were backed up${backup}.${detail ? ` ${detail}` : ''}` })

    return true
  }

  if (!answer || answer.code === 'ERROR') {
    onLibraryChanged()
    host.notify({ kind: 'error', message: `Could not confirm restore of ${target}: ${answer?.error ?? 'No restore result was returned.'}` })

    return true
  }

  if (!answer.ok) {
    host.notify({ kind: 'error', message: `Could not restore ${target}: ${answer.error ?? 'Restore failed.'}` })

    return false
  }

  onLibraryChanged()
  try {
    const description = title ? `${target} ("${title}")` : `the ${target}`
    const sent = await rebuild(
      `I restored the game to ${description} in the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,
      title ? `Restore ${target} · ${title}` : `Restore ${target}`
    )

    if (sent) {
      return true
    }
  } catch (error) {
    host.notify({ kind: 'error', message: `${label} was restored, but the rebuild request failed: ${describeRequestError(error).message}` })

    return true
  }

  host.notify({ kind: 'error', message: `${label} was restored. The rebuild request could not be confirmed.` })

  return true
}
