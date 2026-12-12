import assert from 'node:assert/strict'

import { frogPost, lamplight, resumeConversation } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
const PIXEL = 'data:image/png;base64,iVBORw0KGgo='
const session = fields => ({ all: STAGES, approved: [], shown: null, review: 0, questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [], ...fields })
const history = () => [
  { role: 'user', content: 'a frog delivers the post', timestamp: 1000 },
  { role: 'assistant', reasoning: 'A pond needs lily pads.', content: 'Three looks for the pond.', timestamp: 1010 }
]

await runScenario(async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle }) => {
  const frog = frogPost({ session: { storedId: 'st-frog' } })
  const lamp = lamplight()
  buildScenario({ selected: frog.id })
  const plan = session({ shown: 'style', review: 1, cards: { style: { options: [{ name: 'Dusk', image: PIXEL }] } } })
  scenario.games = answered({ games: [{ ...frog, stages: plan }, { ...lamp, stages: plan }], device: { skipped: true } })
  scenario.byMethod['session.resume'] = resumeConversation(history)
  const sent = []
  scenario.byMethod['prompt.submit'] = params => { sent.push(params); return { ok: true } }
  let approve, load
  scenario.byMethod['plugin.hermretro.build'] = params => {
    if (params.action === 'approve') return new Promise(resolve => { approve = resolve })
    if (params.game === lamp.id) return new Promise(resolve => { load = resolve })
    return { ok: true, plan }
  }
  const view = await mount(page)
  await settle(50)
  await act(async () => { view.node.querySelector('.cs-b-pm-shot').click() })
  await click('Approve', view.node)
  await act(async () => { view.node.querySelector('.cs-b-sw').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await act(async () => { [...view.node.querySelectorAll('.cs-b-sw-pop button')].find(node => node.textContent.includes('Lamplight')).click() })
  await settle(50)
  await act(async () => { approve({ ok: true }) })
  await settle()
  await act(async () => { load({ ok: true, plan: session({ questions: ['Where is the lamp?'] }) }) })
  await settle()
  check('a delayed approval reaches its original chat and leaves the selected plan intact', () => {
    assert.deepEqual(sent.map(params => [params.session_id, params.text]), [['rt-of-st-frog', 'Approved: style (Dusk).']])
    assert.match(view.node.textContent, /Where is the lamp/)
  })
})
