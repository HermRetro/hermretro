import { useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { RPC_GAME_SHARE } from '#core/rpc.js'

export const GENRES = ['Action', 'Adventure', 'Arcade', 'Platformer', 'Puzzle', 'Racing', 'RPG', 'Sports', 'Strategy', 'Other']

async function discover(action, game, options) {
  try {
    const reply = await callStudioOnly(RPC_GAME_SHARE, { action, game, ...options }, 120_000)
    return reply?.ok ? reply : { error: reply?.error || 'Discover is unavailable. Try again.' }
  } catch (reason) {
    return { error: studioError(reason, 'reach Discover') }
  }
}

export function useListing(game, card, previous, invalidate, available) {
  const [selected, setSelected] = useState(false)
  const enabled = available && selected
  const [reading, setReading] = useState(false)
  const [fields, setFields] = useState({})
  const [check, setCheck] = useState(null)
  const build = game.rom?.sha256
  const local = check?.build === build ? check?.answer : null
  const [revision, setRevision] = useState(0)

  // Revoking the flag also retires any pending review and the user's rights confirmation.
  useLayoutEffect(() => {
    if (available) return
    if (selected) invalidate()
    setSelected(false)
    setFields({})
    setCheck(null)
    setReading(false)
  }, [available])

  useEffect(() => {
    if (!enabled) return
    let active = true
    void discover('discoverCheck', game.id).then(answer => {
      if (active) setCheck({ build, answer })
    })
    return () => { active = false }
  }, [enabled, revision, game.id, build])

  function edit(patch) {
    invalidate()
    setFields(old => ({ ...old, ...patch }))
  }

  function toggle(next) {
    setSelected(next)
    setCheck(null)
    edit({ rights: false })
  }

  function recheck() {
    invalidate()
    setCheck(null)
    setRevision(n => n + 1)
  }

  const captured = [...new Set(local?.screenshots || [])]
  const listing = {
    title: fields.title ?? (previous?.title || card?.title || game.displayTitle || game.title || local?.title || ''),
    description: fields.description ?? (previous?.description || card?.description || local?.description || card?.tagline || ''),
    genre: fields.genre ?? (previous?.genre || card?.genres?.find(value => GENRES.includes(value)) || 'Other'),
    screenshots: fields.screenshots ?? captured.slice(0, 1),
    rights: fields.rights || false
  }
  const ready = !reading && local?.ok && !local.checks.some(item => item.status === 'failed') &&
    listing.title.trim() && listing.title.length <= 64 && listing.description.trim() &&
    listing.description.length <= 500 && GENRES.includes(listing.genre) &&
    listing.screenshots.length && listing.screenshots.length <= 3 && listing.rights

  return { enabled, toggle, reading, setReading, edit, captured, local, recheck, listing, ready }
}

// Only read status for an existing release. A reviewed publication and an explicit retry
// are the only paths that can submit. Ignore replies from a previous account.
export function useSubmission(game, account, published, initial) {
  const [state, setState] = useState(() => initial?.error ? { ...initial, failed: 'discoverSubmit' } : initial || {})
  const fromJob = !!initial
  const sequence = useRef(0)

  async function run(action, params) {
    const current = ++sequence.current
    // A new submission must never display the prior version's status or withdrawal action.
    setState(old => action === 'discoverSubmit'
      ? { busy: action, listing: params.commit === published ? old.listing : null }
      : { ...old, busy: action, error: null })
    const reply = await discover(action, game, { account, ...params })
    if (current !== sequence.current) return
    setState(old => reply.error
      ? { ...old, busy: null, error: reply.error, failed: action }
      : { ...reply, listing: reply.listing || old.listing })
  }

  const refresh = () => run('discoverStatus')
  useEffect(() => {
    if (!fromJob) {
      setState({})
      if (account && published) void refresh()
    }
    return () => { sequence.current += 1 }
  }, [game, account, published, fromJob])

  return {
    ...state, refresh,
    submit: commit => run('discoverSubmit', { rights: true, ...(commit ? { commit } : {}) }),
    withdraw: () => run('discoverWithdraw', { number: state.number })
  }
}
