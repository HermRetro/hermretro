// Provider control text can arrive as ordinary assistant prose, even in a stored reply.
// Only recognize the envelope and tool name. Never deserialize or dispatch its contents.
const envelope = /<\s*(?:[|｜]\s*(?:DSML\s*[|｜]|D(?:S(?:ML?)?)?$)|(?:tool_calls?|function_calls)(?=[\s>]|$)|invoke\s+name\s*=)/i
const close = /<\/\s*(?:[|｜]\s*DSML\s*[|｜]\s*)?(?:calls|function_calls|tool_calls?)\s*>/i
const request = /^Retry Guided (questions|review) \(([a-z]+), revision (\d+)\)\.$/

export const isRetry = text => request.test(text)

function split(text) {
  const start = text.search(envelope)
  if (start < 0) return null
  const end = close.exec(text.slice(start))
  const finish = end ? start + end.index + end[0].length : text.length
  return { start, finish }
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
    const spans = []
    let offset = 0
    for (let part; (part = split(text.slice(offset)));) {
      spans.push([offset + part.start, offset + part.finish])
      offset += part.finish
    }
    if (!spans.length) {
      visible.push(...items.slice(first, i))
      continue
    }
    offset = 0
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
  const part = split(text)
  if (!part) return null
  const leaked = text.slice(part.start, part.finish)
  const match = /(?:\bname\s*=|["']name["']\s*:)\s*["'](chromatic_plan_ask|chromatic_plan_review)["']/.exec(leaked)
  if (!match) return null
  const kind = match[1] === 'chromatic_plan_ask' ? 'questions' : 'review'
  return { kind, automatic: !end.history && end.status === 'complete' && !text.slice(part.finish).trim(), end }
}
