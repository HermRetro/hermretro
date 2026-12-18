import { Button, Codicon, Dialog, DialogContent, DialogHeader, DialogTitle, useEffect, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { useFlag } from '#core/feature-flags.js'
import { usePageArt } from '#core/art.js'
import { CartridgeButton, useGameImage } from '#areas/games/index.js'
import { RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP } from '#core/rpc.js'
import { ShareResult } from './share-result.jsx'
import { running, startJob, useJobs, useStarted } from '#pages/games/install/use-jobs.js'
import { useListing, useSubmission } from './discover.js'
import { DiscoverListing, DiscoverPreview } from './discover-listing.jsx'
import { DiscoverStatus } from './discover-status.jsx'
import { GithubSetup } from './github-setup.jsx'

export function ShareButton({ ctx, game, busy, shelf = false }) {
  const [open, setOpen] = useState(false)
  const opener = useRef(null)
  if (!game || game.install || game.imported) return null

  function show(event) {
    opener.current = event.currentTarget
    setOpen(true)
  }

  const label = <><Codicon name="link-external" size={shelf ? 14 : 13} />Share</>
  return (
    <>
      {shelf
        ? <button className="secondary" type="button" disabled={busy} onClick={show}>{label}</button>
        : <Button variant="outline" size="sm" disabled={busy} onClick={show}>{label}</Button>}
      {open && <Dialog open={open} onOpenChange={setOpen}>
        <SharePanel opener={opener} key={game.id} ctx={ctx} game={game} close={() => setOpen(false)} />
      </Dialog>}
    </>
  )
}

function size(bytes) {
  return bytes < 1024 ? bytes + ' B' : bytes < 1048576 ? Math.ceil(bytes / 1024) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB'
}

function Choices({ label, choices, value, change }) {
  return <div className="cs-share-options" role="group" aria-label={label}>
    {choices.map(([key, text, icon]) => <button type="button" key={key} aria-pressed={key === value} onClick={() => change(key)}>
      {icon ? <Codicon name={icon} size={14} /> : null}{text}
    </button>)}
  </div>
}

function Row({ name, children }) {
  return <div className="cs-share-row"><span>{name}</span>{children}</div>
}

function GameSummary({ game, report, github }) {
  const image = useGameImage(game, true)
  const art = usePageArt()
  const files = report?.manifest
  const title = game.displayTitle || game.title
  const info = [
    report?.version && 'v' + report.version,
    files && files.length + (files.length === 1 ? ' file' : ' files'),
    files && size(files.reduce((sum, file) => sum + file.size, 0))
  ]
  return <div className="cs-share-game">
    <div aria-hidden="true" style={{ '--cs-cart': art ? `url("${art.cart}")` : undefined }}>
      {art ? <CartridgeButton disabled image={image} title={title} /> : <Codicon name="game" size={36} />}
    </div>
    <div className="cs-share-title"><h3>{title}</h3><code>{info.filter(Boolean).join(' · ')}</code></div>
    {github ? <strong><Codicon name="globe" size={14} />Public repository</strong> :
      <strong className="cs-share-ok"><Codicon name="shield" size={14} />No GitHub access</strong>}
  </div>
}

function setupProblem(item) {
  return item.code === 'GH_MISSING' || item.code === 'GH_SIGNED_OUT'
}

function ReviewDetails({ files, changed, warnings }) {
  const [open, setOpen] = useState(null)
  const details = useRef(null)
  const changedPaths = open === 'files' && changed ? new Set(changed) : null

  useEffect(() => {
    if (open) details.current?.scrollIntoView?.({ block: 'start' })
  }, [open])

  function toggle(key) {
    setOpen(old => old === key ? null : key)
  }

  return <div className="cs-share-details" ref={details}>
    <div className="cs-share-review">
      {files ? <button type="button" aria-expanded={open === 'files'} onClick={() => toggle('files')}>
        <Codicon name="file" size={14} />Review files ({files.length})
      </button> : null}
      {warnings.length ? <button type="button" className="cs-share-warn" aria-expanded={open === 'warnings'} onClick={() => toggle('warnings')}>
        <Codicon name="warning" size={14} />{warnings.length} {warnings.length === 1 ? 'warning' : 'warnings'}
      </button> : null}
    </div>
    {open === 'files' ? files?.map(file => <Row key={file.path} name={file.path}>
      <code>{changedPaths?.has(file.path) ? 'Changed · ' : ''}{size(file.size)}</code>
    </Row>) : null}
    {open === 'warnings' ? warnings.map((item, i) => <div key={i} className="cs-share-warn">{item.message}</div>) : null}
  </div>
}

const steps = { starting: 'Starting…', checking: 'Checking files…', saving: 'Saving…', creating: 'Creating repository…', publishing: 'Publishing…', submitting: 'Submitting…', installing: 'Installing…' }

function SharePanel({ ctx, game, close, opener }) {
  const jobs = useJobs(ctx, 'share', [game])
  const started = useStarted(ctx)
  const [request, setRequest] = useState(() => Object.keys(started || {}).find(id => started[id].params.id === game.id && [RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP].includes(started[id].method)))
  const job = jobs[request]
  const [kind, setKind] = useState(() => started?.[request]?.params.kind || (started?.[request]?.method === RPC_GAME_SHARE_SETUP ? 'publish' : 'export'))
  const github = kind === 'publish'
  const [hasRom, setHasRom] = useState(() => ['ready', 'unchecked'].includes(game.state))
  const [draft, setDraft] = useState(() => ({
    mode: game.source === false ? 'game' : 'source',
    format: hasRom ? 'zip' : 'folder'
  }))
  const [report, setReport] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [setup, setSetup] = useState(null)
  const [needsSignIn, setNeedsSignIn] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(null)
  const busy = pending !== null
  const [revision, setRevision] = useState(0)
  const [reviewed, setReviewed] = useState(null)
  const seq = useRef(0)
  const refresh = () => setRevision(n => n + 1)
  const waiting = Boolean(request && (!job || running(job)))
  const installing = ['installCli', 'installGit'].includes(job?.kind)
  const result = job?.result && !installing ? job.result : report?.settled ? report : null

  const account = github && report?.github?.signedIn ? report.github.login : null
  const discoverOn = useFlag('discover')
  const submission = useSubmission(game.id, discoverOn && !result ? account : null, report?.published?.commit)
  const editor = useListing(game, report, submission, invalidate, discoverOn, reviewed)
  const listing = account && editor.enabled ? editor.listing : null

  useEffect(() => {
    if (job?.state === 'failed') {
      setReviewed(null)
      setError(job.error?.error || 'Try again.')
      setRequest(null)
      setConfirmed(false)
      setReport(old => reviewed && old ? { ...old, review: null } : null)
    } else if (installing && job?.state === 'succeeded') {
      setRequest(null)
      refresh()
    } else if (request && !job && !started?.[request]) {
      setReviewed(null)
      setRequest(null)
      setConfirmed(false)
      setReport(null)
      setError('Connection lost. Check the destination before retrying.')
    }
  }, [request, job, started, installing])

  async function review(final) {
    const current = ++seq.current
    setPending('review')
    setError('')
    try {
      if (github && !final) {
        const status = await callStudioOnly(RPC_GAME_SHARE_SETUP, { action: 'status' })
        if (current !== seq.current) return
        if (!status?.ok) throw new Error(status?.error || 'Could not check GitHub setup.')
        setSetup(status)
        if (!status.git || !status.gh) {
          setReport(null)
          return
        }
      }
      const discover = final && listing ? { ...listing, title: listing.title.trim(), description: listing.description.trim() } : null
      const answer = await callStudioOnly(RPC_GAME_SHARE, {
        ...draft, id: game.id, kind, action: 'review', ...(discover ? { account, discover } : {})
      }, discover ? 120_000 : undefined)
      if (current !== seq.current) return
      if (!answer || answer.error) {
        setError(answer?.error || 'Could not review the game.')
        setReport(old => old && { ...old, review: null })
        return
      }
      // A failed snapshot returns a null path before checking the ROM. Keep the last known result.
      const omitted = answer.warnings?.some(item => item.code === 'ROM_OMITTED')
      const unfit = answer.blocking?.some(item => ['NO_ROM', 'ROM_OLD', 'ROM_UNFIT', 'ROM_SHA_STALE'].includes(item.code))
      if (answer.rom) setHasRom(true)
      else if (omitted || unfit) setHasRom(false)
      // A fast shelf read may not know which files are current. Only adjust the initial export.
      if (!github && !revision && !final && draft.mode === 'source') {
        const noSource = answer.blocking?.some(item => item.code === 'NO_SOURCE')
        if (noSource || (draft.format === 'zip' && omitted)) {
          setDraft(noSource ? { mode: 'game', format: 'zip' } : { mode: 'source', format: 'folder' })
          refresh()
          return
        }
      }
      // Only a definite account result can replace the sign-in panel.
      if (github && answer.blocking?.some(setupProblem)) setNeedsSignIn(true)
      else if (github && answer.github?.signedIn) setNeedsSignIn(false)
      setReport(answer)
      setReviewed(final && answer.review ? discover : null)
      setConfirmed(Boolean(final && answer.review && (!editor.enabled || discover)))
    } catch (reason) {
      if (current === seq.current) setError(studioError(reason, 'review the game'))
    } finally {
      if (current === seq.current) setPending(null)
    }
  }

  useEffect(() => {
    if (!request) void review(false)
    return () => { seq.current += 1 }
  }, [kind, revision])

  function invalidate() {
    seq.current += 1
    setReviewed(null)
    setPending(current => current === 'review' ? null : current)
    setError('')
    setConfirmed(false)
    setReport(old => old && { ...old, review: null, blocking: [], warnings: [], manifest: null, removed: [] })
  }

  function change(key, value) {
    if (key === 'account') {
      editor.toggle(false)
      setReport(null)
    } else invalidate()
    setDraft(old => ({ ...old, [key]: value, ...(key === 'account' ? { repo: undefined, copyright: undefined } : {}) }))
    if (['mode', 'format', 'account', 'bump'].includes(key)) refresh()
  }

  function signedIn() {
    setNeedsSignIn(false)
    setReport(old => old && { ...old, blocking: old.blocking?.filter(item => !setupProblem(item)) })
    refresh()
  }

  function tab(next) {
    if (next === kind) return
    if (editor.enabled) editor.toggle(false)
    setReviewed(null)
    setReport(null)
    setSetup(null)
    setNeedsSignIn(false)
    setConfirmed(false)
    setKind(next)
  }

  async function begin(action) {
    if (reviewed && !discoverOn) return
    setPending(action)
    setError('')
    const setupJob = action !== 'confirm'
    const reply = await startJob(ctx, setupJob ? RPC_GAME_SHARE_SETUP : RPC_GAME_SHARE,
      setupJob ? { action, id: game.id } : { action, id: game.id, kind, review: report.review, ...(reviewed ? { submit: true } : {}) })
    setPending(null)
    if (reply.error) {
      setReviewed(null)
      setError(reply.error)
      setConfirmed(false)
      setReport(old => reviewed && old ? { ...old, review: null } : null)
    } else setRequest(reply.job?.id || reply.requestId)
  }

  function editPublished() {
    editor.toggle(true)
    setRequest(null)
    setReport(null)
    setDraft({
      account: result.account, mode: result.mode || draft.mode,
      format: draft.format, destination: draft.destination, name: draft.name
    })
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

  function field(label, key, initial, options) {
    const value = (confirmed && key !== 'bump' ? initial : draft[key]) ?? initial ?? ''
    const required = key === 'changes' && needsChanges
    return <Row name={required ? label + ' *' : label}>
      {key === 'destination' && ctx.os?.pickOpenPath ?
        <div className="cs-share-path">
          <input aria-label={label} value={value} onChange={event => change(key,event.target.value)} />
          <button type="button" onClick={() => void browse()}><Codicon name="folder" size={14} />Browse</button>
        </div> : confirmed ? <strong>{value}</strong> : options ?
        <select aria-label={label} value={value} onChange={event => change(key, event.target.value)}>
          {options.map(item => <option key={item} value={item}>{item}</option>)}
        </select> :
        <input aria-label={label} value={value} required={required} maxLength={key === 'changes' ? 300 : undefined} onChange={event => change(key, event.target.value)} />}
    </Row>
  }

  const files = report?.manifest
  const sourceLabel = hasRom ? 'Game + Source' : 'Source only'
  const accounts = [...new Set([report?.github?.login, ...(setup?.accounts || [])].filter(Boolean))]
  const blocking = report?.blocking || []
  const needsSetup = github && setup && (!setup.gh || !setup.git || needsSignIn)
  const problems = needsSetup ? blocking.filter(item => !setupProblem(item)) : blocking
  const history = report?.warnings?.find(item => item.code === 'PUBLIC_HISTORY')
  const warnings = (report?.warnings || []).filter(item => item.code !== 'PUBLIC_HISTORY')
  const publishLabel = report?.repo?.state === 'missing' ? 'Create & publish' : report?.published ? 'Publish update' : 'Publish'
  const exportLabel = draft.format === 'zip' ? 'Export ZIP' : 'Export folder'
  const canSend = report?.review && (!github || confirmed) && (!reviewed || discoverOn)
  const reviewing = github && account && !confirmed
  const needsChanges = !!reviewing && (!listing || !!report.published)
  const disabled = busy || (needsChanges && !draft.changes?.trim()) || (reviewing && listing && !editor.ready) ||
    (github && discoverOn && ['discoverSubmit', 'discoverWithdraw'].includes(submission.busy))
  const publishing = waiting || pending === 'confirm'

  function restoreFocus(event) {
    if (opener.current?.isConnected) {
      event.preventDefault()
      opener.current.focus({ preventScroll: true })
    }
  }

  return <DialogContent className="cs-share-modal cs-share" bodyClassName="cs-share-inner" overlayClassName="cs-share-modal cs-share-overlay" onCloseAutoFocus={restoreFocus}>
    <DialogHeader className="cs-share-header">
      <DialogTitle className="cs-share-heading">Share game</DialogTitle>
      {!result && !publishing ? <>
        <Choices label="Destination" value={kind} change={tab} choices={[[ 'export','Export','desktop-download'],['publish','GitHub','github']]} />
        <span>{github ? 'Publish your files to a public repository using GitHub CLI.' : 'Save your game as a folder or ZIP file without uploading it.'}</span>
      </> : null}
    </DialogHeader>
    {result ? <ShareResult onEdit={editPublished} ctx={ctx} result={result} close={close} game={game.id} /> : publishing ?
      <div className="cs-share-result" role="status">
        {steps[job?.step] || 'Connecting…'}
        {job && !installing && ['starting','checking'].includes(job.step) ? <Button variant="outline" onClick={() => void cancel()}>Cancel</Button> : null}
        {error}
      </div> :
      <>
        <div className="cs-share-body" key={kind + confirmed}>
          <GameSummary game={game} report={report} github={github} />
          <Row name="Contents">{confirmed ? <strong>{draft.mode === 'source' ? sourceLabel : 'Game only'}</strong> :
            <Choices label="Contents" value={draft.mode} change={value => change('mode',value)} choices={[['source',sourceLabel],['game','Game only']]} />}</Row>
          {files ? <Row name="ROM"><code>{report.rom || 'Not included'}</code></Row> : null}
          {!github ? <>
            <Row name="Format"><Choices label="Format" value={draft.format} change={value => change('format',value)} choices={[[ 'folder','Folder'],['zip','ZIP']]} /></Row>
            {field('Destination','destination',report?.destination)}
            {field('Name','name',report?.name)}
          </> : needsSetup ?
            <>
              {setup.git && setup.gh && accounts.length ? <Row name="Account">
                <select aria-label="Account" value="" onChange={event => change('account', event.target.value)}>
                  <option value="" disabled>Choose account</option>
                  {accounts.map(login => <option key={login} value={login}>{login}</option>)}
                </select>
              </Row> : null}
              <GithubSetup ctx={ctx} setup={setup} install={begin} refresh={signedIn} />
            </> :
            report?.github?.signedIn ? <>
              {accounts.length > 1 && !confirmed ? field('Account','account',report.github.login,accounts) : <Row name="Account">@{report.github.login}</Row>}
              {report.published || confirmed ? <Row name="Repository"><code>{report.repo.name}</code></Row> : field('Repository','repo',report.repo.name)}
              {field('License','license',report.licence,report.licenses)}
              {field('Copyright','copyright',report.copyright)}
              {report.published ? field('Version bump','bump','patch',['patch','minor','major']) : null}
              {field('Changelog','changes',report.changes || draft.changes)}
              {discoverOn && !confirmed && report.published ? <DiscoverStatus key={account} ctx={ctx} submission={submission}
                version={report.published.version} commit={report.published.commit} editing={editor.enabled} onEdit={() => editor.toggle(true)} /> : null}
              {discoverOn && (confirmed ? reviewed && <DiscoverPreview listing={reviewed} report={report} /> :
                <DiscoverListing editor={editor} />)}
              {report.published ? <details><summary>Publish history</summary>
                {[report.published,...(report.published.history || [])].map(item => <Row key={item.commit} name={'v' + item.version}><code>{item.commit.slice(0,8)} · {item.source ? 'Source' : 'Game only'}</code></Row>)}
              </details> : null}
            </> : null}
          {error ? <div role="alert">{error}</div> : null}
          {problems.map((item, i) => <div key={i} role="alert">{item.message}</div>)}
          {history ? <div className="cs-share-warn">{history.message}</div> : null}
          {report?.removed?.length ? <details open><summary>Removed from this version ({report.removed.length})</summary>{report.removed.map(name => <div key={name}>{name}</div>)}</details> : null}
          {files || warnings.length ? <ReviewDetails files={files} changed={github && report.changed} warnings={warnings} /> : null}
        </div>
        <div className="cs-share-actions">
          <button type="button" onClick={confirmed ? () => setConfirmed(false) : close}>{confirmed ? 'Back' : 'Cancel'}</button>
          {needsSetup ? <button type="button" disabled={busy} onClick={refresh}>Check again</button> :
            <button type="button" className="cs-share-primary" disabled={!!disabled} onClick={() => canSend ? void begin('confirm') : void review(true)}>
              <Codicon name={github ? 'cloud-upload' : 'desktop-download'} size={15} />
              {busy ? 'Checking…' : canSend ? (reviewed ? 'Publish & submit' : github ? publishLabel : exportLabel) :
                listing ? 'Preview listing' : github ? 'Review upload' : 'Review export'}
            </button>}
        </div>
      </>}
  </DialogContent>
}
