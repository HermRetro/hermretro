import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, check, click, doctor, dom, mount, scenario, settingsPages, settle, status }) => {
  const { window } = dom
  Object.defineProperty(window.document, 'visibilityState', { value: 'visible' })
  const returned = async () => {
    await act(async () => {
      window.document.dispatchEvent(new window.Event('visibilitychange'))
      window.dispatchEvent(new window.Event('focus'))
    })
    await settle()
  }
  const pending = Promise.withResolvers()
  const lookups = []
  let answer = pending.promise
  scenario.byMethod['plugin.hermretro.status'] = status()
  scenario.byMethod['plugin.hermretro.doctor'] = doctor([])
  scenario.byMethod['model.options'] = params => {
    lookups.push(params)
    return answer
  }
  const settings = await mount(settingsPages[0])
  await settle()
  await click('Manage model providers')
  await settle()
  await returned()
  check('return events during the initial lookup do not start concurrent reads', () => {
    assert.deepEqual(lookups, [{}])
  })
  answer = { providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['one'] }] }
  await act(async () => pending.reject(new Error('Old lookup failed')))
  await settle()
  check('a failed lookup after sign-in is followed by one ordinary read', () => {
    assert.deepEqual(lookups, [{}, {}])
    assert.match(settings.node.textContent, /Relay/)
    assert.doesNotMatch(settings.node.textContent, /Old lookup failed/)
  })

  const late = Promise.withResolvers()
  answer = late.promise
  await click('Refresh models')
  await settle()
  await returned()
  await settings.close()
  await act(async () => late.resolve({ providers: [] }))
  await settle()
  check('leaving settings drops the queued read', () => {
    assert.deepEqual(lookups, [{}, {}, { refresh: true }])
  })
})
