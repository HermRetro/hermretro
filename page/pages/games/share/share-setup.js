import { useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { RPC_GAME_SHARE_SETUP } from '#core/rpc.js'

export const setupProblem = item => ['GH_MISSING', 'GH_SIGNED_OUT', 'NO_GIT'].includes(item.code)

// A changed CLI default must never substitute a different user at confirmation.
export function changedAccount(requested, previous, next) {
  if (!next?.signedIn) return false
  if (requested && requested.toLowerCase() !== next.login?.toLowerCase()) return true
  return previous?.signedIn && previous.id != null && next.id != null && previous.id !== next.id
}

export function accountFailure(error) {
  const problems = [error, ...(error?.problems || [])].filter(Boolean)
  if (problems.some(setupProblem)) return 'setup'
  if (problems.some(item => item.code === 'GH_INACTIVE')) return 'inactive'
}

export function useSetup() {
  const [setup, setSetup] = useState(null)
  const [error, setError] = useState('')
  const stale = useRef(true)
  const seq = useRef(0)

  async function read() {
    const current = ++seq.current
    stale.current = false
    setError('')
    try {
      const status = await callStudioOnly(RPC_GAME_SHARE_SETUP, { action: 'status' })
      if (current !== seq.current) return
      if (!status?.ok) throw new Error(status?.error || 'Could not check GitHub setup.')
      setSetup(status)
    } catch (reason) {
      if (current !== seq.current) return
      stale.current = true
      setError(studioError(reason, 'check GitHub setup'))
    }
  }

  return {
    setup, error, read,
    expire() { seq.current += 1; stale.current = true },
    readIfStale() {
      if (!stale.current) return false
      void read()
      return true
    }
  }
}
