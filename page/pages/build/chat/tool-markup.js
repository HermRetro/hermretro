// Provider control text can arrive as ordinary assistant prose, even in a stored reply.
// Only recognize the envelope and tool name. Never deserialize or dispatch its contents.
const envelope = /<\s*(?:[|｜]\s*(?:DSML\s*[|｜]\s*(calls|function_calls|tool_calls?|invoke)?|D(?:S(?:ML?)?)?$)|(tool_calls?|function_calls)(?=[\s>]|$)|(invoke)\s+name\s*=)|<\/\s*(?:[|｜]\s*DSML\s*[|｜]\s*)?(calls|function_calls|tool_calls?|invoke)\s*>/gi
const request = /^Retry Guided (questions|review) \(([a-z]+), revision (\d+)\)\.$/

export const isRetry = text => request.test(text)

// Pair like tags before deciding where a broken block ends. An unmatched close
// can then end that block without consuming the next, independently paired call.
function* envelopes(text) {
  const tokens = []
  const pending = new Map()
  for (const match of text.matchAll(envelope)) {
    const closing = match[4]
    const tag = (closing || match[1] || match[2] || match[3] || '').toLowerCase()
    const token = { start: match.index, end: match.index + match[0].length, closing }
    tokens.push(token)
    if (!pending.has(tag)) pending.set(tag, [])
    const stack = pending.get(tag)
    if (!closing) stack.push(token)
    else {
      const open = stack.pop()
      if (open) open.finish = token.end
      else token.mismatch = true
    }
  }

  for (let i = 0; i < tokens.length;) {
    const open = tokens[i++]
    if (open.closing) continue
    let finish = open.finish ?? text.length
    let malformed = false
    while (i < tokens.length && tokens[i].start < finish) {
      const token = tokens[i++]
      if (token.mismatch) {
        malformed = true
        if (!open.finish) finish = token.end
      }
    }
    yield [open.start, finish, malformed]
  }
}

// A segment boundary may split the marker or its payload. Keep prose on either side,
// preserving the original items (and their timestamps) for normal replies.
export function visibleWords(items) {
  const visible = []
  for (let i = 0; i < items.length;) {
    const item = items[i++]
    if (!['assistant', 'thought'].includes(item.kind) || !item.text.includes('<')) {
      visible.push(item)
      continue
    }
    let text = item.text
    const first = i - 1
    while (items[i]?.kind === item.kind) text += items[i++].text
    const spans = [...envelopes(text)]
    if (!spans.length) {
      visible.push(...items.slice(first, i))
      continue
    }
    let offset = 0
    for (let j = first; j < i; j++) {
      const row = items[j]
      const end = offset + row.text.length
      let words = ''
      for (const [start, finish] of spans) {
        if (finish <= offset) continue
        if (start >= end) break
        if (start > offset) words += text.slice(offset, start)
        offset = Math.min(finish, end)
      }
      words += text.slice(offset, end)
      if (words.trim()) visible.push({ ...row, text: words })
      offset = end
    }
  }
  return visible
}

export function missingCard(items) {
  const end = items.at(-1)
  if (end?.kind !== 'end' || end.status === 'interrupted') return null
  let text = ''
  for (let i = items.length - 2; i >= 0; i--) {
    const item = items[i]
    if (item.kind === 'user') {
      if (item.followup || item.notice) return null
      const retry = request.exec(item.text)
      if (retry) return { kind: retry[1], stage: retry[2], revision: Number(retry[3]), automatic: false, end }
      break
    }
    if (item.kind === 'end') break
    if (item.kind === 'assistant') text = item.text + text
  }
  let kind
  let last = 0
  let malformed = false
  for (const [start, finish, mismatch] of envelopes(text)) {
    malformed ||= mismatch
    const match = /(?:\bname\s*=|["']name["']\s*:)\s*["'](chromatic_plan_ask|chromatic_plan_review)["']/.exec(text.slice(start, finish))
    if (match) {
      kind = match[1] === 'chromatic_plan_ask' ? 'questions' : 'review'
      last = finish
    }
  }
  if (!kind) return null
  return { kind, automatic: !malformed && !end.history && end.status === 'complete' && !text.slice(last).trim(), end }
}
