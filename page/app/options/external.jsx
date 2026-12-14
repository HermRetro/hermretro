import { host, useEffect, useRef, useState } from '#sdk'
import { bindingCurrent, requestAt } from '#areas/setup/index.js'
import { routeRevisions, routingVisit, studioTarget } from '#core/routing.js'
import { RPC_RECORDER } from '#core/rpc.js'
import { OptionsDialog } from '#shared/ui/options-dialog.js'
import { actionRow, infoRow, screenRow } from './rows.js'

const NAME = 'HermRetro Recorder'
const URL = 'https://github.com/ThePickle31/hermretro-recorder'
const STATUS = {
  unsupported: 'Unsupported', unreleased: 'Unavailable', missing: 'Not installed',
  installed: 'Installed', update: 'Update available', damaged: 'Damaged', incompatible: 'Incompatible'
}
const INSTALL = { missing: 'Install', damaged: 'Repair', update: 'Update', incompatible: 'Update' }

// Read only while External is open. A confirmation belongs to exactly one studio visit.
function useRecorder() {
  const [plan, setPlan] = useState(null)
  const [busy, setBusy] = useState(false)
  const [review, setReview] = useState(null)
  const target = useRef(null)
  const pending = useRef(false)

  async function run(action, reviewed) {
    const binding = target.current
    if (pending.current || !binding) return
    pending.current = true
    setBusy(true)
    try {
      const result = await requestAt(binding, RPC_RECORDER, { action, reviewed }, 180_000)
      if (binding !== target.current) return
      setPlan(result.plan)
      if (action === 'prepare') setReview(result.plan)
      else if (action === 'verify' && ['installed', 'update'].includes(result.plan.state)) {
        host.notify({ kind: 'success', message: 'Recorder verified.' })
      }
    } catch (error) {
      if (binding === target.current && bindingCurrent(binding)) {
        if (action === 'status') setPlan({ state: 'unreleased' })
        host.notify({ kind: 'error', message: error.message })
      }
    } finally {
      pending.current = false
      if (binding === target.current) {
        setBusy(false)
        if (action !== 'prepare') setReview(null)
      }
    }
  }

  useEffect(() => {
    const studio = studioTarget()
    if (!studio) {
      setPlan({ state: 'unreleased' })
      return
    }
    target.current = { owner: routingVisit(), revision: routeRevisions.get(), route: studio.route }
    void run('status')
    return () => { target.current = null }
  }, [])

  return { plan, busy, review, run, cancel: () => { if (!busy) setReview(null) } }
}

function useRecorderRows({ ctx }) {
  const { plan, busy, review, run, cancel } = useRecorder()
  const [removing, setRemoving] = useState(false)
  const install = plan?.release && INSTALL[plan.state]
  const version = plan?.installed?.version ?? plan?.release?.version
  const ask = remove => {
    setRemoving(remove)
    void run('prepare')
  }
  const label = removing ? 'Uninstall' : review && INSTALL[review.state]
  const chosen = removing ? review?.installed : review?.release
  const dialog = label && chosen && <OptionsDialog title={`${label} ${NAME} ${chosen.version}?`} onCancel={cancel} actions={[
    { label: 'Cancel', run: cancel, disabled: busy },
    { label: busy ? '…' : label, danger: removing, disabled: busy, run: () => void run(removing ? 'remove' : 'install', review) }
  ]} />

  return {
    rows: [
      version && infoRow({ id: 'version', label: 'Version', value: version }),
      infoRow({ id: 'platform', label: 'Platform', value: 'macOS (Apple Silicon)' }),
      infoRow({ id: 'status', label: 'Status', value: STATUS[plan?.state] ?? '…' }),
      install && actionRow({ id: 'install', label: install, value: plan.release.version, gap: true, run: busy ? null : () => ask(false) }),
      plan?.installed && actionRow({ id: 'verify', label: 'Verify', gap: !install, run: busy ? null : () => void run('verify') }),
      plan?.installed && actionRow({ id: 'remove', label: 'Uninstall', tone: 'danger', run: busy ? null : () => ask(true) }),
      actionRow({ id: 'github', label: 'GitHub', run: () => void ctx.os.openExternal(URL) })
    ],
    dialog
  }
}

const RECORDER_SCREEN = { title: NAME, useRows: useRecorderRows }
function useRows() {
  const { plan } = useRecorder()
  const value = (plan?.release && INSTALL[plan.state]) || STATUS[plan?.state] || '…'
  return { rows: [screenRow({ id: 'recorder', label: NAME, value, screen: RECORDER_SCREEN })] }
}

export const EXTERNAL_TAB = { id: 'external', label: 'External', useRows }
