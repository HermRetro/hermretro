import { useState } from '#sdk'
import { ExternalLink } from '#shared/ui/links.js'
import { Action, Actions, Files, Note, Row, Summary } from './share-views.jsx'
import { DiscoverStatus } from './discover-status.jsx'

function Details({ report, save, busy, back }) {
  const card = report.card
  const [fields, setFields] = useState({})
  const change = (name, value) => setFields(old => ({ ...old, [name]: value }))
  const field = (label, key, limit, options) => {
    const props = { 'aria-label': label, value: fields[key] ?? card[key] ?? '', onChange: e => change(key, e.target.value) }
    return <label>{label}
      {options ? <select {...props}>{options.map(item => <option key={item}>{item}</option>)}</select> :
        key === 'description' ? <textarea {...props} rows={4} maxLength={limit} /> : <input {...props} maxLength={limit} />}
    </label>
  }
  const genres = fields.genres || card.genres || []
  return <>
    <div className="cs-share-form">
      {field('Title','title',60)}
      {field('Tagline','tagline',90)}
      {field('Description','description',400)}
      <div className="cs-share-fields">
        <label>Genre<select aria-label="Genre" value={genres[0] || ''} onChange={e => change('genres',[e.target.value,...genres.slice(1)])}>
          <option value="" disabled>Choose genre</option>
          {report.genres?.map(name => <option key={name}>{name}</option>)}
        </select></label>
        {field('License','license',null,report.licenses)}
      </div>
      {field('Copyright holder','author',100)}
    </div>
    <Actions back={back} cancel="Cancel" disabled={busy || !Object.keys(fields).length} go={() => save({ action: 'saveCard', fields, cardRevision: report.cardRevision })} label="Save locally" icon="save" />
  </>
}

export function Repository({ ctx, game, report, screen, go, save, busy, alerts }) {
  const record = report.published
  const back = () => go('home')
  const isPrivate = report.repo.visibility === 'private'
  const target = isPrivate ? 'public' : 'private'
  const changedBranch = isPrivate && report.repo.old && report.repo.old !== record.commit
  const name = report.repo.fullName || record.repo
  const url = 'https://github.com/' + name
  const changes = report.changed?.length || 0
  const current = report.blocking?.some(item => item.code === 'NO_CHANGES')
  const title = { files: 'Local changes', history: 'Version history', settings: 'Repository settings', visibility: 'Change visibility', details: 'Edit game details' }
  if (screen === 'home') return <>
    <Summary game={game} report={report} visibility={report.repo.visibility} manage />
    <Note icon={current ? 'pass' : 'diff'} title={current ? 'Up to date' : 'Local changes'} tone={current ? 'pass' : undefined}>
      <code>{current ? 'Local game matches v' + record.version : changes + ' changed · ' + (report.removed?.length || 0) + ' removed'}</code>
      {!current && !!(changes || report.removed?.length) && <button type="button" onClick={() => go('files')}>View files</button>}
    </Note>
    <Action label="Edit game details" hint={report.card?.genres?.[0]} click={() => go('details')} icon="edit" />
    <Action label="Repository settings" hint={report.repo.visibility} click={() => go('settings')} icon="settings-gear" />
    <Action label="Version history" hint={'v' + record.version} click={() => go('history')} icon="history" />
    {alerts}
    <div className="cs-share-actions"><ExternalLink ctx={ctx} href={url}>Open on GitHub</ExternalLink>
      <button type="button" className="cs-share-primary" onClick={() => go('update')}>Prepare update</button>
    </div>
  </>
  const returnTo = screen === 'visibility' ? () => go('settings') : back
  return <>
    <h3 className="cs-share-section">{title[screen]}</h3>
    {screen === 'details' ? <Details report={report} busy={busy} back={back} save={save} /> : <>
      {screen === 'files' && <Files report={report} changes />}
      {screen === 'history' && [record, ...(record.history || [])].map(item => <Row key={item.commit} name={'v' + item.version}>
        <code>{item.t && new Date(item.t * 1000).toLocaleDateString()} · {item.source ? 'Game + source' : 'Game only'}</code>
        <ExternalLink ctx={ctx} href={url + '/commit/' + item.commit}>{item.commit.slice(0,8)}</ExternalLink>
      </Row>)}
      {screen === 'settings' && <>
        <Row name="Repository"><ExternalLink ctx={ctx} href={url}>{name}</ExternalLink></Row>
        <Row name="Branch"><code>{record.branch}</code></Row>
        {changedBranch ? <div role="alert">The remote branch changed. Check it on GitHub before making this repository public.</div> :
          report.repo.visibility && <Action label="Change visibility" hint={report.repo.visibility} click={() => go('visibility')} icon={isPrivate ? 'lock' : 'globe'} />}
      </>}
      {screen === 'visibility' ? <>
        <Note title={'Make repository ' + target + '?'} icon={isPrivate ? 'globe' : 'lock'} tone="warning">
          <code>{name}</code>
          <p>{isPrivate ? 'Anyone will be able to see the files, earlier source code, commit history and Actions logs.' :
            'Only people with access will be able to view this repository. Discover needs public access. Existing copies and public forks will remain available.'}</p>
        </Note>
        <Actions back={returnTo} cancel="Cancel" disabled={busy} label={'Make ' + target} go={() => save({
          action: 'changeVisibility', repo: name, repoId: record.repoId, account: report.github.login, accountId: report.github.id, visibility: target
        })} />
      </> : <Actions back={back} cancel="Done" />}
    </>}
  </>
}

