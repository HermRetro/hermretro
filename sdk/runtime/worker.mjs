// The host stages this adapter beside the verified engine modules in the restricted worker.
import { readFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import * as handlers from './worker.mjs'

const tools = JSON.parse(readFileSync(new URL('./contract.json', import.meta.url), 'utf8'))
const data = process.env.HERMRETRO_PROJECT
const names = new Set(tools.map(tool => tool.name))

async function request(method, params) {
  if (method === 'initialize') {
    return { protocolVersion: params.protocolVersion, capabilities: { tools: {} }, serverInfo: { name: 'HermRetro SDK', version: '1' } }
  }
  if (method === 'tools/list') {
    return { tools: tools.filter(tool => typeof handlers[tool.name] === 'function') }
  }
  if (method !== 'tools/call' || !names.has(params.name)) {
    throw new Error('Unknown operation')
  }
  const result = await handlers[params.name](data, params.arguments)
  return { structuredContent: { success: true, ...result } }
}

for await (const line of createInterface({ input: process.stdin })) {
  const { method, id, params } = JSON.parse(line)
  if (id === undefined) continue
  try {
    const result = await request(method, params)
    console.log(JSON.stringify({ jsonrpc: '2.0', id, result }))
  } catch (error) {
    console.log(JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32603, message: String(error.message).slice(0, 256) } }))
  }
}
