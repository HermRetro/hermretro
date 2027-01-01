import { Button, useEffect, useState } from '#sdk'
import { useFlag } from '#core/feature-flags.js'
import { ExternalLink, revealOrCopy } from '#shared/ui/links.js'
import { useSubmission } from './discover.js'
import { DiscoverStatus } from './discover-status.jsx'
import { canFix } from './share-chat.js'
import { FixButton, issues } from './share-checks.jsx'

function SubmissionResult({ ctx, game, result, record, onEdit, fix }) {
  const submission = useSubmission(game.id, result.account, result.commit, result.submission)
  if (!useFlag('discover')) return null
  const findings = issues(null, null, submission)
  return <>
    <DiscoverStatus ctx={ctx} submission={submission} version={record.version} commit={record.commit} onEdit={onEdit} justPublished />
    {!!findings.count && !submission.refreshing && canFix(game) && <FixButton fix={() => fix(findings, 'Publish')} disabled={!!submission.busy} />}
  </>
}

function CopyLink({ ctx, url }) {
  const [status, setStatus] = useState('idle')
  useEffect(() => {
    if (status !== 'done') return
    const timer = setTimeout(() => setStatus('idle'), 2000)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    if (status === 'pending') return
    setStatus('pending')
    try {
      const ok = await ctx.os.writeClipboard(url)
      setStatus(ok === false ? 'failed' : 'done')
    } catch {
      setStatus('failed')
    }
  }

  return <>
    <Button variant="outline" onClick={copy}>
      <span className="cs-share-copy" role="status" aria-busy={status === 'pending'}>{status === 'done' ? 'Copied' : 'Copy link'}</span>
    </Button>
    {status === 'failed' && <code role="alert">{url}</code>}
  </>
}

export function ShareResult({ ctx, result, close, game, onEdit, transfer, fix }) {
  const discoverOn = useFlag('discover')
  const record = result.settled || result
  return <div className="cs-share-result">
    {!transfer && <h3>{record.result === 'dropped' ? 'Upload interrupted' : record.url ? 'Uploaded' : 'Exported'}</h3>}
    {record.visibility && <strong>{record.visibility === 'private' ? 'Private repository' : 'Public repository'}</strong>}
    <code>{record.path || record.repo} · v{record.version}</code>
    {result.submission ? <SubmissionResult {...{ ctx, game, result, record, onEdit, fix }} /> : null}
    <div className="cs-share-actions">
      {record.url ? <ExternalLink ctx={ctx} href={record.url}>Open on GitHub</ExternalLink> :
        <Button variant="outline" onClick={() => void revealOrCopy(ctx, record.path, 'Export path copied.')}>Show in folder</Button>}
      {record.url ? <CopyLink key={record.url} ctx={ctx} url={record.url} /> : null}
      {discoverOn && record.url && record.visibility === 'public' && !result.submission && <Button variant="outline" onClick={onEdit}>Continue to Publish</Button>}
      <Button onClick={close}>Done</Button>
    </div>
  </div>
}