export function Unlink({ report, screen, go, close, save, busy, fail, refresh }) {
  const { github, unlink } = report
  const lost = report.blocking.find(item => ['REPO_GONE', 'OTHER_ACCOUNT', 'REMOTE_MOVED'].includes(item.code))
  const confirming = screen === 'unlink'
  const recheck = () => {
    go('home')
    refresh()
  }
  return <>
    <div className="cs-share-body" key={screen}>
      {confirming ? <Note title="Unlink repository?" icon="github" tone="warning"><code>{unlink.repo}</code></Note> :
        <div role="alert">{lost.message}</div>}
      {fail}
    </div>
    {fail ? <Actions back={close} cancel="Cancel" disabled={busy} label="Check again" go={recheck} /> :
      confirming ? <Actions key="confirm" back={() => go('home')} disabled={busy} label="Unlink" go={() => save({
      action: 'unlink', ...unlink, account: github.login, accountId: github.id
    })} /> : <Actions back={close} cancel="Cancel" disabled={busy} label="Unlink repository" go={() => go('unlink')} />}
  </>
}

export function PublishMenu({ ctx, report, game, submission, edit, close, alerts }) {
  const [view, setView] = useState(null)
  const record = report.published
  const { status, live, listing, number } = submission
  const pending = ['awaitingApproval','checking','inReview','publishing'].includes(status)
  const first = !number && !listing && !live && status === 'none'
  const update = live && live.commit !== record.commit
  const link = 'https://hermretro.com/discover/?game=' + record.repoId
  const shown = view === 'live' ? live : listing
  if (view && (shown || view === 'details')) return <>
    <h3 className="cs-share-section">{view === 'live' ? 'Live listing' : view === 'details' ? 'Submission details' : 'Submitted listing'}</h3>
    {view === 'details' ? <>
      <Row name="GitHub"><code>v{record.version}</code></Row>
      {live && <Row name="Live on Discover"><code>v{live.version}</code></Row>}
      <DiscoverStatus ctx={ctx} submission={submission} version={record.version} commit={record.commit} onEdit={() => edit('listing')} />
      {alerts}
    </> : <>
      <Note title={shown.title} icon="rocket"><code>{shown.genre} · v{shown.version || record.version}</code><p>{shown.description}</p></Note>
      {view === 'live' && <details><summary>Request removal</summary>
        <p>Use Report on your live listing to request removal. Your repository and existing downloads stay intact.</p>
        <ExternalLink ctx={ctx} href={link}>Open live listing</ExternalLink>
      </details>}
    </>}
    <Actions back={() => setView(null)} />
  </>
  return <>
    <Summary game={game} report={report} visibility="public" manage discover />
    <DiscoverStatus ctx={ctx} submission={submission} version={record.version} commit={record.commit} onEdit={() => edit('listing')} />
    {live && <Note title={update ? 'Update available' : 'Up to date'} icon={update ? 'cloud-upload' : 'pass'}>
      <code>GitHub v{record.version} · Discover v{live.version}</code></Note>}
    {first && <Note icon="rocket" title="Ready to create a listing"><code>{record.repo} · v{record.version}</code></Note>}
    {pending && <Action label="Edit listing" icon="edit" click={() => edit('listing')} hint="Prepare revision" />}
    {pending && listing && <Action label="View submitted listing" icon="eye" click={() => setView('submitted')} hint={'v' + record.version} />}
    {!pending && <>
      {status !== 'changesRequested' && <Action label="Edit listing" icon="edit" click={() => edit('listing')} hint={listing?.genre || live?.genre} />}
      <Action label="Screenshots" icon="file-media" click={() => edit('shots')} hint="160 × 144 PNG" />
    </>}
    {number && <Action label="Submission details" icon="history" click={() => setView('details')} hint={'#' + number} />}
    {live && <Action label="View live listing" icon="eye" click={() => setView('live')} hint={'v' + live.version} />}
    {alerts}
    <Actions back={close} cancel="Done" go={!pending ? () => edit('listing') : null} label={first ? 'Create listing' : status === 'changesRequested' ? 'Fix listing' : 'Review update'} icon="checklist" />
  </>
}
