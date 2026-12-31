import { Button, Codicon, Tip, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { AGENT } from '#core/ids.js'
import { snapshotTime } from './build-snapshots.js'

function restoreHint(busy, snapshot, snapshots, target) {
  if (busy) return `Wait until ${AGENT} finishes`
  if (snapshot) return `Put the game back to ${target}`
  if (snapshots === null) return 'Looking for this build’s files…'
  return snapshots === false ? 'Could not load saved builds' : 'No saved files match this build'
}

function HistoryRow({ row, undo, edited, snapshots, canReview, busy, working, confirm, review, onSelect, onRestore, onShow, onPreview }) {
  const { build, snapshot, key, savedAt, backup, current, matches } = row
  const restorable = !current && build?.state !== 'failed'
  const confirming = confirm?.key === key
  const same = snapshot?.id === confirm?.snapshot.id && snapshot?.buildRef === confirm?.snapshot.buildRef
  const title = build?.title ?? (backup ? 'Backup before restore' : 'Saved snapshot')
  const target = build ? `build #${build.n}` : `${backup ? 'backup' : 'saved snapshot'} from ${savedAt}`
  const version = current ? 'Current' : matches ? (edited && row.live ? 'Edited since' : 'Matching ROM') : null
  const subtitle = (build ? [
    snapshotTime(build.endAt),
    build.unfinished ? 'unfinished' : null,
    build.state === 'failed' ? 'didn’t finish' : build.state === 'unknown' && !snapshot ? 'outcome unknown' : version,
    build.state === 'built' && build.buildRef && !snapshot && Array.isArray(snapshots) ? 'no restore point' : null
  ] : [savedAt, version]).filter(Boolean).join(' · ')

  return <div className={current ? 'cs-b-brow on' : 'cs-b-brow'} data-confirming={confirming || undefined}>
    {build
      ? <span className={`cs-b-bn${build.state === 'failed' ? ' bad' : current ? '' : ' old'}`}>#{build.n}</span>
      : <Codicon name="history" size={16} />}
    <span className="cs-col cs-grow">
      <b title={title}>{title}</b>
      <small>{subtitle}</small>
      {confirming && review.status ? <small role="status">{review.status}</small> : null}
    </span>
    <span className="cs-b-brow-acts">
      {confirming ? <>
        {review.error
          ? <Button onClick={event => onSelect(event, { ...confirm })} size="sm">Retry</Button>
          : <Button aria-label={working ? 'Restoring…' : `Restore ${target}`}
              disabled={review.blocked || working || busy || !same || !restorable}
              onClick={() => onRestore(snapshot, target, build?.title)} size="sm">
              {working ? 'Restoring…' : build ? `Restore #${build.n}` : backup ? 'Restore backup' : 'Restore snapshot'}
            </Button>}
        <Button disabled={working} onClick={event => onSelect(event, null)} size="sm" variant="ghost">Cancel</Button>
      </> : <>
        {build ? <Button aria-label={`Show build #${build.n}`} onClick={() => onShow(key)} size="sm" variant="ghost">Show</Button> : null}
        {row.preview ? <Button aria-label={`Preview ${target}`} size="sm" variant="ghost" disabled={working}
          onClick={event => onPreview(event, { snapshot, sha256: row.preview, title: build ? `#${build.n} · ${title}` : savedAt })}>Preview</Button> : null}
        {restorable ? <Tip label={restoreHint(busy, snapshot, snapshots, target)}>
          <span data-restore style={{ display: 'inline-flex' }}>
            <Button aria-label={undo ? `Undo restore · ${savedAt}…` : `Restore ${target}…`}
              disabled={busy || working || !snapshot}
              onClick={event => onSelect(event, { key, snapshot, review: canReview })} size="sm" variant="outline">
              {undo ? 'Undo restore' : 'Restore'}
            </Button>
          </span>
        </Tip> : null}
      </>}
    </span>
  </div>
}

const PAGE_SIZE = 24

function HistoryBatch({ rows, initial, label, ...props }) {
  const [extra, setExtra] = useState(0)
  const limit = initial + extra
  const previous = useRef(null)
  useLayoutEffect(() => {
    let row = previous.current?.nextElementSibling
    while (row?.classList.contains('cs-b-brow') && !row.querySelector('button:enabled')) row = row.nextElementSibling
    row?.querySelector('button:enabled')?.focus()
    previous.current = null
  }, [extra])
  return <>
    {rows.slice(0, limit).map(row => <HistoryRow key={row.key} row={row} {...props} />)}
    {rows.length > limit ? <Button size="sm" variant="ghost" aria-label={label} onClick={event => {
      previous.current = event.currentTarget.previousElementSibling
      setExtra(value => value + PAGE_SIZE)
    }}>Show more</Button> : null}
  </>
}

export function BuildHistory({ hidden, rows, onRetry, onRetryBuild, ...props }) {
  const { snapshots, busy, working, canReview, review } = props
  // Make room for other conversations even after hundreds of builds in this chat.
  const { undo, numbered, saved } = useMemo(() => {
    const undo = canReview && rows.find(row => row.backup)
    const numbered = []
    const saved = []
    for (const row of rows) {
      if (row.build) numbered.push(row)
      else if (row !== undo) saved.push(row)
    }
    return { undo, numbered, saved }
  }, [rows, canReview])
  const available = PAGE_SIZE - (undo ? 1 : 0)
  const chatCount = Math.min(numbered.length, available - Math.min(saved.length, 6))
  return <div hidden={hidden} className="cs-b-history">
    <span className="cs-eyebrow">Builds</span>
    {onRetryBuild ? <Button disabled={working || busy} onClick={onRetryBuild} size="sm" variant="outline">Retry rebuild</Button> : null}
    {snapshots === false ? <div className="cs-row cs-b-sw-empty">
      <span role="alert" className="cs-grow cs-small">Could not load saved builds</span>
      <Button size="sm" variant="outline" onClick={onRetry}>Retry</Button>
    </div> : null}
    {snapshots === null ? <div className="cs-b-sw-empty"><i className="cs-b-spin" /></div> : null}
    {rows.length ? <div className="cs-b-sw-list">
      {undo ? <HistoryRow row={undo} undo {...props} /> : null}
      <HistoryBatch rows={numbered} initial={chatCount} label="Show more builds" {...props} />
      <HistoryBatch rows={saved} initial={available - chatCount} label="Show more saved snapshots" {...props} />
    </div> : Array.isArray(snapshots) ? <p className="cs-b-sw-empty cs-small cs-faint">No builds yet.</p> : null}
    {review.error ? <p className="cs-b-sw-foot" role="alert">{review.error}</p> : null}
  </div>
}
