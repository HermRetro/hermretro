import { Codicon, useState } from '#sdk'

import { useBatch } from './share-list.jsx'

const labels = {
  CARD: 'Incomplete game details', HOME_PATH: 'Local folder path found', README_LINK: 'Broken README link',
  UNUSED_ASSET: 'Unused asset', SECRET: 'Possible secret', ROM_OMITTED: 'ROM omitted', NO_ROM: 'No game build',
  ROM_OLD: 'Outdated game build', ROM_UNFIT: 'Invalid game build', NO_README: 'Missing README',
  PUBLIC_HISTORY: 'Source in version history', REPO_PRIVATE: 'Private repository', NO_SOURCE: 'Missing source',
  LICENSE_CONFLICT: 'License conflict', PLUGIN_CODE: 'Plugin code included', EXISTS: 'Name already taken'
}

// Status still uses the previous release's name. A new upload records the
// canonical name before submission, and rechecks this same destination on confirm.
function reviewedRename(report) {
  const record = report?.published
  const repo = report?.repo
  return report?.review && report.listingChecked && record?.repoId && record.branch && record.commit &&
    repo?.visibility === 'public' && repo.id === record.repoId && repo.branch === record.branch &&
    repo.old === record.commit && repo.fullName && repo.fullName === repo.name && repo.name !== record.repo
}

export function issues(report, local, submission, editing) {
  const checks = local?.checks || []
  const errors = [...(report?.blocking || []), ...checks.filter(item => item.status === 'failed')]
  const warnings = [...(report?.warnings || []), ...checks.filter(item => item.status === 'warning')]
  if (local?.error) errors.push({ name: 'Game check', message: local.error })
  if (submission?.error && (!submission.failed || submission.failed === 'discoverStatus')) {
    if (submission.renamed && reviewedRename(report)) {
      warnings.push({ name: 'Repository renamed', message: 'This upload will use ' + report.repo.name + '.' })
    } else errors.push({ name: 'Discover status unavailable', message: submission.error })
  }
  if (submission?.status === 'failed') {
    // Failure of the last submission must not prevent a corrected version.
    const target = editing ? warnings : errors
    target.push({ name: 'Previous Discover verification', message: submission.feedback || 'Check the submission on GitHub.' })
  }
  const passed = checks.filter(item => item.status === 'passed').map(item => item.name)
  if (report?.manifest?.length) {
    passed.push('File manifest')
    if ((report.rom || report.entryPoint) && !errors.some(item => item.code?.startsWith('ROM_'))) passed.push('Game build')
    if (report.github?.signedIn) passed.push('GitHub sign-in')
    if (report.review) passed.push('Destination')
  }
  const seen = new Set()
  function unique(item) {
    const key = JSON.stringify([item.code, item.name, item.path, item.line, item.message, item.files, item.status, item.retryAfter])
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }
  return { errors: errors.filter(unique), warnings: warnings.filter(unique), passed, count: seen.size }
}

function Finding({ item, icon, focus }) {
  const [show, setShow] = useState(false)
  const title = item.name || labels[item.code] || item.code?.replaceAll('_', ' ').toLowerCase() || 'Check'
  return <div className="cs-share-finding" {...focus}>
    <Codicon name={icon} size={15} />
    <div>
      <div className="cs-share-bar"><b>{title}</b>
        {item.code && <button type="button" aria-expanded={show} onClick={() => setShow(!show)}>{show ? 'Hide' : 'Details'}</button>}
      </div>
      {item.path && <code>{item.path}{item.line ? ' · Line ' + item.line : ''}</code>}
      <div>{item.message}</div>
      {show && <code>{[item.code, ...(item.files || []), item.status, item.retryAfter && 'Retry in ' + item.retryAfter + 's'].filter(Boolean).join(' · ')}</code>}
    </div>
  </div>
}

function count(n, name) {
  return n + ' ' + name + (n === 1 ? '' : 's')
}

function Findings({ rows, icon }) {
  const { limit, row, more } = useBatch(rows.length, 30, 'Show more')
  return <>
    {rows.slice(0, limit).map((item, i) => <Finding key={i} item={item} icon={icon} focus={row(i)} />)}
    {more}
  </>
}

export function CheckReport({ findings, name, action, game, incomplete }) {
  const { errors, warnings, passed } = findings
  const failed = errors.length
  const state = failed ? 'error' : incomplete || warnings.length ? 'warning' : 'pass'
  const verdict = failed ? action + ' blocked' : incomplete || (warnings.length ? 'Ready with warnings' : 'All checks passed')
  const total = [count(failed, 'error'), count(warnings.length, 'warning'), passed.length + ' passed'].join(' · ')
  return <section className="cs-share-report">
    <div className="cs-share-bar"><h3>{name} checks</h3><code>{game.displayTitle || game.title}</code></div>
    <div className="cs-share-note" data-tone={state} role="status">
      <Codicon name={state} size={22} />
      <div><h3>{verdict}</h3><code>{total}</code></div>
    </div>
    {[[errors, 'error', 'Must fix'], [warnings, 'warning', 'Optional fixes']].map(([rows, icon, label]) =>
      rows.length ? <details key={icon} data-tone={icon} open>
        <summary>{count(rows.length, icon)}<small>{label}</small></summary>
        <Findings rows={rows} icon={icon} />
      </details> : null)}
    {passed.length ? <details data-tone="pass" open={!findings.count}><summary>Passed ({passed.length})</summary>
      {passed.map((name, i) => <div className="cs-share-passed" key={i}><Codicon name="check" size={14} />{name}</div>)}
    </details> : null}
  </section>
}

export function FixButton({ fix, primary, disabled }) {
  return <button type="button" onClick={fix} disabled={disabled} className={primary ? 'cs-share-primary' : 'cs-share-fix'}>
    <Codicon name="comment-discussion" size={14} />Fix in Chat
  </button>
}
