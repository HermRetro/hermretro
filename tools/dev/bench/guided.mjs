//   node tools/dev/bench/guided.mjs <profile> <prompt file> <events file> <seconds per card> <working folder> [edit]
// Plays the user of one Guided game as the Build page does: takes the recommended or first option after the given time,
// during the turn when the agent is still working. Needs Node 22 or newer and a running gateway.
import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { appendFileSync, readFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { toolFailed, toolResultObject, unwrapCalls } from '../../../page/core/tool-results.js'
import { illustratedQuestions, picksReply } from '../../../page/pages/build/plan/choice-reply.js'

const [profile, prompt, log, seconds, cwd, edit] = process.argv.slice(2)
const CARD_TOOLS = new Set(['chromatic_plan_ask', 'chromatic_plan_review'])
const UNDELIVERED = new Set(['session_idle', 'stale_generation', 'execution_not_ready', 'unsupported_control'])
const SETTLE = 5000
const attach = JSON.parse(execFileSync('hermes', ['-p', profile, 'gateway', 'attach', '--json'], { encoding: 'utf8' }))
const socket = new WebSocket(attach.url, attach.protocols)
const calls = new Map()
const cards = new Set()
const previews = new Set()
let editing = false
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

function recommended(options) {
  return options?.length ? Math.max(0, options.findIndex(o => o.recommended)) : null
}

function choice({ shown, cards }) {
  const card = cards[shown]
  if (['style', 'title', 'cover', 'compare'].includes(shown)) {
    const pick = recommended(card.options)
    return [{ pick }, `${card.topic || shown} (${card.options[pick].name})`]
  }
  if (shown === 'level') return [{}, `playtest (${card.name || 'sample'})`]
  if (shown !== 'presentation') return [{}, card.topic || shown]
  const title = recommended(card.title)
  const cover = recommended(card.cover)
  return [{ pick: { title, cover } }, `presentation (title #${title+1} ${card.title[title].name}, cover #${cover+1} ${card.cover[cover].name})`]
}

async function look(ended) {
  const { plan } = await build('plan')
  const name = plan?.questions.length ? 'questions' : plan?.shown
  if (name && plan.review !== answered) {
    answered = plan.review
    record('card', { name, during: busy, questions: plan.questions.length })
    await sleep(seconds * 1000)
    if (name === 'questions') {
      const answers = plan.questions.map((_, i) => recommended(plan.choices?.[i]))
      if (plan.continuous) await build('answer', { review: plan.review, answers })
      else if (busy) await build('withdraw', { review: plan.review })
      const labels = answers.map((answer, i) => plan.choices?.[i]?.[answer]?.name || 'You decide.')
      return send(name, illustratedQuestions(plan) ? picksReply(labels) : plan.questions.map((q, i) => `${q}\n${labels[i]}`).join('\n\n'))
    }
    const [values, label] = choice(plan)
    await build('approve', { stage: name, review: plan.review, ...values })
    return send(name, `Approved: ${label}.`)
  }
  if (!ended || busy) return
  const at = Date.now() / 1000
  await sleep(SETTLE)
  if (busy) return
  if (plan?.delivered) {
    record('delivery', { at, editing })
    if (!editing && edit) {
      editing = true
      nudges = 3
      return send('edit', edit)
    }
    return finish({ delivered: true, at })
  }
  if (!plan || !nudges--) return finish({ delivered: false, at })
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
  if (type === 'tool.start') {
    const [{ name, args }] = unwrapCalls(payload.tool_id, payload.name, payload.args)
    if (CARD_TOOLS.has(name)) cards.add(payload.tool_id)
    const opened = name === 'chromatic_web_preview' && ['open', 'recover'].includes(args?.action ?? 'open')
    if (name === 'chromatic_present_game' || opened) previews.add(payload.tool_id)
  }
  if (type === 'tool.complete') {
    const preview = previews.delete(payload.tool_id)
    const card = cards.delete(payload.tool_id)
    const result = toolResultObject(payload.result)
    const automatic = result?.guidedPlaytest === true
    if ((preview || card || automatic) && !toolFailed({ ...payload, result })) {
      if (preview || automatic) record('playable', { editing })
      if (card || automatic) void next(false)
    }
  }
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
