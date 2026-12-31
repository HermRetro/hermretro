import { Codicon, useMemo, useState } from '#sdk'
import { moveFocus } from '#shared/ui/arrow-keys.js'
import { useBatch } from './share-list.jsx'
import { ShareCartridge } from './share-transfer.jsx'

export function Choices({ label, choices, value, change }) {
  return <div className="cs-share-options" role="group" aria-label={label}
    onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) moveFocus(event, event.currentTarget, 'button')
    }}>
    {choices.map(([key, text, icon]) => <button type="button" key={key} aria-pressed={key === value} onClick={() => key !== value && change(key)}>
      {icon ? <Codicon name={icon} size={14} /> : null}{text}
    </button>)}
  </div>
}

export function Row({ name, children, focus }) {
  return <div className="cs-share-row" {...focus}><span>{name}</span>{children}</div>
}

export function Action({ icon, label, hint, click }) {
  return <button type="button" className="cs-share-menu" onClick={click}>
    <Codicon name={icon} size={17} /><b>{label}</b><code>{hint}</code><Codicon name="chevron-right" size={14} />
  </button>
}

export function Note({ icon, title, children, tone }) {
  return <div className="cs-share-note" data-tone={tone}>
    <Codicon name={icon} size={20} /><div><h3>{title}</h3>{children}</div>
  </div>
}

export function Actions({ back, cancel = 'Back', go, label, icon, disabled, children }) {
  return <div className="cs-share-actions">
    <button type="button" onClick={back}>{cancel}</button>
    {children}
    {go && <button type="button" className="cs-share-primary" disabled={disabled} onClick={go}>
      {icon && <Codicon name={icon} size={15} />}{label}
    </button>}
  </div>
}

export function Introduction({ publish, accept, close }) {
  const sections = publish ? [
    ['globe', 'A public listing', 'Players can find your game on HermRetro Discover, see your GitHub account and download the game.'],
    ['github', 'Your GitHub repository', 'Your listing and screenshots go into a new public version. HermRetro submits it to Discover for review.'],
    ['checklist', 'Review before publishing', 'Confirm you have the rights to share the game and artwork. You’ll preview the listing before submitting.']
  ] : [
    ['device-desktop', 'Your GitHub account', 'HermRetro creates a repository under the GitHub account you choose. Future uploads update that repository.'],
    ['globe', 'Public or private', 'Anyone can view a public repository and its history. A private repository is limited to people with access. Discover requires a public repository.'],
    ['checklist', 'Review before uploading', 'I Accept opens the form. You’ll review the account, visibility and files before you confirm the upload.']
  ]
  return <>
    <div className="cs-share-body">
      <div className="cs-share-hero"><Codicon name={publish ? 'rocket' : 'github'} size={32} /><h3>{publish ? 'Before you publish' : 'Before you upload'}</h3></div>
      {sections.map(([icon, title, text]) => <div key={title} className="cs-share-intro">
        <Codicon name={icon} size={18} /><div><h3>{title}</h3>{text}</div>
      </div>)}
    </div>
    <Actions back={close} cancel="Cancel" go={accept} label="I Accept" icon="check" />
  </>
}

function size(bytes) {
  return bytes < 1024 ? bytes + ' B' : bytes < 1048576 ? Math.ceil(bytes / 1024) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB'
}

export const repoName = report => report.repo.fullName || report.published.repo

export function Summary({ game, report, visibility, manage, discover }) {
  const files = report?.manifest
  const record = manage && report?.published
  const privateRepo = visibility === 'private'
  const total = useMemo(() => files?.reduce((sum, file) => sum + file.size, 0), [files])
  const info = record ? ['v' + record.version, record.source ? 'Game + source' : 'Game only'] : [
    report?.version && 'v' + report.version, files && files.length + (files.length === 1 ? ' file' : ' files'),
    files && size(total), report?.mode === 'web' && 'Web game'
  ]
  return <div className={'cs-share-game' + (record ? ' cs-share-hero' : '')}>
    <ShareCartridge game={game} />
    <div className="cs-share-title"><h3>{report?.card?.title || game.displayTitle || game.title}</h3>
      {record && <div><code>{discover ? 'HermRetro Discover · @' + report.github.login : repoName(report)}</code></div>}
      <code>{info.filter(Boolean).join(' · ')}</code>
    </div>
    {visibility === 'local' ? <strong className="cs-share-ok"><Codicon name="device-desktop" size={14} />This computer</strong> :
      visibility === 'public' || privateRepo ? <strong data-tone={privateRepo ? 'warning' : undefined}><Codicon name={privateRepo ? 'lock' : 'globe'} size={14} />
        {privateRepo ? 'Private' : 'Public'} repository</strong> :
        <strong><Codicon name="github" size={14} />Visibility unknown</strong>}
  </div>
}

export function Files({ report, changes = false }) {
  const edited = useMemo(() => new Set(report?.changed), [report?.changed])
  const added = useMemo(() => new Set(report?.added), [report?.added])
  const files = useMemo(() => {
    const all = report?.manifest || []
    return changes ? all.filter(file => edited.has(file.path)) : all
  }, [changes, edited, report?.manifest])
  const removed = report?.removed || []
  const { limit, row, more } = useBatch(files.length + removed.length)
  return <div className="cs-share-details">
    {files.slice(0, limit).map((file, i) => <Row key={file.path} name={file.path} focus={row(i)}>
      <code>{added.has(file.path) ? 'Added · ' : edited.has(file.path) ? 'Modified · ' : ''}{size(file.size)}</code>
    </Row>)}
    {removed.slice(0, Math.max(0, limit - files.length)).map((name, i) => <Row key={name} name={name} focus={row(i + files.length)}><code>Removed</code></Row>)}
    {more}
  </div>
}

