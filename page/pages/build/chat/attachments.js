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

// Each mark is removable. Group shared frame details only once we know which marks are being sent.
function attachmentLine(item, index, attachments) {
  const line = item.detail ?? 'About ' + item.path + ':'
  const frame = item.frameDetail
  return frame && frame !== attachments[index - 1]?.frameDetail ? frame + '\n' + line : line
}

export const messageWithAttachments = (text, attachments) =>
  attachments.length ? `${attachments.map(attachmentLine).join('\n')}\n${text}` : text
