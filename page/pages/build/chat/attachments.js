/** Attachments are told apart by `key` (several marks share one frame), else by path. */
export const attachmentKey = item => item.key ?? item.path

export function mergeAttachments(current, more) {
  const known = new Set(current.map(attachmentKey))

  return [...current, ...more.filter(item => !known.has(attachmentKey(item)))]
}

const attachmentLine = item => item.detail ?? `About ${item.path}:`

export const messageWithAttachments = (text, attachments) =>
  attachments.length ? `${attachments.map(attachmentLine).join('\n')}\n${text}` : text

// Keep the broker references the agent needs, never a thumbnail, file or upload buffer.
export function attachmentRefs(items) {
  if (!Array.isArray(items) || items.length > 128) return null
  const refs = []
  for (const item of items) {
    if (typeof item?.path !== 'string' || (item.name !== undefined && typeof item.name !== 'string')) return null
    if (!item.name && (item.path.startsWith('/') || !item.path)) return null
    const { path, name, detail, key } = item
    if ([path, name, detail, key].some(value => value !== undefined &&
      (typeof value !== 'string' || /^(data|blob):/i.test(value) || value.length > 8192))) return null
    refs.push({ path, ...(name ? { name: path.startsWith('attached/') ? 'ROM' : name } : {}),
      ...(key !== undefined ? { key } : {}), ...(detail !== undefined ? { detail } : {}) })
  }
  return refs
}
