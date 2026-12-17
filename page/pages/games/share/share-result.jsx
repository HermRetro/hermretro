import { Button } from '#sdk'
import { useFlag } from '#core/feature-flags.js'
import { ExternalLink, revealOrCopy } from '#shared/ui/links.js'
import { useSubmission } from './discover.js'
import { DiscoverStatus } from './discover-status.jsx'

function SubmissionResult({ ctx, game, result, record }) {
  const submission = useSubmission(game, result.account, result.commit, result.submission)
  return <DiscoverStatus ctx={ctx} submission={submission} version={record.version} commit={record.commit} justPublished />
}

export function ShareResult({ ctx, result, close, game }) {
  const discoverOn = useFlag('discover')
  const record = result.settled || result
  return <div className="cs-share-result">
    <h3>{record.result === 'dropped' ? 'Upload interrupted' : record.url ? 'Published' : 'Exported'}</h3>
    <code>{record.path || record.repo} · v{record.version}</code>
    {discoverOn && result.submission ? <SubmissionResult {...{ ctx, game, result, record }} /> : null}
    <div className="cs-share-actions">
      {record.url ? <ExternalLink ctx={ctx} href={record.url}>Open on GitHub</ExternalLink> :
        <Button variant="outline" onClick={() => void revealOrCopy(ctx, record.path, 'Export path copied.')}>Show in folder</Button>}
      {record.url ? <Button variant="outline" onClick={() => void ctx.os.writeClipboard(record.url)}>Copy link</Button> : null}
      <Button onClick={close}>Done</Button>
    </div>
  </div>
}