export function FileReview({ report, findings, checks, confirmed }) {
  const [open, setOpen] = useState(false)
  const files = report?.manifest
  const errors = findings.errors.length
  const count = findings.warnings.length
  return <>
    <div className="cs-share-review">
      {files && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Codicon name="file" size={14} />Review files ({files.length})
      </button>}
      {!!findings.count && <button type="button" className="cs-share-warn" onClick={checks}>
        <Codicon name="warning" size={14} />
        {[errors && errors + (errors === 1 ? ' error' : ' errors'), count && count + (count === 1 ? ' warning' : ' warnings')].filter(Boolean).join(' · ')}
      </button>}
      {!findings.count && confirmed && <button type="button" onClick={checks}><Codicon name="checklist" size={14} />Checks</button>}
    </div>
    {open && <Files report={report} />}
  </>
}

export function AvailableName({ report, draft, change }) {
  const name = report?.availableName
  if (!name || !report.blocking?.some(item => item.code === 'EXISTS')) return null
  return <div className="cs-share-review"><button type="button" onClick={() => change('availableName', name)}>
    Use {name}{draft.format === 'zip' && '.zip'}
  </button></div>
}

export function ShareForm({ report, draft, accounts, change, browse, sourceLabel, github, visibility, confirmed }) {
  const record = report?.published
  const login = report?.github?.login
  const mode = draft.mode
  const folder = draft.destination ?? report?.destination ?? ''
  const name = draft.name ?? report?.name ?? ''
  const repo = draft.repo ?? report?.repo?.name?.split('/').pop() ?? ''
  const preview = folder && name ? folder.replace(/\/$/, '') + '/' + name + (draft.format === 'zip' && !name.toLowerCase().endsWith('.zip') ? '.zip' : '') : ''
  const path = report?.review && report.path || preview
  const field = (label, key, initial, options) => {
    const value = confirmed ? initial : draft[key] ?? initial ?? ''
    const required = key === 'changes'
    return <Row name={label + (required && !confirmed ? ' *' : '')}>
      {confirmed ? <code>{value}</code> : options ?
        <select aria-label={label} value={value} onChange={e => change(key, e.target.value)}>
          {options.map(item => <option key={item} value={item}>{item}</option>)}
        </select> :
        <input aria-label={label} value={value} required={required} maxLength={required ? 300 : undefined} onChange={e => change(key, e.target.value)} />}
    </Row>
  }
  const modes = [['source', sourceLabel], ['game', 'Game only']]
  if (!github && (report?.webSupported || mode === 'web')) modes.push(['web', 'Web game'])
  const contents = <Row name="Contents">{confirmed ? <strong>{mode === 'source' ? sourceLabel : 'Game only'}</strong> :
    <Choices label="Contents" value={mode} change={value => change('mode', value)} choices={modes} />}</Row>
  if (!github) return <>
    <div className="cs-share-grid cs-share-export">
      {contents}
      <Row name="Format"><Choices label="Format" value={draft.format} change={value => change('format', value)} choices={[[ 'folder','Folder','folder'],['zip','ZIP','file-zip']]} /></Row>
    </div>
    <div className="cs-share-grid single">
      <Row name="Save in"><div className="cs-share-path">
        <input aria-label="Destination" value={folder} onChange={e => change('destination', e.target.value)} />
        {browse && <button type="button" onClick={browse}><Codicon name="folder" size={14} />Browse</button>}
      </div></Row>
      {field('File name','name',name)}
      <AvailableName {...{ report, draft, change }} />
    </div>
    {path && <Note title="Export path" icon="desktop-download"><code>{path}</code><br /><code>{mode === 'web' ? report?.entryPoint || (report?.review && 'index.html') : report?.manifest && (report.rom || 'ROM not included')}</code></Note>}
  </>
  return <>
    <div className="cs-share-grid">
      {accounts.length > 1 && !confirmed ? field('Account','account',login,accounts) : <Row name="Account"><code>@{login}</code></Row>}
      {record || confirmed ? <Row name="Repository"><code>{report.repo.name}</code></Row> : field('Repository','repo',repo)}
      {record || confirmed ? <Row name="Visibility"><code>{visibility || 'Unknown'}</code></Row> :
        <Row name="Visibility"><Choices label="Visibility" choices={[[ 'public','Public','globe'],['private','Private','lock']]} value={visibility} change={v => change('visibility',v)} /></Row>}
      {contents}
      {field('License','license',report.licence,report.licenses)}
      {field('Copyright holder','copyright',report.copyright)}
      {record && !confirmed && field('Version bump','bump','patch',['patch','minor','major'])}
      {record && <Row name="Version"><code>v{record.version} → v{report.version}</code></Row>}
    </div>
    <div className="cs-share-grid single">
      {confirmed && report.repo.description && <Row name="Description"><code>{report.repo.description}</code></Row>}
      {field('Release notes','changes',report.changes)}
    </div>
    <Note icon={visibility === 'private' ? 'lock' : 'github'} title={record ? 'Update repository' : report.repo.state === 'missing' ? 'New repository' : 'Repository'} tone={visibility === 'private' ? 'warning' : undefined}>
      <code>github.com/{record || confirmed ? report.repo.name : login + '/' + repo}</code>
    </Note>
  </>
}
