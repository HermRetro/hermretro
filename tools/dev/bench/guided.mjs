//   node tools/dev/bench/guided.mjs <profile> <prompt file> <events file> <seconds per card> <working folder>
// Plays the user of one Guided game as the Build page does: takes the first option of every card after the given time,
// during the turn when the agent is still working. Needs Node 22 or newer and a running gateway.
import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { appendFileSync, readFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const [profile, prompt, log, seconds, cwd] = process.argv.slice(2)
const CARD_TOOLS = new Set(['chromatic_plan_ask', 'chromatic_plan_review'])
const UNDELIVERED = new Set(['session_idle', 'stale_generation', 'execution_not_ready', 'unsupported_control'])
const SETTLE = 5000
const attach = JSON.parse(execFileSync('hermes', ['-p', profile, 'gateway', 'attach', '--json'], { encoding: 'utf8' }))
const socket = new WebSocket(attach.url, attach.protocols)
const calls = new Map()
const cards = new Set()
let runtime, stored, answered, generation
let busy = false
let nudges = 3
let work = Promise.resolve()

const record = (type, data) => appendFileSync(log, JSON.stringify({ at: Date.now() / 1000, type, ...data }) + '\n')

function rpc(method, params) {
  const id = randomUUID()
  socket.send(JSON.stringify({ jsonrpc: '2.0', id, method, params }))
  return new Promise((resolve, reject) => calls.set(id, { resolve, reject }))
}

const inner = ({ name, args }) => (name === 'tool_call' ? args?.calls?.[0]?.name : name)

async function build(action, params) {
  const reply = await rpc('plugin.hermretro.build', { action, stored, ...params })
  if (!reply.ok) throw new Error(`${action}: ${reply.error}`)
  return reply
}

async function steered(text) {
  try {
    const reply = await rpc('session.steer', { session_id: runtime, execution_generation: generation, text })
    return reply.status === 'queued'
  } catch (error) {
    if (UNDELIVERED.has(error.data?.reason)) return false
    throw error
  }
}

async function send(name, text) {
  record('sent', { name, text, during: busy })
  if (busy && (await steered(text))) return
  busy = true
  await rpc('prompt.submit', { session_id: runtime, input_id: randomUUID(), text })
}

function choice({ shown, cards }) {
  const card = cards[shown]
  if (shown === 'style') return [{ pick: 0 }, `style (${card.options[0].name})`]
  if (shown === 'level') return [{}, `first level (${card.name})`]
  if (shown !== 'presentation') return [{}, shown]
  return [{ pick: { title: 0, cover: 0 } }, `presentation (title #1 ${card.title[0].name}, cover #1 ${card.cover[0].name})`]
}

async function look(ended) {
  const { plan } = await build('plan')
  const name = plan?.questions.length ? 'questions' : plan?.shown
  if (name && plan.review !== answered) {
    answered = plan.review
    record('card', { name, during: busy })
    await sleep(seconds * 1000)
    if (name === 'questions') {
      if (busy) await build('withdraw', { review: plan.review })
      return send(name, plan.questions.map((question) => `${question}\nYou decide.`).join('\n\n'))
    }
    const [values, label] = choice(plan)
    await build('approve', { stage: name, review: plan.review, ...values })
    return send(name, `Approved: ${label}.`)
  }
  if (!ended || busy) return
  await sleep(SETTLE)
  if (busy) return
  if (!plan || plan.building || !nudges--) return finish({ delivered: !plan || plan.delivered })
  await send('continue', 'Continue.')
}

function finish(end) {
  record('done', end)
  process.exit(end.error ? 1 : 0)
}

const next = (ended) => (work = work.then(() => look(ended)).catch((error) => finish({ error: String(error.message ?? error) })))

socket.onmessage = ({ data }) => {
  const message = JSON.parse(data)
  const call = calls.get(message.id)
  if (call) {
    calls.delete(message.id)
    return message.error ? call.reject(Object.assign(new Error(message.error.message), message.error)) : call.resolve(message.result)
  }
  const { type, session_id: session, payload, execution_generation: turn } = message.params ?? {}
  if (!runtime || ![runtime, stored].includes(session)) return
  generation = turn ?? payload?.execution_generation ?? generation
  if (type === 'message.start') busy = true
  if (type === 'tool.start' && CARD_TOOLS.has(inner(payload))) cards.add(payload.tool_id)
  if (type === 'tool.complete' && cards.delete(payload.tool_id) && !payload.is_error) void next(false)
  if (type === 'message.complete') {
    busy = false
    record('turn', { status: payload.status })
    void next(true)
  }
}
socket.onclose = () => finish({ error: 'lost the gateway' })

await once(socket, 'open')
const session = await rpc('session.create', { request_id: randomUUID(), source: 'gui', hidden: true, cwd })
runtime = session.session_id
stored = session.stored_session_id
record('session', { stored, model: session.info?.model, reasoning: session.info?.reasoning_effort })
await build('start', { name: null, plan: true })
await send('idea', readFileSync(prompt, 'utf8').trim())
