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

// Keep the broker references the agent needs, never a thumbnail, file or upload buffer.
export function attachmentRefs(items) {
  if (!Array.isArray(items) || items.length > 128) return null
  const refs = []
  for (const item of items) {
    if (typeof item?.path !== 'string' || (item.name !== undefined && typeof item.name !== 'string')) return null
    if (!item.name && (item.path.startsWith('/') || !item.path)) return null
    const { path, name, detail, frameDetail, key } = item
    if ([path, name, detail, frameDetail, key].some(value => value !== undefined &&
      (typeof value !== 'string' || /^(data|blob):/i.test(value) || value.length > 8192))) return null
    refs.push({ path, ...(name ? { name: path.startsWith('attached/') ? 'ROM' : name } : {}),
      ...(key !== undefined ? { key } : {}), ...(detail !== undefined ? { detail } : {}),
      ...(frameDetail !== undefined ? { frameDetail } : {}) })
  }
  return refs
}
