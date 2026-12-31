import { Button, Codicon, Dialog, DialogContent, DialogHeader, DialogTitle, host, useQueryClient, useEffect, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { useFlag } from '#core/feature-flags.js'
import { ShareTransfer } from './share-transfer.jsx'
import { RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP } from '#core/rpc.js'
import { ShareResult } from './share-result.jsx'
import { running, sharingNotice, startJob, useJobs, useSharing, useStarted } from '#pages/games/install/use-jobs.js'
import { useListing, useSubmission } from './discover.js'
import { ID } from '#core/ids.js'
import { workspaceKey } from '#core/workspace.js'
import { stored, remember } from '#shared/storage.js'
import { clearFix, requestFix, useFix } from './share-chat.js'
import { Choices } from './share-views.jsx'
import { ShareContent } from './share-content.jsx'
import { setupProblem, useSetup } from './share-setup.js'
import { useNotes } from './share-notes.js'

export function ShareButton({ ctx, game, busy, shelf = false, conversation, onShare }) {
  const resume = useFix(ctx, game, conversation)
  const [open, setOpen] = useState(false)
  const opener = useRef(null)
  if (!game || game.install || game.imported) return null

  function show(event) {
    opener.current = event.currentTarget
    if (onShare) onShare({ id: game.id, root: game.projectRoot, opener, resume })
    else setOpen(true)
  }

  const label = <><Codicon name="link-external" size={shelf ? 14 : 13} />{resume ? 'Return to checks' : 'Share'}</>
  return (
    <>
      {shelf
        ? <button className="secondary" data-shelf-action="share" type="button" disabled={busy} onClick={show}>{label}</button>
        : <Button variant="outline" size="sm" disabled={busy} onClick={show}>{label}</Button>}
      {open && <ShareDialog opener={opener} ctx={ctx} game={game} resume={resume} close={() => setOpen(false)} />}
    </>
  )
}

export function ShareDialog(props) {
  return <Dialog open onOpenChange={open => { if (!open) props.close() }}>
    <SharePanel key={props.game.id} {...props} />
  </Dialog>
}

function SharePanel({ ctx, game, close, opener, resume }) {
  const client = useQueryClient()
  useEffect(() => clearFix(resume), [])
  const [screen, go] = useState(resume?.screen || 'home')
  const [checks, showChecks] = useState(!!resume)
  const [accepted, setAccepted] = useState(resume?.accepted || {})
  const [resumeListing] = useState(resume?.listing)
  const initialExport = useRef(!resume)

  const jobs = useJobs(ctx, 'share', [game])
  const started = useStarted(ctx)
  const [request, setRequest] = useState(() => Object.keys(started || {}).find(id => started[id].params.id === game.id && [RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP].includes(started[id].method)))
  const job = jobs[request]
  useSharing(game.id)
  const [progress, setProgress] = useState(() => started?.[request]?.progress)
  const [kind, setKind] = useState(() => started?.[request]?.params.kind || (started?.[request]?.method === RPC_GAME_SHARE_SETUP ? 'publish' : resume?.kind || (game.published ? 'publish' : 'export')))
  const github = kind !== 'export'
  const publish = kind === 'discover'
  const rpcKind = github ? 'publish' : 'export'
  const discoverOn = useFlag('discover')
  const introKey = workspaceKey(ctx, 'shareIntro.' + kind)
  const acceptedHere = accepted[kind] || stored(ctx, introKey, false)
  const intro = !acceptedHere && (publish ? !!game.published : github && !game.published)
  const [hasRom, setHasRom] = useState(() => ['ready', 'unchecked'].includes(game.state))
  const exported = { mode: game.source === false ? 'game' : 'source', format: hasRom ? 'zip' : 'folder' }
  const [edits, setDraft] = useState(resume?.draft || exported)
  const [report, setReport] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [needsSignIn, setNeedsSignIn] = useState(false)
  const [error, setError] = useState('')
  const { setup, error: setupError, read: readSetup, expire, readIfStale } = useSetup()
  const [pending, setPending] = useState(null)
  const [revision, setRevision] = useState(0)
  const [reviewed, setReviewed] = useState(null)
  const seq = useRef(0)
  const refresh = () => setRevision(n => n + 1)
  const waiting = Boolean(request && (!job || running(job)))
  const installing = started?.[request]?.method === RPC_GAME_SHARE_SETUP || ['installCli', 'installGit'].includes(job?.kind)
  const result = job?.result && !installing ? job.result : report?.settled ? report : null

  const account = github && report?.github?.signedIn ? report.github.login : null
  const record = github && report?.published
  const notes = useNotes(ctx, game, kind, record?.commit)
  const draft = { ...edits, changes: notes.text }
  const visibility = record ? report?.repo?.visibility : draft.visibility || 'public'
  const available = publish && discoverOn && account && record && visibility === 'public' && acceptedHere && !result
  const submission = useSubmission(game.id, available ? account : null, record?.commit)
  const editor = useListing(game, report, submission, () => invalidate(true), discoverOn, reviewed, resumeListing)
  const listing = available && editor.enabled ? editor.listing : null
  useEffect(() => {
    if (available && !editor.enabled && ['listing', 'shots'].includes(screen)) {
      editor.toggle(true)
      if (checks) showChecks(true)
    }
  }, [available, screen])

  useEffect(() => {
    if (job?.state === 'failed') {
      showChecks(false)
      setReviewed(null)
      setError(job.error?.error || 'Try again.')
      setRequest(null)
      setConfirmed(false)
      setReport(old => old && { ...old, review: null })
    } else if (installing && job?.state === 'succeeded') {
      setRequest(null)
      expire()
      refresh()
    } else if (request && !job && !started?.[request]) {
      setReviewed(null)
      setRequest(null)
      setConfirmed(false)
      setReport(null)
      setError('Connection lost. Check the destination before retrying.')
    }
  }, [request, job, started, installing])

  async function review(final, recheckListing = false) {
    if (final && publish && !listing) return
    const current = ++seq.current
    setPending('review')
    setError('')
    const asked = github && readIfStale()
    try {
      const discover = (final || recheckListing) && listing ? { ...listing, title: listing.title.trim(), description: listing.description.trim() } : null
      const params = {
        id: game.id, kind: rpcKind, action: 'review', mode: draft.mode,
        ...(!github ? { name: draft.name, destination: draft.destination, format: draft.format } : {
          account: draft.account || account || undefined, bump: draft.bump,
          visibility: discover ? 'public' : (record ? visibility : draft.visibility) || 'current',
          ...(draft.repo !== undefined && !record ? { repo: (draft.account || account) + '/' + draft.repo } : {}),
          license: draft.license, copyright: draft.copyright, changes: report ? draft.changes : undefined, ...(discover ? { discover, publishedCommit: record.commit } : {})
        })
      }
      let answer = await callStudioOnly(RPC_GAME_SHARE, params, discover ? 120_000 : undefined)
      if (current !== seq.current) {
        if (answer?.settled) host.notify(sharingNotice(ctx, answer.settled))
        return
      }
      if (github && !final && !report && answer?.code === 'INVALID_ARGUMENTS') {
        // Reload the form's defaults independently of the editable draft.
        const { id, kind, action, mode, account, visibility } = params
        setError(answer.error)
        answer = await callStudioOnly(RPC_GAME_SHARE, { id, kind, action, mode, account, visibility })
        if (current !== seq.current) return
        showChecks(false)
      }
      if (!answer || answer.error) {
        setError(answer?.error || 'Could not review the game.')
        setReport(old => old && { ...old, review: null })
        return
      }
      // A failed snapshot returns a null path before checking the ROM. Keep the last known result.
      const omitted = answer.warnings?.some(item => item.code === 'ROM_OMITTED')
      const unfit = answer.blocking?.some(item => ['NO_ROM', 'ROM_OLD', 'ROM_UNFIT', 'ROM_SHA_STALE'].includes(item.code))
      if (github && answer.review && (!['public','private'].includes(answer.repo?.visibility) ||
          (params.visibility !== 'current' && params.visibility !== answer.repo.visibility))) {
        setReport({ ...answer, review: null, visibilityUnconfirmed: true })
        setConfirmed(false)
        showChecks(false)
        setError('GitHub did not confirm visibility. Update the studio and check again.')
        return
      }
      if (answer.rom) setHasRom(true)
      else if (omitted || unfit) setHasRom(false)
      // A fast shelf read may not know which files are current. Only adjust the initial export.
      if (!github && initialExport.current && !final && draft.mode === 'source') {
        initialExport.current = false
        const noSource = answer.blocking?.some(item => item.code === 'NO_SOURCE')
        if (noSource || (draft.format === 'zip' && omitted)) {
          setDraft(old => ({ ...old, ...(noSource ? { mode: 'game', format: 'zip' } : { mode: 'source', format: 'folder' }) }))
          refresh()
          return
        }
      }
      // Only a definite account result can replace the sign-in panel.
      if (github && answer.blocking?.some(setupProblem)) {
        setNeedsSignIn(true)
        if (!asked) void readSetup()
      } else if (github && answer.github?.signedIn) setNeedsSignIn(false)
      if (github && answer.published && !final && !record && !draft.modeChosen && draft.mode !== (answer.published.source ? 'source' : 'game')) {
        setDraft(old => ({ ...old, mode: answer.published.source ? 'source' : 'game' }))
        if (!answer.settled) {
          refresh()
          return
        }
      }
      setReport({ ...answer, listingChecked: !!discover })
      if (final && (!github || account && answer.github?.signedIn)) showChecks(answer.review ? 'auto' : true)
      setReviewed(final && answer.review ? discover : null)
      setConfirmed(Boolean(final && answer.review && (!editor.enabled || discover)))
    } catch (reason) {
      if (current === seq.current) setError(studioError(reason, 'review the game'))
    } finally {
      if (current === seq.current) setPending(null)
    }
  }

  useEffect(() => {
    // Leave a failed transfer visible until the user closes it or picks another destination.
    if (publish && !discoverOn && !request && pending !== 'confirm' && !result && !error) tab('export')
  }, [publish, discoverOn, request, pending, result, error])

  useEffect(() => {
    if (!request && !intro && (!publish || discoverOn)) void review(false)
    return () => { seq.current += 1 }
  }, [kind, revision, intro, publish && discoverOn])

  function invalidate(keepFiles = false) {
    seq.current += 1
    showChecks(false)
    setReviewed(null)
    setPending(current => current === 'review' ? null : current)
    setError('')
    setConfirmed(false)
    setReport(old => old && { ...old, review: null, listingChecked: false, ...(!keepFiles && { blocking: [], warnings: [], manifest: null, removed: [] }) })
  }

  function change(key, value) {
    if (pending === 'save') return
    if (['mode', 'format'].includes(key)) initialExport.current = false
    if (key === 'account') {
      editor.toggle(false)
      setReport(null)
    } else invalidate()
    setDraft(old => ({
      ...old, [key]: value,
      ...(key === 'repo' && { account }),
      ...(key === 'mode' && { modeChosen: true }),
      ...(key === 'account' && { repo: undefined, copyright: undefined })
    }))
    if (key === 'changes') notes.keep(value)
    if (['mode', 'format', 'account', 'bump', 'visibility'].includes(key)) refresh()
  }

  function signInEnded(done) {
    if (done) return signedIn()
    expire()
    refresh()
  }

  function signedIn() {
    expire()
    setNeedsSignIn(false)
    setReport(old => old && { ...old, blocking: old.blocking?.filter(item => !setupProblem(item)) })
    refresh()
  }

  function tab(next) {
    if (next === kind || pending === 'save') return
    if (next === 'export' && initialExport.current) setDraft(old => ({ ...old, ...exported }))
    seq.current += 1
    setPending(null)
    setError('')
    showChecks(false)
    go('home')
    if (editor.enabled) editor.toggle(false)
    setReviewed(null)
    setReport(null)
    setNeedsSignIn(false)
    setConfirmed(false)
    setKind(next)
  }

  async function begin(action) {
    if (reviewed && !discoverOn || action === 'confirm' && publish && !reviewed) return
    setPending(action)
    setError('')
    const setupJob = action !== 'confirm'
    const details = setupJob ? null : github ? { create: report.repo?.state === 'missing', submit: !!reviewed } : { format: report.format }
    setProgress(details)
    const reply = await startJob(ctx, setupJob ? RPC_GAME_SHARE_SETUP : RPC_GAME_SHARE,
      setupJob ? { action, id: game.id } : { action, id: game.id, kind: rpcKind, review: report.review, ...(reviewed ? { submit: true } : {}) }, details)
    setPending(null)
    if (reply.error) {
      setReviewed(null)
      setError(reply.error)
      setConfirmed(false)
      setReport(old => old && { ...old, review: null })
    } else setRequest(reply.job?.id || reply.requestId)
  }

  function editPublished() {
    editor.toggle(false, true)
    setKind('discover')
    go('listing')
    setReviewed(null)
    showChecks(false)
    setConfirmed(false)
    setRequest(null)
    setReport(null)
    setDraft({
      account: result.account, mode: result.mode || draft.mode,
      format: draft.format, destination: draft.destination, name: draft.name
    })
    notes.publish(result.commit)
    refresh()
  }

  async function cancel() {
    try {
      const answer = await callStudioOnly(RPC_GAME_SHARE, { action: 'cancel', id: game.id, requestId: request })
      if (!answer?.ok) setError(answer?.error)
    } catch (reason) {
      setError(studioError(reason, 'cancel sharing'))
    }
  }

  async function browse() {
    const picked = await ctx.os.pickOpenPath({ directories: true, title: 'Export destination' })
    if (picked) change('destination', picked)
  }

  async function save(params) {
    setPending('save')
    setError('')
    try {
      const answer = await callStudioOnly(RPC_GAME_SHARE, { ...params, id: game.id, commit: record?.commit })
      if (!answer?.ok) throw new Error(answer?.error || 'Check the latest upload and try again.')
      if (params.action === 'unlink') notes.unlinked()
      if (params.action !== 'changeVisibility') void client.invalidateQueries({ queryKey: [ID, 'games'] })
      setDraft(old => ({ ...old, account, visibility: undefined, copyright: undefined, license: undefined }))
      setReport(null)
      showChecks(false)
      go('home')
      refresh()
    } catch (reason) {
      setError(studioError(reason, 'save changes'))
    } finally {
      setPending(null)
    }
  }

  function accept() {
    remember(ctx, introKey, true)
    setAccepted(old => ({ ...old, [kind]: true }))
  }

  function fix(findings, name) {
    close()
    const state = result ? {
      kind: 'discover', screen: 'home', accepted,
      draft: { account: result.account, mode: result.mode || draft.mode, format: draft.format }
    } : { kind, draft: { ...draft, account: account || draft.account }, screen, accepted, listing: editor.draft }
    requestFix(ctx, game, state, findings, name)
  }

  function edit(next) {
    editor.toggle(next !== 'home')
    go(next)
  }

  function focusDestination(event) {
    const selected = event.currentTarget.querySelector('[aria-pressed=true]')
    if (selected) {
      event.preventDefault()
      selected.focus()
    }
  }

  function restoreFocus(event) {
    if (opener.current?.isConnected) {
      event.preventDefault()
      opener.current.focus({ preventScroll: true })
    }
  }

  const publishing = waiting || pending === 'confirm'
  const transfer = !installing && (publishing || (result && !result.settled))
  const outcome = result && <ShareResult transfer={transfer} onEdit={editPublished} ctx={ctx} result={result} close={close} game={game} fix={fix} />
  function back() {
    setConfirmed(false)
    showChecks(false)
    setReviewed(null)
  }

  const destinations = [['export', 'Export', 'desktop-download'], ['publish', 'GitHub', 'github']]
  if (discoverOn) destinations.push(['discover', 'Publish', 'rocket'])
  const navigation = { kind, screen, go, close, tab, checks, showChecks, back, accept, acceptedHere, intro }
  const upload = { draft, change, browse, hasRom, account, visibility, setup, needsSignIn, signedIn, signInEnded, refresh, begin, review, save }
  const discover = { discoverOn, editor, listing, submission, reviewed, edit }
  return <DialogContent className="cs-share-modal cs-share" bodyClassName="cs-share-inner" overlayClassName="cs-share-modal cs-share-overlay" onOpenAutoFocus={focusDestination} onCloseAutoFocus={restoreFocus}>
    <DialogHeader className="cs-share-header">
      <DialogTitle className="cs-share-heading">Share game</DialogTitle>
      {!result && !publishing && <Choices label="Destination" value={kind} change={tab} choices={destinations} />}
    </DialogHeader>
    {transfer ? <ShareTransfer game={game} github={github} job={job} progress={progress} cancel={cancel} error={error}>{outcome}</ShareTransfer> :
      result ? outcome : publishing ? <div className="cs-share-result" role="status">{!job ? 'Connecting…' : job.step === 'starting' ? 'Starting…' : 'Installing…'}</div> :
      <ShareContent {...{ ctx, game, report, pending, error: error || github && setupError, confirmed, fix, navigation, upload, discover }} />}
  </DialogContent>
}
