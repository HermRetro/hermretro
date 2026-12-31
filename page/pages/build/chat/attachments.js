/** Attachments are told apart by `key` (several marks share one frame), else by path. */
export const attachmentKey = item => item.key ?? item.path

export function mergeAttachments(current, more) {
  const known = new Set(current.map(attachmentKey))

  const merged = [...current]
  for (const item of more) {
    const key = attachmentKey(item)
    if (known.has(key)) continue
    known.add(key)
    merged.push(item)
  }
  return merged
}

const attachmentLine = item => item.detail ?? `About ${item.path}:`

export const messageWithAttachments = (text, attachments) =>
  attachments.length ? `${attachments.map(attachmentLine).join('\n')}\n${text}` : text
