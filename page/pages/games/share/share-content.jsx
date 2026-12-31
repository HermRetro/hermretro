import { DiscoverListing, DiscoverPreview } from './discover-listing.jsx'
import { DiscoverStatus } from './discover-status.jsx'
import { GithubSetup } from './github-setup.jsx'
import { canFix } from './share-chat.js'
import { CheckReport, issues, FixButton } from './share-checks.jsx'
import { setupProblem } from './share-setup.js'
import { Actions, AvailableName, Choices, FileReview, Introduction, Note, Row, ShareForm, Summary } from './share-views.jsx'
import { PublishMenu, Repository, Unlink } from './share-manage.jsx'

function Gate({ title, text, label, close, tab }) {
  return <>
    <div className="cs-share-body"><Note title={title} icon="github">{text}</Note></div>
    <Actions back={close} cancel="Cancel" label={label} icon="github" go={label && (() => tab('publish'))} />
  </>
}

export function ShareContent({ ctx, game, report: answer, pending, error, confirmed, fix, navigation, upload, discover }) {
  const { kind, screen, go, close, tab, checks, showChecks, back, accept, acceptedHere, intro } = navigation
  const { draft, change, browse, hasRom, account, visibility, setup, needsSignIn, signedIn, signInEnded, refresh, begin, review, save } = upload
  const { discoverOn, editor, listing, submission, reviewed, edit } = discover
  const github = kind !== 'export'
  const publish = kind === 'discover'
  const toolsMissing = github && setup && (!setup.git || !setup.gh)
  const report = toolsMissing ? null : answer
  const record = github && report?.published
  const busy = pending !== null
  const awaitingStatus = submission.busy || submission.refreshing || (!submission.status && !submission.error)
  const awaitingListing = ['listing', 'shots'].includes(screen) && (!listing || !editor.local || editor.loading || editor.reading)
  const checking = pending === 'review' || !!(publish && record && acceptedHere && (awaitingStatus || awaitingListing))
  const name = publish ? 'Publish' : github ? 'GitHub' : 'Export'
  const needsSetup = github && setup && (!setup.gh || !setup.git || needsSignIn)
  const accounts = [...new Set([account, ...(setup?.accounts || [])].filter(Boolean))]
  const blocking = (report?.blocking || []).filter(item => !(needsSetup && setupProblem(item)) &&
    !(item.code === 'NO_CHANGES' && (publish ? !report.listingChecked : !checks && screen === 'home')))
  const findings = issues({ ...report, blocking }, listing && editor.local, publish && submission, !!listing)
  const listed = checks === true || checks === 'auto' && (checking || findings.errors.length ||
    findings.warnings.some(item => item.code !== 'PUBLIC_HISTORY'))
  const gameIssue = findings.warnings.length || findings.errors.some(item => item.code !== 'EXISTS')
  const fixButton = !checking && gameIssue && canFix(game) ? <FixButton fix={() => fix(findings, name)} primary={!!findings.errors.length && checks} disabled={busy} /> : null
  const files = <FileReview {...{ report, findings, confirmed }} checks={() => showChecks(true)} />
  const blockers = new Set(blocking)
  const problems = <>{findings.errors.filter(item => blockers.has(item)).slice(0, 3).map((item, i) => <div key={i} role="alert">{item.message}</div>)}{files}</>
  const menu = { ctx, game, report, screen, go, close, busy, submission, save, edit,
    alerts: findings.count ? <>{problems}<div className="cs-share-bar">{fixButton}</div></> : null }
  const introPage = <Introduction publish={publish} accept={accept} close={close} key={kind} />
  const canReview = report?.review && (!github || confirmed) && (!publish || reviewed)
  const uploadLabel = report?.repo?.state === 'missing' ? 'Create & upload' : record ? 'Upload v' + report.version : 'Upload'
  const exportLabel = draft.format === 'zip' ? 'Export ZIP' : 'Export folder'
  const form = <ShareForm {...{ github, report, draft, accounts, change, confirmed, visibility }}
    browse={ctx.os?.pickOpenPath ? browse : null} sourceLabel={hasRom ? 'Game + Source' : 'Source only'} />

  const fail = error && <div role="alert">{error}
    {report?.visibilityUnconfirmed && <button type="button" disabled={busy} onClick={refresh}>Check again</button>}
  </div>
  const summary = <Summary game={game} report={report} visibility={github ? account && visibility : 'local'} />
  const submitBusy = ['discoverSubmit', 'discoverWithdraw'].includes(submission.busy)
  const missingPath = !github && [draft.destination, draft.name].some(value => value !== undefined && !value.trim())
  const disabled = busy || missingPath || submitBusy || (github && account && (!draft.changes?.trim() || (publish && (!listing || !editor.ready))))
  const start = () => void review(true)
  const recheck = () => {
    if (publish) {
      if (listing) editor.recheck()
      void submission.refresh()
      void review(false, !!(listing && editor.ready))
      if (checks) showChecks(true)
    } else void review(!!(github && draft.changes?.trim()))
  }
  const status = publish && record && <DiscoverStatus key={account} ctx={ctx} submission={submission}
    version={record.version} commit={record.commit} editing={!!listing} onEdit={() => edit('listing')} />
  const paths = (title, names) => names?.length ? <details open><summary>{title} ({names.length})</summary>
    {names.map(path => <div key={path}>{path}</div>)}</details> : null
  const replaced = <>{paths('Replaces edits on GitHub', report?.repo?.replaced)}{paths('Removed from this version', report?.removed)}</>
  const history = report?.warnings?.find(item => item.code === 'PUBLIC_HISTORY')
  const warning = history && <div className="cs-share-warn">{history.message}</div>
  const explaining = github && !setup && report?.blocking?.some(setupProblem)
  if (intro) return introPage
  if (publish && !discoverOn) return fail && <>
    <div className="cs-share-body">{fail}</div>
    <Actions back={close} cancel="Cancel" />
  </>
  if (explaining || github && !report && !needsSetup) return <>
    <div className="cs-share-body">{fail || <div className="cs-share-section" role="status">Checking GitHub…</div>}</div>
    <Actions back={close} cancel="Cancel" go={error && refresh} label="Check again" />
  </>
  if (kind === 'publish' && report?.unlink && !needsSetup) return <Unlink {...{ report, screen, go, close, save, busy, fail, refresh }} />
  if (publish && (needsSetup || (report && !record))) return <Gate title="Upload to GitHub first" text="Publish uses a public GitHub repository. Upload your game before submitting it to Discover." label="Upload to GitHub" close={close} tab={tab} />
  if (publish && record && (!account || visibility !== 'public')) {
    return <Gate title={visibility === 'private' ? 'Private repository' : 'Check GitHub access'}
      text={record.repo + ' must be public to publish on Discover. Check the account and visibility in GitHub.'} label="Go to GitHub" close={close} tab={tab} />
  }
  if (publish && record && !acceptedHere) return introPage
  const action = publish ? 'Submission' : github ? 'Upload' : 'Export'
  if (report && (listed || checks === 'auto' && !(confirmed && canReview))) return <>
    <div className="cs-share-body" key="checks">
      {fail}
      {!github && !checking && <AvailableName {...{ report, draft, change }} />}
      {checking ? <Note title="Checking game…" icon="refresh">{name}</Note> :
        <CheckReport findings={findings} name={name} game={game} action={action}
          incomplete={error ? 'Checks incomplete' : listing && !report.listingChecked ? 'Listing check incomplete' : null} />}
    </div>
    <Actions back={back} disabled={!!disabled && !canReview || busy || checking}
      go={!needsSetup && !findings.errors.length && (canReview ? () => showChecks(false) : start)}
      label={publish ? 'Preview listing' : github ? 'Review upload' : 'Review export'} icon="checklist">
      <button type="button" disabled={busy || checking} onClick={recheck}>Recheck</button>{fixButton}
    </Actions>
  </>
  if (confirmed && canReview) return <>
    <div className="cs-share-body" key="confirm">
      {summary}{reviewed && <DiscoverPreview listing={reviewed} report={report} />}
      {github ? form : <Note title="Export path" icon="desktop-download"><code>{report.path}</code></Note>}
      {warning}{replaced}{files}{fail}
    </div>
    <Actions back={back} disabled={busy || submitBusy} go={() => void begin('confirm')}
      label={reviewed ? 'Upload & submit' : github ? uploadLabel : exportLabel} icon={reviewed ? 'rocket' : github ? 'cloud-upload' : 'desktop-download'}>
      {fixButton}
    </Actions>
  </>
  if (account && record && !needsSetup && (publish ? !listing : screen !== 'update')) return <div className="cs-share-body" key={screen}>
    {fail}
    {publish ? <PublishMenu {...menu} /> : <Repository {...menu} />}
  </div>
  return <>
    <div className="cs-share-body" key={name + screen}>
      {summary}
      {needsSetup || (github && !account) ? <>
        <Row name="Contents"><Choices label="Contents" value={draft.mode} change={value => change('mode', value)} choices={[[ 'source','Game + Source'],['game','Game only']]} /></Row>
        {setup?.git && setup.gh && !!accounts.length && !busy && <Row name="Account">
          <select aria-label="Account" value="" onChange={event => change('account', event.target.value)}>
            <option value="" disabled>Choose account</option>
            {accounts.map(login => <option key={login} value={login}>{login}</option>)}
          </select>
        </Row>}
        {needsSetup && <GithubSetup ctx={ctx} setup={setup} install={begin} ended={signInEnded} />}
      </> : <>
        {status}
        {listing && <DiscoverListing editor={{ ...editor, recheck }} shots={screen === 'shots'} />}
        {form}
      </>}
      {fail}{warning}{replaced}{problems}
    </div>
    <Actions back={record ? () => publish ? edit('home') : go('home') : close} cancel={record ? 'Back' : 'Cancel'}
      disabled={needsSetup ? busy : !!disabled} go={needsSetup ? signedIn : !github && canReview ? () => void begin('confirm') : start}
      label={busy ? 'Checking…' : needsSetup ? 'Check again' : listing ? 'Preview listing' : github ? 'Review upload' : canReview ? exportLabel : 'Review export'}
      icon={github ? 'cloud-upload' : 'desktop-download'}>{fixButton}</Actions>
  </>
}
