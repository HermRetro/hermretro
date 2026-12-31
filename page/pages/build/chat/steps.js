import { DELEGATE_TOOL, PRESENT_TOOL, REPORT_TOOL, ROM_BUILD_TOOL } from '#core/tools.js'
import { delegationOf } from './helpers.js'
import { reportOf, normalizeReport, normalizeUnfinished } from './report.js'
import { toolBuildInfo, toolResultObject } from '#core/tool-results.js'

export { toolFailed } from '#core/tool-results.js'

// An end-of-turn event (including an idle resume) is not a compiler result.
export const isCompile = name => name === ROM_BUILD_TOOL || name === 'chromatic_web_build'

export function stepState(name, info, result, exact) {
  if (!isCompile(name)) return 'done'
  const data = exact && toolResultObject(result)
  return info?.buildRef || data?.ok === true || data?.structuredContent?.success === true ? 'done' : 'unknown'
}

/** A warning is not the reason. */
function engineError(parsed, content) {
  if (content.success !== false) {
    return null
  }

  const diagnostics = Array.isArray(content.diagnostics) ? content.diagnostics : []
  const error = diagnostics.find(item => item?.severity === 'error' && typeof item.message === 'string')

  return error?.message ?? (typeof parsed.result === 'string' && parsed.result ? parsed.result : null)
}

// Argument keys worth keeping on a step (labels, details, image paths). Bulky ones (file bodies, code,
// patches) are dropped: a long conversation holds hundreds of steps.
const STEP_ARG_KEYS = ['name', 'file_path', 'path', 'command', 'image_url', 'assetPath', 'outputPath', 'sourcePath', 'kind', 'query', 'url', 'question', 'questions', 'goal', 'sceneId', 'note', 'action', 'unfinished']
const MAX_TASKS = 16

export function stepArgs(args) {
  if (!args || typeof args !== 'object') {
    return null
  }

  const kept = {}

  for (const key of STEP_ARG_KEYS) {
    const value = args[key]

    if (typeof value === 'string') {
      kept[key] = value.length > 400 ? `${value.slice(0, 400)}…` : value
    } else if (key === 'questions' && Array.isArray(value)) {
      kept.questions = value.slice(0, 8).map(question => (typeof question === 'string' ? question : String(question?.question ?? ''))).filter(Boolean)
    }
  }

  if (Array.isArray(args.tasks)) {
    kept.goals = args.tasks.slice(0, MAX_TASKS).map(task => String(task?.goal ?? '').trim().slice(0, 400))
  }

  return Object.keys(kept).length ? kept : null
}

export function stepInfo(name, result, exactCall = true) {
  const value = toolResultObject(result)
  const build = exactCall && name === ROM_BUILD_TOOL ? toolBuildInfo(result, value) : { buildRef: null }

  if (!value && !build.buildRef) {
    return null
  }

  const parsed = value ?? {}

  const content = parsed.structuredContent && typeof parsed.structuredContent === 'object' ? parsed.structuredContent : {}
  const text = value => (typeof value === 'string' && value ? value : null)
  const images = (Array.isArray(parsed.images) ? parsed.images : [])
    .map(image => (typeof image?.file === 'string' ? image.file.replace(/^MEDIA:/, '') : null))
    .filter(Boolean)
  const report = String(name ?? '') === REPORT_TOOL && parsed.ok === true ? normalizeReport(parsed.report) : null
  const presented = String(name ?? '') === PRESENT_TOOL && parsed.ok === true
  const imported = (Array.isArray(content.imported) ? content.imported : []).map(item => text(item?.assetPath)).filter(Boolean)
  const helpers = String(name ?? '') === DELEGATE_TOOL ? delegationOf(parsed) : null

  return {
    error: (text(parsed.error) ?? engineError(parsed, content))?.slice(0, 400) ?? null,
    ...(parsed.guidedPlaytest === true ? { guidedPlaytest: true } : {}),
    ...(build.buildRef ? { romSha256: text(content.romSha256 ?? content.sha256 ?? content.rom?.sha256) } : {}),
    projectRoot: text(content.projectRoot),
    assetPath: text(content.assetPath),
    ...(imported.length ? { assetPaths: imported } : {}),
    outputPath: text(content.outputPath) ?? (text(content.path) && /\.(png|gif)$/i.test(content.path) ? content.path : null),
    ...build,
    images: /(?:^|_)emulator_/.test(String(name)) ? images : images.slice(0, 8),
    note: presented ? text(parsed.studio?.note) : null,
    ...(presented && !parsed.studio?.preview && Number.isFinite(parsed.studio?.presentedAt)
      ? { delivery: { gameId: parsed.studio.gameId, at: parsed.studio.presentedAt } }
      : {}),
    unfinished: presented ? normalizeUnfinished(parsed.unfinished?.request, parsed.unfinished?.notVerified, parsed.unfinished?.notCurrent) : null,
    report,
    reportedAt: report && Number.isFinite(parsed.reportedAt) && parsed.reportedAt > 0 ? parsed.reportedAt : null,
    ...(helpers ? { helpers } : {})
  }
}

/** A field the payload leaves out keeps its last value. */
export function withInfo(chat, info) {
  if (!info || typeof info !== 'object') {
    return chat
  }

  const current = chat.info ?? {}
  const next = {
    model: typeof info.model === 'string' && info.model ? info.model : (current.model ?? null),
    provider: typeof info.provider === 'string' && info.provider ? info.provider : (current.provider ?? null),
    effort: typeof info.reasoning_effort === 'string' ? info.reasoning_effort : (current.effort ?? ''),
    fast: typeof info.fast === 'boolean' ? info.fast : (current.fast ?? false)
  }

  return next.model === current.model && next.provider === current.provider && next.effort === current.effort && next.fast === current.fast
    ? chat
    : { ...chat, info: next }
}

export function updateTool(chat, id, change) {
  if (!id) {
    return chat
  }

  const matches = tool => tool.callId === id && tool.state === 'running' && tool.turn === (chat.turn ?? null)

  for (let index = chat.items.length - 1; index >= 0; index--) {
    const item = chat.items[index]

    if ((item.kind === 'user' && !item.followup) || item.kind === 'end') {
      break
    }

    if (item.kind === 'tools' && item.tools.some(matches)) {
      const items = [...chat.items]

      items[index] = { ...item, tools: item.tools.map(tool => matches(tool) ? change(tool) : tool) }

      return { ...chat, items }
    }
  }

  return chat
}

export function finishTool(tool, payload, calls, failureId, now) {
  const exact = (tool.gatewayId ?? tool.id) === payload.tool_id || (!payload.tool_id && calls.length === 1)
  const info = stepInfo(tool.name, payload.result, exact)
  return {
    ...tool,
    args: tool.args ?? stepArgs(payload.args),
    report: tool.report ?? reportOf(tool.name, calls[0]?.args),
    state: failureId ? 'failed' : stepState(tool.name, info, payload.result, exact),
    failureId,
    summary: payload.summary ?? null,
    finishedAt: now,
    duration: typeof payload.duration_s === 'number' ? payload.duration_s : tool.startedAt ? (now - tool.startedAt) / 1000 : null,
    image: typeof payload.image_path === 'string' ? payload.image_path : null,
    info,
    progress: null
  }
}
