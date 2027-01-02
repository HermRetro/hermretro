import { Codicon, useEffect, useState } from '#sdk'
import { requestAt, studioBinding } from '#core/binding.js'
import { RPC_ENGINES } from '#core/rpc.js'
import { formatBytes } from '#core/format.js'
import { PackageInput } from './package-input.jsx'

function Installed({ items, update, disabled }) {
  const [removing, remove] = useState(null)
  return items.map(item => <div className="cs-engine-line" key={item.sha256}>
    <span title={item.sha256}>
      <strong>{item.name} {item.version}</strong>
      <small>{item.id} · {item.kind}</small>
    </span>
    {removing === item.sha256 ? <>
      <button onClick={() => remove(null)}>Cancel</button>
      <button disabled={disabled} onClick={() => { remove(null); update('remove', item) }}>Confirm removal</button>
    </> : <>
      {item.kind === 'engine' && (item.active ? <span>Active</span> :
        <button disabled={disabled} onClick={() => update('activate', item)}>Activate</button>)}
      <button disabled={disabled} onClick={() => remove(item.sha256)}>Remove</button>
    </>}
  </div>)
}

export function EngineManager({ flow, refresh }) {
  const [binding] = useState(() => flow?.binding ?? studioBinding())
  const [catalog, setCatalog] = useState(null)
  const [ids, select] = useState([])
  const [error, fail] = useState('')
  const [transferring, setTransferring] = useState(false)
  const [busy, working] = useState(false)
  const request = (action, params) => requestAt(binding, RPC_ENGINES, { action, ...params })
  const run = async fn => {
    working(true)
    fail('')
    try { await fn() } catch (error) { fail(error.message) } finally { working(false) }
  }
  const load = (data, added) => {
    setCatalog(data)
    const picked = catalog ? ids : flow ? data.official.filter(row => row.available).map(row => row.pin.id) : data.selected
    select(added ? [...new Set([...picked, added])] : picked)
  }
  const reload = () => run(async () => load(await request('list')))
  useEffect(() => { void reload() }, [])
  const update = (action, item) => run(async () => {
    load(await request(action, { sha256: item?.sha256 }))
    refresh?.()
  })
  const save = () => run(async () => {
    if (flow) {
      await flow.request('engines', { ids })
      flow.reload()
    } else {
      load(await request('select', { ids }))
      refresh()
    }
  })
  const installed = async ({ added }) => {
    load(await request('list'), added)
    refresh?.()
  }
  const toggle = id => select(ids.includes(id) ? ids.filter(key => key !== id) : [...ids, id])
  const portable = catalog?.installed.some(row => row.kind === 'engine')
  const changed = catalog?.legacy || JSON.stringify(ids) !== JSON.stringify(catalog?.selected)
  return <div className="cs-engines">
    {catalog && <>
      {catalog.official.map(({ name, pin, available }) =>
        <button key={pin.id} className="cs-engine-line" aria-pressed={ids.includes(pin.id)}
          disabled={busy || !available && !ids.includes(pin.id)} onClick={() => toggle(pin.id)}>
          <Codicon name={ids.includes(pin.id) ? 'check' : 'circle-outline'} size={15} />
          <strong>{name}</strong>
          <span>{available ? pin.version : 'Package required'}</span>
        </button>
      )}
      {flow && !portable && <button className="cs-engine-line" aria-pressed={!ids.length} disabled={busy} onClick={() => select([])}>
        <Codicon name={ids.length ? 'circle-outline' : 'check'} size={15} />Play only
      </button>}
      {flow && ids.length > 0 && flow.data.manifest && <span>
        Game tools · {formatBytes(flow.data.manifest.bytes, { approx: !flow.data.manifest.exact })}
      </span>}
      {!flow && <div className="cs-engine-line"><strong>Game Boy player</strong>
        {catalog.gb_player ? <span>Installed</span> : <button disabled={busy} onClick={() => update('player')}>Install</button>}
      </div>}
      <Installed items={catalog.installed} disabled={busy} update={update} />
      <PackageInput request={request} done={installed} setup={Boolean(flow)} locked={busy} pending={setTransferring} />
      {(flow || changed) && <button className="cs-fr-primary" onClick={save} disabled={busy || transferring}>
        {flow ? 'Continue' : 'Apply selection'}
      </button>}
    </>}
    {busy && <span role="status">Checking…</span>}
    {error && <div role="alert">{error} <button onClick={reload}>Refresh</button></div>}
  </div>
}
