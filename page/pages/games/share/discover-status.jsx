import { Codicon, useState } from '#sdk'
import { useVisibleRefresh } from '#shared/ui/time.js'
import { ExternalLink } from '#shared/ui/links.js'

const LABELS = {
  awaitingApproval: 'Awaiting check approval',
  checking: 'Checking', inReview: 'In review', changesRequested: 'Changes requested',
  failed: 'Checks failed', unavailable: 'Checks unavailable', rejected: 'Rejected', withdrawn: 'Withdrawn',
  publishing: 'Publishing', notLive: 'Not live', live: 'Live', none: 'Not submitted'
}

export function Rights({ checked, onChange }) {
  return <label className="cs-share-check">
    <input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} />
    I have the rights to share this game and its artwork.
  </label>
}

export function DiscoverStatus({ ctx, submission, version, editing, justPublished, commit, onEdit }) {
  const [confirm, setConfirm] = useState(null)
  const [rights, setRights] = useState(false)
  const { status, error, busy, number, feedback, url, listing, failed } = submission
  const watching = ['checking', 'inReview', 'publishing', 'awaitingApproval'].includes(status)
  const pending = !!number && ['awaitingApproval', 'checking', 'inReview', 'changesRequested', 'failed', 'unavailable', 'none'].includes(status)
  const withdrawing = pending && confirm === number
  const canCheck = !error || failed === 'discoverStatus'
  useVisibleRefresh(watching && !busy && !withdrawing && canCheck && !editing, 30_000 * 2 ** (submission.backoff || 0), submission.checkStatus)
  const retry = failed === 'discoverSubmit'
  const canEdit = !editing && status === 'changesRequested'
  const canSubmit = !editing && (listing || justPublished) && ['none', 'withdrawn', 'failed', 'unavailable', 'rejected'].includes(status)
  const label = status === 'unavailable' ? 'Retry checks' : status === 'none' ? 'Submit' : 'Resubmit'
  const progress = { discoverSubmit: 'Submitting…', discoverWithdraw: 'Withdrawing…', discoverStatus: 'Refreshing…' }

  function choose(action) {
    setRights(false)
    setConfirm(action)
  }

  if (!justPublished && !error && !busy && (!status || (status === 'none' && !listing))) return null
  return <section className="cs-share-status" aria-label="Discover submission">
    <div className="cs-share-bar">
      <strong role="status">Discover · {progress[busy] || LABELS[status] || (retry ? 'Submission failed' : 'Status unavailable')}</strong>
      {url && /^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(url)
        ? <ExternalLink ctx={ctx} href={url}>#{number}</ExternalLink> : null}
      <button type="button" disabled={!!busy} onClick={() => { choose(null); void submission.refresh() }}>
        <Codicon name="refresh" size={13} />Refresh
      </button>
    </div>
    {feedback ? <div className="cs-share-feedback">{feedback}</div> : null}
    {error ? <div role="alert">{error}</div> : null}
    {!busy && withdrawing ? <div className="cs-share-bar">
      <strong>Withdraw submission #{number}?</strong>
      <button type="button" onClick={() => choose(null)}>Keep submission</button>
      <button type="button" onClick={() => { choose(null); void submission.withdraw() }}>Confirm withdrawal</button>
    </div> : !busy && canSubmit && confirm === 'submit' ? <>
      <strong>{listing?.title && listing.title + ' · '}v{version}</strong>
      <Rights checked={rights} onChange={setRights} />
      <div className="cs-share-bar">
        <button type="button" onClick={() => choose(null)}>Back</button>
        <button type="button" disabled={!rights} onClick={() => { choose(null); void submission.submit(commit) }}>Confirm submission</button>
      </div>
    </> : !busy && (canEdit || retry || canSubmit || pending) ? <div className="cs-share-bar">
      {canEdit ? <button type="button" onClick={onEdit}>Edit listing</button> :
        retry ? <button type="button" onClick={() => void submission.submit(commit)}>Retry submission</button> :
        canSubmit ? <button type="button" onClick={() => choose('submit')}>{label} v{version}</button> : null}
      {pending ? <button type="button" onClick={() => choose(number)}>Withdraw</button> : null}
    </div> : null}
  </section>
}
