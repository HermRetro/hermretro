import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, useEffect, useQueryClient, useRef, useState, useValue } from '#sdk'
import { STATUS_QUERY, studioError } from '#core/backend.js'
import { bindingCurrent, requestAt, studioBinding } from '#core/binding.js'
import { activeVisit, routeRevisions } from '#core/routing.js'
import { RPC_PLUGIN_SETTING } from '#core/rpc.js'
import { Working } from '#shared/ui/working.js'
import { askRecording } from './clip.js'
import { findChromatics } from './devices.js'
import { connect } from './session.js'

const nameOf = ({ player }) => `Player ${player}`

/** Asked before every connection: nothing looks for a Chromatic, or opens one, without it. */
export function ConnectDialog({ ctx, game, onClose }) {
  const client = useQueryClient()
  const [binding] = useState(studioBinding)
  const [state, setState] = useState({})
  const open = useRef(true)
  useValue(activeVisit)
  useValue(routeRevisions)
  const current = bindingCurrent(binding)

  async function attempt(working, work) {
    setState({ working })
    try {
      await work()
    } catch (error) {
      if (open.current) setState({ problem: studioError(error, 'show your Chromatic') })
    }
  }

  const find = () => attempt('Looking for your Chromatic…', async () => {
    const { hardware_enabled: enabled } = await askRecording(binding, { action: 'prepare' })
    if (!enabled) return setState({ off: true })
    const devices = await findChromatics()
    if (!devices.length) throw new Error('No Chromatic found')
    setState({ devices })
  })

  const enable = () => attempt('Enabling…', async () => {
    await requestAt(binding, RPC_PLUGIN_SETTING, { key: 'hardware_enabled', value: true })
    void client.invalidateQueries({ queryKey: STATUS_QUERY })
    await find()
  })

  const connectTo = device => attempt('Connecting…', async () => {
    const wanted = () => open.current && bindingCurrent(binding)
    const { hardware_enabled: enabled } = await askRecording(binding, { action: 'prepare' })
    if (!wanted()) return
    if (!enabled) return setState({ off: true })
    await connect({ ctx, game, binding, device }, wanted)
    if (open.current) onClose()
  })

  useEffect(() => {
    open.current = true
    void find()
    return () => { open.current = false }
  }, [])
  useEffect(() => { if (!current) onClose() }, [current])

  const { devices = [], off, problem, working } = state
  const [only] = devices.length === 1 ? devices : []
  const action = off ? ['Enable hardware tools', enable] : problem ? ['Try again', find] : only && ['Connect', () => connectTo(only)]

  return <Dialog open onOpenChange={next => { if (!next) onClose() }}>
    <DialogContent>
      <DialogHeader><DialogTitle>Connect Chromatic</DialogTitle></DialogHeader>
      {working && <Working>{working}</Working>}
      {problem && <p role="alert">{problem}</p>}
      {only && <p>{nameOf(only)}</p>}
      {devices.length > 1 && <div className="cs-chroma-devices">{devices.map(device =>
        <Button key={device.camera} size="sm" variant="outline" onClick={() => connectTo(device)}>{nameOf(device)}</Button>)}</div>}
      <DialogFooter>
        <Button size="sm" variant="outline" onClick={onClose}>Cancel</Button>
        {action && <Button size="sm" variant="default" onClick={action[1]}>{action[0]}</Button>}
      </DialogFooter>
    </DialogContent>
  </Dialog>
}
