import { bindingCurrent, requestAt } from '#core/binding.js'
import { RPC_FIRST_RUN } from '#core/rpc.js'

// The broker and private staging directory share only the durable setup record.
// Start both requests on the consenting route. Either one may finish first.
async function startProfile(binding, show) {
  const { session, operation, snapshot, prepare_tools, admitted } = binding.data
  const params = { session, operation, snapshot }
  async function admit() {
    if (!prepare_tools) return
    if (admitted) return show(null)
    try {
      const { install } = await requestAt(binding, RPC_FIRST_RUN, { ...params, action: 'install' })
      if (install?.run_id === operation) show(install)
    } catch (error) {
      // A lost acknowledgement can still leave a running download.
      return error
    }
  }
  const [admissionError, created] = await Promise.all([
    admit(), requestAt(binding, RPC_FIRST_RUN, { ...params, action: 'profile' }, 240_000)
  ])
  if (admissionError?.code === 'SETUP_CHANGED') throw admissionError
  // Publication may have read the store just before the broker claimed the run.
  if (prepare_tools && !created.admitted) {
    return { created: await requestAt(binding, RPC_FIRST_RUN), admissionError }
  }
  return { created, admissionError }
}

export async function prepareProfile(binding, publish, status, signal) {
  const { data } = binding
  publish({ state: 'profile', data })
  let watching = true, timer
  const stop = () => {
    watching = false
    clearTimeout(timer)
  }
  const show = install => {
    if (!watching || !bindingCurrent(binding)) return
    if (install?.run_id === data.operation) publish({ state: 'profile', data, progress: install })
    if (!install || install.state === 'running') timer = setTimeout(observe, 1000)
  }
  async function observe() {
    try {
      show(await status(binding))
    } catch {
      show(null)
    }
  }
  signal.addEventListener('abort', stop)
  try {
    return await startProfile(binding, show)
  } finally {
    signal.removeEventListener('abort', stop)
    stop()
  }
}
