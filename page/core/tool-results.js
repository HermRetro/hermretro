/** A finished tool's result as an object (the gateway parses JSON results; a multimodal one keeps
 *  its text). */
export function toolResultObject(value) {
  if (value && typeof value === 'object') {
    return value._multimodal ? toolResultObject(value.text_summary ?? value.content?.[0]?.text) : value
  }

  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value)

      return parsed && typeof parsed === 'object' ? parsed : null
    } catch {
      return null
    }
  }

  return null
}

export function toolFailed(payload) {
  const result = toolResultObject(payload?.result)

  // An engine operation that ran but did not succeed (a build that stopped) says so in its structured content only.
  return Boolean(
    payload?.error ||
      payload?.is_error === true ||
      result?.ok === false ||
      result?.isError === true ||
      result?.structuredContent?.success === false ||
      (result && typeof result.error === 'string' && result.error)
  )
}

function resultPreview(value, parsed) {
  const output = parsed?.truncated === true ? parsed.output : value
  return typeof output === 'string' && output.startsWith('<persisted-output>\n')
    ? output.split(/^Preview \(first [0-9]+ chars\):\n/m, 2)[1]
    : parsed?.truncated === true ? output : null
}

/** Recover only the encoder's leading ROM fields from a bounded event or spill preview. */
export function toolBuildInfo(value, parsed) {
  const body = resultPreview(value, parsed)
  const prefix = /^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*(?:,\s*"gameBuild"\s*:\s*(true|false)\s*)?[,}]/.exec(body ?? '')
  const buildRef = typeof parsed?.buildRef === 'string' && parsed.buildRef ? parsed.buildRef : prefix?.[1] ?? null
  const gameBuild = prefix?.[2] ? prefix[2] === 'true' : parsed?.gameBuild
  return { buildRef, ...(typeof gameBuild === 'boolean' ? { gameBuild } : {}) }
}

/** The browser export diagnostics can be much larger than the gateway's tool event. */
export function desktopPreview(value) {
  const parsed = toolResultObject(value)
  if (parsed?.desktopPreview) return parsed.desktopPreview
  const body = resultPreview(value, parsed)
  const match = /^\{\s*"desktopPreview"\s*:\s*(\{[^{}]{1,128}\})\s*[,}]/.exec(body ?? '')
  return match ? toolResultObject(match[1]) : null
}

function jsonValue(value) {
  if (typeof value === 'string') {
    try {
      return JSON.parse(value)
    } catch {
      return null
    }
  }

  return value
}

function callArgs(value) {
  const parsed = jsonValue(value)

  return parsed && typeof parsed === 'object' ? parsed : null
}

/** Hermes keeps the outer id on a single deferred local call (live and in persisted tool rows). */
export function unwrapCalls(id, name, args) {
  const parsed = callArgs(args)

  if (name === 'tool_call') {
    const entries = jsonValue(parsed?.calls ?? (parsed?.name ? [parsed] : null))
    const calls = Array.isArray(entries) ? entries : entries && typeof entries === 'object' ? [entries] : []

    if (calls.length) {
      return calls.map((call, index) => ({
        id: id == null || calls.length === 1 ? id : `${id}:${index}`,
        name: String(call?.name ?? 'tool').trim(),
        args: callArgs(call?.arguments)
      }))
    }
  }

  return [{ id, name: String(name ?? 'tool'), args: parsed }]
}
