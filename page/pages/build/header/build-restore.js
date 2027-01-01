import { host, useEffect, useState } from '#sdk'
import { callStudioOnly, describeRequestError } from '#core/backend.js'
import { RPC_BUILD_RESTORE, RPC_BUILD_REVIEW } from '#core/rpc.js'
import { newId } from '#pages/build/chat/store.js'
import { snapshotTime } from './build-snapshots.js'

// Ask for file counts only for a selected restore. An older studio has no review capability.
export function useRestoreReview(game, choice) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!choice?.review) return undefined
    let live = true
    callStudioOnly(RPC_BUILD_REVIEW, { game, ...choice.snapshot }, 60_000)
      .catch(() => null)
      .then(answer => {
        if (live) setResult({ choice, answer })
      })
    return () => { live = false }
  }, [game, choice])
  if (!choice?.review) return {}
  if (result?.choice !== choice) return { blocked: true, status: 'Checking files…' }
  const answer = result.answer
  if (!answer?.ok || !answer.review) return { blocked: true, error: answer?.error || 'Couldn’t check files' }
  return {
    revision: answer.review,
    status: answer.changed || answer.removed ? `${answer.changed} to update · ${answer.removed} to remove` : 'No file changes'
  }
}

/** A complete or incomplete restore already acted on the project. */
export async function restoreProjectBuild(game, snapshot, target, title, rebuild, onLibraryChanged) {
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

    return answer.code === 'CHANGED' ? { changed: true } : false
  }

  onLibraryChanged()
  const description = title ? `${target} ("${title}")` : `the ${target}`
  // A lost acknowledgement can be retried from either the menu or the transcript.
  const request = {
    submission: newId(),
    text: `I restored the game to ${description} in the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,
    shown: title ? `Restore ${target} · ${title}` : `Restore ${target}`
  }
  const label = target[0].toUpperCase() + target.slice(1)
  return await requestRebuild(rebuild, request, label) || { request, label }
}

export async function requestRebuild(rebuild, request, label) {
  try {
    if (await rebuild(request)) return true
  } catch (error) {
    host.notify({ kind: 'error', message: `${label} was restored, but the rebuild request failed: ${describeRequestError(error).message}` })

    return false
  }

  host.notify({ kind: 'error', message: `${label} was restored. The rebuild request could not be confirmed.` })

  return false
}
