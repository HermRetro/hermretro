import { Codicon, useRef } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { RPC_GAME_INSPECT } from '#core/rpc.js'

const LIMIT = 64 * 1024 * 1024
const CHUNK = 192 * 1024

function selected(files) {
  return [...files].map(file => ({ file, path: file.webkitRelativePath || file.name }))
}

// Capture the browser's transient file handles during drop, before the dialog mounts.
export function gameDrop(transfer) {
  const entries = [...(transfer.items ?? [])].map(item => item.webkitGetAsEntry?.())
  if (entries.some(entry => entry?.isDirectory)) return () => folderFiles(entries)
  const files = selected(transfer.files)
  return () => files
}

async function folderFiles(entries) {
  if (entries.length !== 1) throw new Error('Choose one game folder.')

  const files = []
  async function visit(entry, parent) {
    const path = parent + entry.name
    if (entry.isFile) {
      const file = await new Promise((resolve, reject) => entry.file(resolve, reject))
      files.push({ file, path })
      if (files.length > 5000) throw new Error('Choose a smaller game.')
      return
    }
    const reader = entry.createReader()
    for (;;) {
      const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject))
      if (!batch.length) return
      for (const child of batch) await visit(child, path + '/')
    }
  }
  await visit(entries[0], '')
  return files
}

async function encode(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  if (typeof bytes.toBase64 === 'function') return bytes.toBase64()

  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(binary)
}

export async function transferFiles(selection, requestId, active, progress) {
  const files = await selection
  if (!files.length) throw new Error('The folder is empty.')
  const directory = files[0].path.includes('/')
  if (!directory && files.length !== 1) throw new Error('Choose one game at a time.')
  const total = files.reduce((sum, { file }) => sum + file.size, 0)
  if (total > LIMIT || files.length > 5000) throw new Error('Choose a smaller game.')
  let sequence = 0
  let chunks = []
  let bytes = 0
  let sent = 0
  async function flush() {
    if (!active()) throw new Error('Cancelled')
    const result = await callStudioOnly(RPC_GAME_INSPECT, { action: 'chunk', requestId, sequence: sequence++, chunks })
    if (!result?.ok) throw new Error(result?.error || 'Choose the game again.')
    sent += bytes
    if (active()) progress(Math.round(100 * sent / (total || 1)))
    chunks = []
    bytes = 0
  }
  try {
    for (const { file, path } of files) {
      for (let offset = 0; offset < file.size || offset === 0; offset += CHUNK) {
        if (!active()) return null
        const part = file.slice(offset, offset + CHUNK)
        if (bytes + part.size > CHUNK || chunks.length >= 64) await flush()
        chunks.push({ path, offset, data: await encode(part) })
        bytes += part.size
      }
    }
    if (chunks.length) await flush()
    if (!active()) return null
    return await callStudioOnly(RPC_GAME_INSPECT, { action: 'files', directory, requestId, sequence }, 120_000)
  } finally {
    if (!active() || chunks.length) void callStudioOnly(RPC_GAME_INSPECT, { action: 'discard', requestId }).catch(() => {})
  }
}

export function Import({ select, compact = false }) {
  const file = useRef(null)
  const folder = useRef(null)
  const change = event => {
    if (event.target.files.length) select(selected(event.target.files))
    event.target.value = ''
  }
  return <div className="dl-drop" onDragOver={event => event.preventDefault()} onDrop={event => {
    event.preventDefault()
    event.stopPropagation()
    select(gameDrop(event.dataTransfer)())
  }}>
    {!compact && <Codicon name="folder-opened" size={38}/>}
    <h3>Drop a game here</h3>
    <code>HermRetro ZIP or folder · .gb · .gbc</code>
    {!compact && <>
      <input hidden type="file" ref={file} accept=".zip,.gb,.gbc" onChange={change}/>
      <input hidden type="file" ref={folder} webkitdirectory="" multiple onChange={change}/>
      <div className="dl-buttons">
        <button className="dl-browse" onClick={() => file.current.click()}><Codicon name="file" size={15}/>Choose file</button>
        <button className="dl-browse" onClick={() => folder.current.click()}><Codicon name="folder" size={15}/>Choose folder</button>
      </div>
    </>}
  </div>
}
