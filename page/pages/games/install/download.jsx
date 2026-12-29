import { Codicon, Dialog, DialogContent, DialogHeader, DialogTitle, randomUuid, useEffect, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { openGameChat } from '#core/chat-insert.js'
import { RPC_GAME_INSPECT, RPC_GAME_INSTALL } from '#core/rpc.js'
import { ConflictDialog } from './conflict-dialog.js'
import { BuildDetails, PackageDetails, Ready, SOURCE } from './details.jsx'
import { Import, transferFiles } from './import.jsx'
import { jobFor, jobLabel, running, startJob, useStarted } from './use-jobs.js'

function origin(game) {
  const install = game?.install
  if (!install || install.local) return ''
  const url = install.origin || install.url
  if (!url || !install.branch) return url || ''
  const path = [install.branch, install.subdir].filter(Boolean).join('/').split('/').map(encodeURIComponent).join('/')
  return url.replace(/\.git$/, '') + '/tree/' + path
}

const holder = answer => answer?.alreadyInstalled?.find(game => game.sameSource)
const errorOf = result => result?.problems?.map(item => item.message).join(' ') || result?.error || 'Could not read the game.'

function Primary({ icon, children, ...props }) {
  return <button className="cs-share-primary" {...props}><Codicon name={icon} size={16}/>{children}</button>
}

export function DownloadDialog({ ctx, initial, close, jobs, games, onPlay, onReview }) {
  const [originTab, setOriginTab] = useState(() => {
    if (initial.drop || initial.game?.install?.local) return 'local'
    return initial.game ? 'github' : null
  })
  const local = originTab === 'local'
  const [link, setLink] = useState(() => origin(initial.game))
  const [account, setAccount] = useState(null)
  const [accounts, setAccounts] = useState(null)
  const [answer, setAnswer] = useState(null)
  const [mode, setMode] = useState('game')
  const [reading, setReading] = useState(false)
  const [progress, setProgress] = useState(null)
  const [error, setError] = useState(null)
  const [conflict, setConflict] = useState(false)
  const [starting, setStarting] = useState(false)
  const [request, setRequest] = useState(null)
  const [building, setBuilding] = useState(initial.build ? initial.game : null)
  const [approval, setApproval] = useState(null)
  const current = useRef(0)
  const ours = useStarted(ctx)
  const job = jobs[request]
  const result = job?.state === 'succeeded' && job.result?.id ? job.result : null
  const same = holder(answer)
  const existing = games.find(game => game.id === (same?.id ?? answer?.conflict?.holder.id))
  const live = Object.values(jobs).find(each => each.kind === 'install' && each.game === answer?.id && running(each))
  const busy = starting || running(job) || Boolean(request && !job && ours[request])
  const blocked = busy || Boolean(live) || (existing && running(jobFor(jobs, existing)))
  const expired = ['SOURCE_MOVED', 'PREVIEW_EXPIRED', 'CHANGED'].includes(job?.error?.code ?? error?.code)
  const matches = same && same.commit === answer.commit && (answer.local || same.ref === answer.source.ref) && same.mode === mode
  const repairing = matches && (same.repair ?? existing?.install?.repair)
  const installed = matches && !repairing
  const action = local ? 'Import' : 'Download'
  const contents = mode === 'game' ? 'game' : answer?.rom ? 'game + source' : 'source'
  const label = repairing ? 'Restore ROM' : installed ? 'Installed' : same?.mode === mode ? 'Update' : action + ' ' + contents
  const ready = result && !building
  const playable = result?.playable === true
  const title = building ? 'Allow build?' : ready ? (playable ? 'Game' : 'Source') + (local ? ' imported' : ' downloaded') : initial.game ? 'Download game' : 'Add game'

  function reset() {
    current.current++
    setReading(false)
    setProgress(null)
    setAnswer(null)
    setAccount(null)
    setAccounts(null)
    setError(null)
    setRequest(null)
    onReview(null)
  }

  async function preview({ selection, access = null, build, chooseAccount = false } = {}) {
    reset()
    const token = current.current
    const active = () => token === current.current
    setReading(true)
    setAccount(access)
    try {
      if (chooseAccount) {
        const result = await callStudioOnly(RPC_GAME_INSPECT, { action: 'accounts' })
        if (!active()) return
        if (result?.accounts?.length) setAccounts(result.accounts)
        else setError({ message: result?.error || 'No signed-in GitHub accounts found.', code: 'GITHUB_ACCESS' })
        return
      }
      const params = build ? { action: 'buildPreview', id: build.id } : { previewLink: link.trim(), ...(access ? { account: access } : {}) }
      const found = selection ? await transferFiles(selection, randomUuid(), active, setProgress) : await callStudioOnly(RPC_GAME_INSPECT, params, 660_000)
      if (!active()) return
      if (!found?.ok) {
        const reload = params.previewLink && params.previewLink.length <= 2048 && found?.code === 'BAD_PARAMS'
        setError({ message: reload ? 'Reload HermRetro to preview this game.' : errorOf(found), code: found?.code })
      } else if (build) {
        setApproval(found.approval)
      } else {
        const match = holder(found)
        const addSource = initial.source && match && match.id === initial.game.id && !found.local
        const preferred = addSource ? SOURCE : match?.mode ?? SOURCE
        setMode(found.modes[preferred]?.ok ? preferred : found.modes.game?.ok ? 'game' : SOURCE)
        setAnswer(found)
        onReview(found.id)
      }
    } catch (failure) {
      if (active()) setError({ message: selection ? failure.message : studioError(failure, 'read game links') })
    } finally {
      if (active()) setReading(false)
    }
  }

  useEffect(() => {
    if (initial.build) void preview({ build: initial.game })
    else if (initial.drop) void preview({ selection: initial.drop() })
    else if (link) void preview()
    return () => { current.current++ }
  }, [])

  useEffect(() => {
    if (job?.state === 'needsChoice' || (job?.state === 'succeeded' && (!result || building))) close()
  }, [job?.state])

  async function start(choice) {
    if (busy) return
    if (!building && answer.conflict && !choice) {
      setConflict(true)
      return
    }
    setConflict(false)
    setStarting(true)
    setError(null)
    const params = building ? { action: 'build', id: building.id, approval } : {
      reviewedSource: answer.source, commit: answer.commit, mode, title: answer.title, identity: answer.id,
      ...(same ? { holder: same.id, reviewedMode: true } : {}),
      ...(choice ? { conflict: choice } : {})
    }
    const started = await startJob(ctx, RPC_GAME_INSTALL, params)
    setStarting(false)
    if (started.error) setError({ message: started.error })
    else setRequest(started.job?.id ?? started.requestId)
  }

  async function cancel() {
    if (!busy || building) return close()
    if (!running(job)) return
    try {
      const response = await callStudioOnly(RPC_GAME_INSTALL, { action: 'cancel', requestId: job.id, game: job.game })
      if (response?.ok) close()
      else setError({ message: errorOf(response) })
    } catch (failure) {
      setError({ message: studioError(failure, 'cancel download') })
    }
  }

  function tab(next) {
    reset()
    setOriginTab(next)
  }

  function change(value) {
    reset()
    setLink(value)
  }

  function finish() {
    close()
    if (playable) onPlay(result.id)
    else openGameChat(ctx, { id: result.id, source: true })
  }

  function build() {
    const game = games.find(item => item.id === result.id) ?? { ...answer, id: result.id }
    setBuilding(game)
    void preview({ build: game })
  }

  const issue = error?.message || job?.error?.error
  const ssh = /^(ssh:\/\/|[^/]+@)/.test(link.trim())
  const waiting = reading && progress !== null && progress < 100 ? 'Importing ' + progress + '%' : 'Reading…'
  return <Dialog open onOpenChange={open => { if (!open) close() }}>
    <DialogContent className="cs-share-modal cs-share cs-download" bodyClassName="cs-share-inner" overlayClassName="cs-share-modal cs-share-overlay"
      onCloseAutoFocus={event => {
        if (!initial.opener?.isConnected) return
        event.preventDefault()
        initial.opener.focus()
      }}>
      <DialogHeader className="cs-share-header">
        <DialogTitle className="cs-share-heading">{title}</DialogTitle>
      </DialogHeader>
      <div className="cs-share-body">
        {!ready && !building && <div className="dl-sources">
          <button disabled={busy} aria-pressed={local} onClick={() => tab('local')}><Codicon name="folder-opened" size={16}/>Import from computer</button>
          <button disabled={busy} aria-pressed={originTab === 'github'} onClick={() => tab('github')}><Codicon name="github" size={16}/>Download from GitHub</button>
        </div>}
        {building ? approval ? <BuildDetails game={building} approval={approval}/> : null :
          ready ? <Ready answer={answer} mode={mode} result={result}/> :
          answer ? <PackageDetails answer={answer} mode={mode} setMode={setMode} edit={reset} account={account} busy={busy}/> :
          originTab !== 'github' ? reading ? null : <Import compact={!originTab} select={selection => {
            setOriginTab('local')
            void preview({ selection })
          }}/> :
          <div className="dl-link-entry">
            <h3>Game link</h3>
            <div className="dl-origin">
              <Codicon name="link" size={15}/>
              <input aria-label="Game link" placeholder="https://github.com/owner/game" spellCheck={false} value={link}
                onChange={event => change(event.target.value)}
                onKeyDown={event => { if (event.key === 'Enter' && link.trim() && !reading) void preview() }}/>
              {link ? <button aria-label="Clear link" onClick={() => change('')}><Codicon name="close" size={15}/></button> : null}
            </div>
            <div className="dl-yes dl-access"><Codicon name="shield" size={15}/>{ssh ? 'SSH' : account ? '@' + account : 'No GitHub account access'}</div>
            {accounts ? <div className="cs-share-row"><span>GitHub account</span><div className="dl-buttons">
              {accounts.map(login => <button key={login} className="dl-browse" onClick={() => preview({ access: login })}>@{login}</button>)}
            </div></div> : null}
          </div>}
        {reading && (local || building) ? <p role="status">{waiting}</p> : null}
        {live && !busy ? <p role="status">{jobLabel(live)}</p> : null}
        {issue ? <p role="alert">{issue}</p> : null}
      </div>
      <div className="cs-share-actions">
        <button disabled={busy && !running(job)} onClick={cancel}>{ready ? 'Done' : building ? busy ? 'Close' : 'Not now' : 'Cancel'}</button>
        {busy && !building ? <button onClick={close}>Hide</button> : null}
        {building ? <Primary icon="tools" disabled={!approval || busy} onClick={() => start()}>{busy ? 'Building…' : 'Allow build'}</Primary> :
          ready ? <div className="dl-buttons">
            {!playable ? <button onClick={build}><Codicon name="tools" size={15}/>Build ROM</button> : null}
            <Primary icon={playable ? 'play' : 'folder-opened'} onClick={finish}>{playable ? 'Play' : 'Open project'}</Primary>
          </div> :
          expired ? <Primary icon="refresh" onClick={() => local ? reset() : preview()}>{local ? 'Choose again' : 'Preview again'}</Primary> :
          answer ? <Primary icon="cloud-download" disabled={blocked || installed || !answer.modes[mode]?.ok} onClick={() => start()}>
            {busy ? jobLabel(job) : label}
          </Primary> :
          originTab === 'github' ? <div className="dl-buttons">
            {error?.code === 'GITHUB_ACCESS' ? <button onClick={() => preview({ chooseAccount: true })}>Use GitHub account</button> : null}
            <Primary icon="arrow-right" disabled={reading || !link.trim()} onClick={() => preview()}>{reading ? waiting : 'Preview'}</Primary>
          </div> : null}
      </div>
      {answer?.conflict ? <ConflictDialog conflict={answer.conflict} mode={conflict ? mode : null} onChoose={start}
        onClose={() => setConflict(false)} onChanged={() => setError({ code: 'CHANGED', message: 'The game changed since preview.' })}/> : null}
    </DialogContent>
  </Dialog>
}
