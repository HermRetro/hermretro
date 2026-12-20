import { Button, Codicon, Dialog, DialogContent, DialogHeader, DialogTitle, useEffect, useQuery, useQueryClient, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { useGameImage } from '#areas/games/index.js'
import { ID } from '#core/ids.js'
import { RPC_GAME_CONTRIBUTIONS, RPC_GAME_INSPECT, RPC_GAME_SHARE_SETUP } from '#core/rpc.js'
import { ExternalLink, revealOrCopy } from '#shared/ui/links.js'
import { GithubSetup, running, startJob, useJobs, useStarted } from '#pages/games/index.js'

const attention = p => p.conflict || p.review === 'changes' || p.checks === 'failed'
const date = value => new Date(value).toLocaleString()
const count = (n, label) => n + ' ' + label + (n === 1 ? '' : 's')
const labels = { pr: 'Open pull request', patch: 'Export patch', build: 'Allow build', recover: 'Resume submission', retire: 'Stop local recovery', adopt: 'Use GitHub revision', sync: 'Update game' }

function Files({ files = [], commits }) {
  const total = field => files.reduce((n, f) => n + (f[field] || 0), 0)
  if (!files.length) return null
  return <details className="cs-pr-files">
    <summary>{commits ? count(commits, 'commit') + ' · ' : ''}{count(files.length, 'file')}
      {files.some(f => f.added || f.removed) ? <>　<b>+{total('added')}</b> <i>−{total('removed')}</i></> : null}
    </summary>
    {files.map(f => <div key={f.path}>{f.path} · {f.change} {f.added != null ? '+' + f.added + ' −' + f.removed : ''}</div>)}
  </details>
}

function PullCard({ ctx, game, pull: p }) {
  const image = useGameImage(game, true)
  const merged = p.state === 'merged'
  return <article className="cs-pr-card" data-state={p.state}>
    <div className="cs-pr-row">
      {image?.thumb ? <img alt="" src={image.thumb} /> : null}
      <div className="cs-pr-info">
        <div className="cs-pr-line"><Codicon name={merged ? 'git-merge' : 'git-pull-request'} size={14} />
          Pull request #{p.number} <span className="cs-pr-chip">{merged ? 'Merged' : p.state === 'closed' ? 'Closed' : 'Open'}</span>
        </div>
        <ExternalLink ctx={ctx} href={'https://github.com/' + p.repo + '/pull/' + p.number}>{p.title}</ExternalLink>
        <code>{p.repo} → {p.base}</code>
        {p.closedAt ? <time>{date(p.mergedAt || p.closedAt)}</time> : null}
      </div>
    </div>
    <div className="cs-pr-foot">
      <Files files={p.files} commits={p.commits} />
      {p.tested && (!p.remoteHead || p.head === p.remoteHead) ? <span>✓ Local build passed</span> : null}
      {p.state === 'open' ? <>
        {p.conflict ? <strong>Conflicts</strong> : null}
        {p.review === 'approved' ? 'Approved' : p.review === 'changes' ? <strong>Changes requested</strong> : null}
        {p.checks ? <span>Checks {p.checks}</span> : null}
        {p.error ? <strong>Reconnecting…</strong> : null}
      </> : p.state === 'closed' && p.error ? <strong>{p.error}</strong> : null}
    </div>
    {p.feedback?.length ? <details><summary>Feedback ({p.feedback.length})</summary>
      {p.feedback.map(note => <p key={note.id}><b>@{note.author}</b> {note.path} {note.text || note.state}</p>)}
    </details> : null}
  </article>
}

function Review({ draft, act, waiting }) {
  const plan = draft.summary
  const dest = plan.destination
  const approval = plan.approval
  return <section className="cs-pr-card">
    <h3>{plan.title}</h3>
    {plan.kind === 'pr' ? <code>{dest.number ? 'Commit to #' + dest.number : 'New pull request'} · {dest.subdir || '/'}</code> : null}
    {dest?.repo ? <>
      <code>@{dest.login} · {dest.private ? 'Private' : 'Public'} · {dest.repo} → {dest.base}{dest.tip ? ' · ' + dest.tip.slice(0, 10) : ''}</code>
      {dest.fork ? <code>{dest.forkId ? 'Branch in ' : 'Create fork '}{dest.fork}{dest.branch ? ' · ' + dest.branch : ''}</code> : null}
    </> : null}
    {approval ? <code>{approval.origin} · {approval.commit.slice(0, 12)} · {approval.kind}</code> : null}
    {dest?.path ? <code>{dest.path}</code> : null}
    {plan.kind === 'adopt' ? <code>#{plan.number} · {plan.previous.slice(0, 12)} → {plan.head.slice(0, 12)}</code> : null}
    {plan.commit ? <code>{plan.commit.slice(0, 12)}</code> : null}
    {plan.body ? <div className="cs-pr-text">{plan.body.split('\n').map((line,i) => line.startsWith('## ')
      ? <h4 key={i}>{line.slice(3)}</h4> : line ? <div key={i}>{line}</div> : null)}</div> : null}
    <Files files={plan.files} />
    {plan.preserved?.length ? <details><summary>Keeping {count(plan.preserved.length, 'local file')}</summary>{plan.preserved.join(', ')}</details> : null}
    {plan.warnings?.map((w, i) => <strong key={i}>{w.message}</strong>)}
    {draft.tested ? <b>✓ Local build passed</b> : null}
    <div className="cs-pr-foot">
      <Button size="sm" disabled={waiting} variant="ghost" onClick={() => void act('dismiss')}>Cancel</Button>
      {plan.kind === 'pr' && !draft.tested ? <Button size="sm" variant="outline" disabled={waiting} onClick={() => void act('test')}>Test build</Button> : null}
      <Button size="sm" disabled={waiting} onClick={() => void act('confirm')}>
        {plan.kind === 'pr' && dest.number ? 'Update #' + dest.number : labels[plan.kind]}
      </Button>
    </div>
  </section>
}

function Connect({ ctx, act }) {
  const setup = useQuery({
    queryKey: [ID, 'contributionSetup'],
    queryFn: () => callStudioOnly(RPC_GAME_SHARE_SETUP, { action: 'status' }),
    refetchOnMount: 'always'
  })
  async function checkLogin() {
    const result = await setup.refetch()
    if (!result.isError && result.data?.ok && result.data.accounts?.length) await act('connected')
  }
  if (setup.isError || setup.data?.error) return <p role="alert">{setup.data?.error || 'Could not check GitHub.'}</p>
  if (!setup.data) return null
  return <section className="cs-pr-card">
    {setup.data.accounts?.length ? <code>{setup.data.accounts.join(' · ')}</code> : null}
    <GithubSetup ctx={ctx} setup={{ ...setup.data, git: true }} install={act} refresh={checkLogin} />
    <Button size="sm" variant="ghost" onClick={() => void act('connected')}>Done</Button>
  </section>
}

function Comparison({ game, local }) {
  // Only explicit clicks use an account. Query retries and reconnects stay anonymous.
  const [accounts, setAccounts] = useState([])
  const [reply, setReply] = useState(null)
  const [pending, setPending] = useState(false)
  const result = reply || local.data
  const error = result?.ok ? result.comparisonError : result?.error || (local.isError ? 'Comparison unavailable' : null)

  async function compare(account) {
    setPending(true)
    try {
      if (account) {
        setReply(await callStudioOnly(RPC_GAME_CONTRIBUTIONS, { id: game.id, local: true, account }))
      } else {
        const response = await callStudioOnly(RPC_GAME_INSPECT, { action: 'accounts' })
        if (response?.accounts?.length) setAccounts(response.accounts)
        else setReply({ error: response?.error || 'No signed-in GitHub accounts found.' })
      }
    } catch (reason) {
      setReply({ error: studioError(reason, 'compare game files') })
    } finally {
      setPending(false)
    }
  }

  if (error) return <>
    <strong>{error}</strong>
    {local.data?.comparisonCode === 'GITHUB_ACCESS' ? <div className="cs-pr-line">
      {accounts.length ? accounts.map(login =>
        <Button key={login} size="sm" variant="ghost" disabled={pending} onClick={() => void compare(login)}>@{login}</Button>
      ) : <Button size="sm" variant="ghost" disabled={pending} onClick={() => void compare()}>Use GitHub account</Button>}
    </div> : null}
  </>
  return result?.files?.length ? <details><summary>On this computer ({result.files.length})</summary>{result.files.map(p => <code key={p}>{p}</code>)}</details> : null
}

function Contributions({ ctx, game, data, refresh, unread, busy, modal = false, local }) {
  const jobs = useJobs(ctx, 'contributions', [game])
  const started = useStarted(ctx)
  const [request, setRequest] = useState(() => Object.keys(started || {}).find(id =>
    started[id].params.id === game.id && [RPC_GAME_CONTRIBUTIONS, RPC_GAME_SHARE_SETUP].includes(started[id].method)))
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const job = jobs[request]
  const waiting = sending || Boolean(request && (!job || running(job)))
  useEffect(() => {
    if (!request || running(job) || (!job && started?.[request])) return
    if (!job) setError('Connection interrupted. Check the latest status.')
    if (job?.state === 'failed') setError(job.error?.error || 'Try again.')
    setRequest(null)
    refresh()
  }, [request, job, started])

  async function act(action) {
    setSending(true)
    setError('')
    try {
      if (['confirm', 'test', 'refresh', 'installCli'].includes(action)) {
        const setup = action === 'installCli'
        const reply = await startJob(ctx, setup ? RPC_GAME_SHARE_SETUP : RPC_GAME_CONTRIBUTIONS,
          setup ? { action, id: game.id } : { action, id: game.id, review: data.draft?.key })
        if (reply.error) setError(reply.error)
        else setRequest(reply.job?.id || reply.requestId)
      } else {
        const reply = await callStudioOnly(RPC_GAME_CONTRIBUTIONS, { action, id: game.id, review: data.draft?.key, event: data.events.at(-1)?.id })
        if (!reply?.ok) setError(reply?.error || 'Try again.')
        refresh()
      }
    } catch (reason) {
      setError(studioError(reason, 'update contributions'))
    } finally {
      setSending(false)
    }
  }

  const open = data.pulls.filter(p => p.state === 'open')
  const merged = data.pulls.filter(p => p.state === 'merged').sort((a,b) => String(b.mergedAt).localeCompare(String(a.mergedAt)))
  const closed = data.pulls.filter(p => p.state === 'closed')
  const card = p => <PullCard key={p.number} ctx={ctx} game={game} pull={p} />
  const status = <>
    {waiting ? <span role="status">Working…</span> : null}
    {error ? <p role="alert" className="cs-error">{error}</p> : null}
  </>
  if (!modal) {
    const news = unread.filter(e => open.some(p => p.number === e.number) && (e.kind !== 'offline' || data.error))
    const sent = news.filter(e => ['opened', 'updated'].includes(e.kind)).at(-1)
    const notes = news.filter(e => !['opened','updated','retired','adopted'].includes(e.kind))
    const results = unread.filter(e => ['synced', 'patch', 'build', 'retired', 'adopted'].includes(e.kind))
    const active = sent && open.find(p => p.number === sent.number)
    if (!waiting && !error && !data.draft && !data.setup && !data.pending && !active && !notes.length && !results.length) return null
    return <div className="cs-pr cs-b-her" aria-live="polite">
      {status}
      {active ? card(active) : null}
      {notes.slice(-4).map(e => <div key={e.id} className="cs-pr-news"><b>#{e.number}</b> {e.text}</div>)}
      {results.map(e => e.kind === 'patch'
        ? <Button key={e.id} variant="link" size="sm" onClick={() => void revealOrCopy(ctx, e.text, 'Patch path copied.')}>Show patch in folder</Button>
        : <span key={e.id}>{e.text}</span>)}
      {unread.length && (news.length || results.length) ? <Button size="inline" variant="link" disabled={waiting} onClick={() => void act('ack')}>Mark read</Button> : null}
      {data.pending && !waiting && !data.draft ? <strong role="status">
        {data.awaitingConfirmation ? 'Awaiting GitHub confirmation' : 'Submission interrupted'} · {data.pending}
      </strong> : null}
      {data.setup && !waiting ? <Connect ctx={ctx} act={act} /> : null}
      {data.draft ? <Review draft={data.draft} act={act} waiting={waiting || busy} /> : null}
    </div>
  }
  return <div className="cs-pr cs-share-body">
    {!data.pulls.length && !local.data?.files?.length ? <h3>No pull requests</h3> : null}
    {status}
    {!open.length && closed.length ? <Button size="sm" variant="ghost" disabled={waiting} onClick={() => void act('refresh')}>Refresh</Button> : null}
    {data.error ? <strong>{data.error}</strong> : null}
    {open.length ? <>
      <div className="cs-pr-line"><Codicon name="eye" size={14} />
        {data.paused ? 'Paused' : data.error ? 'Reconnecting…' : 'Watching'}
        {data.checked ? ' · ' + date(data.checked * 1000) : null}
        <Button size="sm" variant="ghost" disabled={waiting} onClick={() => void act(data.paused ? 'resume' : 'pause')}>{data.paused ? 'Resume' : 'Pause'}</Button>
        <Button size="sm" variant="ghost" disabled={waiting} onClick={() => void act('refresh')}>Refresh</Button>
      </div>
      <h3>Open ({open.length})</h3>
      {open.map(card)}
    </> : null}
    <Comparison key={local.dataUpdatedAt} game={game} local={local} />
    {data.patch ? <Button size="sm" variant="link" onClick={() => void revealOrCopy(ctx, data.patch.path, 'Patch path copied.')}>Show patch in folder</Button> : null}
    {merged.length ? <details key="merged"><summary>History ({merged.length})</summary>{merged.map(card)}</details> : null}
    {closed.length ? <details key="closed"><summary>Closed ({closed.length})</summary>{closed.map(card)}</details> : null}
  </div>
}

export function contributionsActive(data, modal = false) {
  if (modal) return true
  if (!data?.ok) return false
  return Boolean(data.draft || data.pending || data.setup || data.pulls?.some(p => p.state === 'open'))
}

export function useContributions(ctx, game, stored, busy) {
  const client = useQueryClient()
  const refresh = () => {
    void client.invalidateQueries({ queryKey: [ID, 'contributions', game.id] })
    void client.invalidateQueries({ queryKey: [ID, 'contributionFiles', game.id] })
    void client.invalidateQueries({ queryKey: [ID, 'contributionSetup'] })
  }
  const enabled = Boolean(game?.id && (game.install?.mode === 'game+source' || game.imported && game.source))
  const [shown, setShown] = useState(null)
  const modal = enabled && shown === game.id
  const query = useQuery({
    queryKey: [ID, 'contributions', game?.id, stored],
    queryFn: () => callStudioOnly(RPC_GAME_CONTRIBUTIONS, { id: game.id }),
    enabled,
    refetchOnMount: 'always',
    refetchInterval: enabled ? arg => {
      const current = arg?.state ? arg.state.data : arg
      return contributionsActive(current, modal || busy) ? 5000 : false
    } : false
  })
  const local = useQuery({
    queryKey: [ID, 'contributionFiles', game?.id, stored],
    queryFn: () => callStudioOnly(RPC_GAME_CONTRIBUTIONS, { id: game.id, local: true }),
    enabled: modal, refetchOnMount: 'always', refetchOnWindowFocus: false
  })
  const prev = useRef({ key: `${game?.id ?? ''}:${stored ?? ''}`, busy })
  useEffect(() => {
    const key = `${game?.id ?? ''}:${stored ?? ''}`
    if (enabled && prev.current.key === key && prev.current.busy && !busy) refresh()
    prev.current = { key, busy }
  }, [game?.id, stored, busy, enabled])
  const data = query.data
  if (!enabled || !data?.ok) return {}
  const open = data.pulls.filter(p => p.state === 'open')
  const unread = data.events.slice(data.events.findIndex(e => e.id === data.ack) + 1)
  const notice = unread.some(e => e.kind === 'comment' && open.some(p => p.number === e.number))
  const props = { game, ctx, data, unread, busy: busy || data.draft?.session && data.draft.session !== stored, refresh }
  const key = game.id + ':' + stored
  return {
    header: game.install ? <>
      <Button size="sm" variant="ghost" onClick={() => setShown(game.id)} aria-label="Contributions">
        <Codicon name="git-pull-request" size={14} />{open.length ? open.length + ' open' : data.pulls.some(p => p.state === 'merged') ? 'History' : 'Contributions'}
        {notice || open.some(attention) || data.error ? <span className="cs-pr-dot" /> : null}
      </Button>
      <Dialog open={modal} onOpenChange={value => setShown(value ? game.id : null)}>
        {modal ? <DialogContent className="cs-share-modal cs-share" bodyClassName="cs-share-inner" overlayClassName="cs-share-modal cs-share-overlay">
          <DialogHeader className="cs-share-header"><DialogTitle className="cs-share-heading">Contributions</DialogTitle></DialogHeader>
          <Contributions key={key} {...props} modal local={local} />
        </DialogContent> : null}
      </Dialog>
    </> : null,
    inline: <Contributions key={key} {...props} />
  }
}
