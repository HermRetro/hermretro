import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, useEffect, useQueryClient, useRef, useState, useValue } from '#sdk'
import { STATUS_QUERY, studioError } from '#app/backend.js'
import { formatBytes } from '#app/format.js'
import { OptionsDialog } from '#app/options/menu/options-dialog.js'
import { activeVisit, routeRevisions, routingVisit, studioTarget } from '#app/routing.js'
import { RPC_DEVICE_INSTALL, RPC_DEVICE_SOFTWARE, RPC_PLUGIN_SETTING } from '#app/rpc.js'
import { ExternalLink, LINKS } from '#shared/ui/links.js'
import { bindingCurrent, requestAt } from './first-run/route.js'

export function deviceSoftware(cli) {
  if (!cli) return { value: '…' }
  if (cli.state === 'unsupported') return { value: 'Unsupported', tone: 'warn' }
  if (cli.state === 'installed' || cli.state === 'bundled') return { value: 'Installed', tone: 'good' }
  return { value: 'Install', tone: 'warn', missing: true }
}

function SetupDialog({ ctx, options, download, enable, pending, cancel, approve }) {
  const [checked, setChecked] = useState(false)
  const title = 'Set up Chromatic'
  const label = download ? 'Accept & install' : 'Enable hardware tools'
  const actions = [
    { label: 'Cancel', run: cancel, disabled: pending },
    { label: pending ? (download ? 'Installing…' : 'Enabling…') : label, run: approve, disabled: pending || (download && enable && !checked) }
  ]
  const body = <div className="cs-col" style={{ gap: 12, alignItems: options ? 'center' : 'flex-start' }}>
    {download && <p>ModRetro Chromatic CLI {download.version} · npm · {formatBytes(download.bytes)}</p>}
    {download && <ExternalLink ctx={ctx} href={LINKS.terms}>ModRetro’s terms</ExternalLink>}
    {!options && <ExternalLink ctx={ctx} href={LINKS.quickstart}>Firmware & activation</ExternalLink>}
    {enable && download && <label className="cs-row" style={{ gap: 8 }}><input type="checkbox" disabled={pending} checked={checked}
      onChange={event => setChecked(event.target.checked)} /> Enable Chromatic hardware tools</label>}
  </div>

  if (options) return <OptionsDialog title={title} onCancel={cancel} actions={actions}>{body}</OptionsDialog>
  return <Dialog open onOpenChange={open => { if (!open) cancel() }}>
    <DialogContent>
      <DialogHeader><DialogTitle>{title}</DialogTitle></DialogHeader>
      {body}
      <DialogFooter>{actions.map(({ label, run, disabled }, index) =>
        <Button key={index} size="sm" variant={index ? 'default' : 'outline'} disabled={disabled} onClick={run}>{label}</Button>
      )}</DialogFooter>
    </DialogContent>
  </Dialog>
}

// Settings has its own confirmed route, even before the Studio opens. Keep that route or the
// clicked game's route through every await. A new visit cannot continue an old install.
export function useDeviceSetup(ctx, { options, binding, refresh, softwareOnly = false, visible = true } = {}) {
  const client = useQueryClient()
  const active = useRef(null)
  const [review, setReview] = useState(null)
  const [pending, setPending] = useState(false)
  const visit = useValue(activeVisit)
  useEffect(() => {
    setReview(null)
    setPending(false)
    return () => { active.current = null }
  }, [visit])

  const finish = task => {
    if (active.current !== task) return
    active.current = null
    setReview(null)
    setPending(false)
  }
  // Options may close while Desktop installs. A submitted request still reports errors and
  // refreshes the software state. An unanswered offer disappears with the menu.
  useEffect(() => {
    const task = active.current
    if (!visible && task && !task.submitted) finish(task)
  }, [visible])

  const check = task => {
    if (active.current !== task || !bindingCurrent(task.target) ||
        (binding ? binding.current !== task.target : studioTarget()?.route !== task.target.route)) {
      throw new Error('The studio connection changed.')
    }
  }
  const failed = (task, error) => {
    if (active.current !== task) return
    finish(task)
    if (task.submitted) void client.invalidateQueries({ queryKey: STATUS_QUERY })
    host.notify({ kind: 'error', message: studioError(error, 'set up your Chromatic') })
  }
  const done = task => {
    check(task)
    finish(task)
    void client.invalidateQueries({ queryKey: STATUS_QUERY })
    void refresh?.()
    task.ready?.(task.target)
  }
  const start = async (game, ready) => {
    if (active.current) return
    const target = binding ? binding.current : { owner: routingVisit(), revision: routeRevisions.get(), route: studioTarget()?.route }
    const task = { target, ready }
    active.current = task
    setPending(true)
    try {
      if (!target || (!binding && target.route === undefined)) throw new Error('Check the studio connection.')
      check(task)
      const plan = game ? await requestAt(target, RPC_DEVICE_INSTALL, { action: 'prepare', game: game.id })
        : await requestAt(target, RPC_DEVICE_SOFTWARE, { action: 'prepare' })
      check(task)
      const { download, hardware_enabled: hardware } = plan
      if (typeof hardware !== 'boolean' || (download !== null && download?.terms !== LINKS.terms)) {
        throw new Error('Could not verify the Chromatic setup.')
      }
      const enable = !softwareOnly && !hardware
      if (!download && !enable) return done(task)
      setPending(false)
      setReview({ task, download, enable })
    } catch (error) { failed(task, error) }
  }

  const approve = async () => {
    const { task, download, enable } = review
    if (task.submitted) return
    task.submitted = true
    setPending(true)
    try {
      check(task)
      if (download) {
        const result = await requestAt(task.target, RPC_DEVICE_SOFTWARE, { action: 'install', reviewed: download, acceptVendorTerms: true }, 240_000)
        check(task)
        if (result.installed !== true) throw new Error('Could not verify the Chromatic software.')
      }
      if (enable) {
        const result = await requestAt(task.target, RPC_PLUGIN_SETTING, { key: 'hardware_enabled', value: true })
        if (result.settings?.hardware_enabled !== true) throw new Error('Chromatic hardware tools are off.')
      }
      done(task)
    } catch (error) { failed(task, error) }
  }

  const cancel = () => { if (!review.task.submitted) finish(review.task) }
  const dialog = review && <SetupDialog key="setup" {...{ ctx, options, pending, approve, cancel }} download={review.download} enable={review.enable} />
  return { start, pending, dialog }
}
