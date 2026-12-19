import { useCallback, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { useFlag } from '#core/feature-flags.js'
import { RPC_GAME_SHARE } from '#core/rpc.js'

export const GENRES = ['Action', 'Adventure', 'Arcade', 'Platformer', 'Puzzle', 'Racing', 'RPG', 'Sports', 'Strategy', 'Other']

async function discover(action, game, options) {
  try {
    const reply = await callStudioOnly(RPC_GAME_SHARE, { action, game, ...options }, 120_000)
    return reply?.ok ? reply : { code: reply?.code, error: reply?.error || 'Discover is unavailable. Try again.' }
  } catch (reason) {
    return { error: studioError(reason, 'reach Discover') }
  }
}

function useGallery(game, account, commit, verify) {
  const [gallery, setGallery] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!commit) return
    let active = true
    void verify('discoverGallery', { account, commit }).then(answer => {
      if (!active) return
      const ok = answer?.commit === commit && answer.screenshots?.length
      setGallery(ok ? answer : { error: 'Could not load published screenshots.' })
    })
    return () => { active = false }
  }, [game, account, commit, attempt, verify])

  function retry() {
    setGallery(null)
    setAttempt(n => n + 1)
  }

  useLayoutEffect(() => { setGallery(null) }, [game, account, commit])
  return { gallery, loading: !!commit && !gallery, retry }
}

export function useListing(game, report, submission, invalidate, available, reviewed, resume) {
  const hosting = useFlag('discover_hosting')
  const [selected, setSelected] = useState(false)
  const account = report?.github?.login
  const commit = report?.published?.commit
  const enabled = available && selected && !!account
  const card = report?.card || game.card
  const restore = enabled && report.hasGallery
  const { gallery, loading, retry } = useGallery(game.id, account, restore ? commit : null, submission.verify)
  const previous = gallery?.listing || submission.live || (submission.commit && submission.commit !== commit ? null : submission.listing)
  const [reading, setReading] = useState(false)
  const [fields, setFields] = useState(() => resume?.fields || {})
  const [check, setCheck] = useState(null)
  const build = game.rom?.sha256
  const local = check?.build === build ? check?.answer : null
  const [revision, setRevision] = useState(0)

  // Export temporarily has no GitHub report. Keep edits only for the same publication.
  const owner = useRef(resume?.owner || null)
  useLayoutEffect(() => {
    if (!account) return
    if (owner.current?.account !== account || owner.current.commit !== commit) {
      setFields({})
      setReading(false)
      owner.current = { account, commit }
    }
  }, [account, commit])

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

  useLayoutEffect(() => {
    if (available && !hosting && (fields.mirror || reviewed?.mirror)) edit({ mirror: false })
  }, [available, hosting, fields.mirror, reviewed?.mirror])

  function toggle(next, reset = false) {
    if (reset) setFields({})
    setSelected(next)
    setCheck(null)
    edit({ rights: false, mirror: false })
  }

  function recheck() {
    invalidate()
    setCheck(null)
    setRevision(n => n + 1)
  }

  const captured = [...new Set([...(gallery?.screenshots || []), ...(local?.screenshots || [])])]
  // An ordinary release can omit a pending or live listing. Only preselect for a new game.
  const defaults = commit ? gallery?.screenshots || [] : captured.slice(0, 1)
  const listing = {
    title: fields.title ?? (previous?.title || card?.title || game.displayTitle || game.title || local?.title || ''),
    description: fields.description ?? (previous?.description || card?.description || local?.description || card?.tagline || ''),
    genre: fields.genre ?? (previous?.genre || card?.genres?.find(value => GENRES.includes(value)) || 'Other'),
    screenshots: fields.screenshots ?? defaults,
    rights: fields.rights || false,
    // Released gateways accept the original five fields only.
    ...(hosting && fields.mirror === true ? { mirror: true } : {})
  }
  const ready = !loading && !reading && local?.ok && !local.checks.some(item => item.status === 'failed') &&
    listing.title.trim() && listing.title.length <= 64 && listing.description.trim() &&
    listing.description.length <= 500 && GENRES.includes(listing.genre) &&
    listing.screenshots.length && listing.screenshots.length <= 3 && listing.rights

  return {
    draft: { fields: { ...fields, rights: false, mirror: false }, owner: owner.current }, enabled, hosting, toggle, reading, setReading, edit, captured, local, recheck, listing, ready,
    loading, galleryError: !fields.screenshots && gallery?.error, retry
  }
}

// Only read status for an existing release. A reviewed publication and an explicit retry
// are the only paths that can submit. Ignore replies from a previous account.
export function useSubmission(game, account, published, initial) {
  const [state, setState] = useState(() => {
    if (initial?.code === 'REPO_RENAMED') return { error: initial.error, renamed: true }
    return initial?.error ? { ...initial, failed: 'discoverSubmit' } : initial || {}
  })
  const fromJob = !!initial
  const sequence = useRef(0)
  // The status panel can unmount during upload review. Keep the read with the release.
  const checking = useRef(null)
  // A gallery or background read can confirm a rename even after its UI closed.
  // Compare successful ownership checks in request order, separately from UI actions.
  const release = useRef(null)
  useLayoutEffect(() => {
    release.current = { started: 0, verified: 0, renamed: 0 }
    return () => { release.current = null }
  }, [game, account, published, fromJob])

  const verify = useCallback(async (action, params) => {
    const scope = release.current
    const id = ++scope.started
    const priorRename = scope.renamed
    const reply = await discover(action, game, params)
    if (scope !== release.current) return null
    if (reply.code === 'REPO_RENAMED' && id > scope.verified) {
      scope.renamed = id
      checking.current = null
      setState(old => ({ error: reply.error, renamed: true, busy: old.busy }))
    }
    if (reply.ok || reply.code === 'REPO_RENAMED') scope.verified = Math.max(scope.verified, id)
    // An overlapping failure cannot replace the canonical name with a network error.
    if (id < scope.renamed || (!reply.ok && scope.renamed !== priorRename)) return null
    return reply
  }, [game])

  function checkStatus() {
    if (checking.current) return checking.current
    const check = run('discoverStatus', {}, true).finally(() => {
      if (checking.current === check) checking.current = null
    })
    checking.current = check
    return check
  }

  async function run(action, params, background = false) {
    const current = ++sequence.current
    // A new submission must never display the prior version's status or withdrawal action.
    if (background) setState(old => ({ ...old, refreshing: true }))
    else setState(old => action === 'discoverSubmit'
      ? { busy: action, listing: params.commit === published ? old.listing : null }
      : { ...old, busy: action, refreshing: false, error: null, renamed: false, backoff: 0 })
    const reply = await verify(action, { account, ...(action === 'discoverStatus' ? { includeLive: true } : {}), ...params })
    if (current !== sequence.current) return
    if (!reply || reply.code === 'REPO_RENAMED') {
      setState(old => ({ ...old, busy: null, refreshing: false }))
      return
    }
    if (background && (reply.error || (reply.status === state.status && reply.number === state.number))) {
      setState(old => ({
        ...(reply.error ? { ...old, refreshing: false, error: reply.error, failed: action } : { ...reply, listing: reply.listing || old.listing }),
        backoff: Math.min(3, (old.backoff || 0) + 1)
      }))
      return
    }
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
    return () => {
      sequence.current += 1
      checking.current = null
    }
  }, [game, account, published, fromJob])

  return {
    ...state, refresh, checkStatus, verify,
    submit: commit => run('discoverSubmit', { rights: true, ...(commit ? { commit } : {}) }),
    withdraw: () => run('discoverWithdraw', { number: state.number })
  }
}
