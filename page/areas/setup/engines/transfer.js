// Fit each request inside the Desktop bridge. Retrying the same file resumes its staged prefix.
const CHUNK = 192 * 1024

function encode(buffer) {
  const bytes = new Uint8Array(buffer)
  let value = ''
  for (let start = 0; start < bytes.length; start += 8192) {
    value += String.fromCharCode(...bytes.subarray(start, start + 8192))
  }
  return btoa(value)
}

export async function stageFile(request, job, progress) {
  const { file } = job
  if (!job.token) {
    const { token } = await request('begin', { name: file.name, size: file.size })
    job.token = token
  }
  while (!job.cancelled && job.offset < file.size) {
    const offset = job.offset
    const data = encode(await file.slice(offset, offset + CHUNK).arrayBuffer())
    if (job.cancelled) break
    const next = await request('append', { token: job.token, offset, data })
    if (next.offset !== Math.min(file.size, offset + CHUNK)) throw new Error('Transfer changed.')
    job.offset = next.offset
    progress(Math.floor(100 * job.offset / file.size))
  }
}

export async function stageRelease(request, job, progress) {
  let offset = 0
  let size = job.bytes
  do {
    const { id, url, sha256, token } = job
    const result = id
      ? await request('download', { id, sha256, token })
      : await request('github', { url, sha256, token })
    if (!result.token || (token && token !== result.token) ||
        !Number.isSafeInteger(result.size) || (size !== undefined && size !== result.size) ||
        !Number.isSafeInteger(result.offset) || result.offset <= offset || result.offset > result.size) {
      throw new Error('Transfer changed.')
    }
    job.token = result.token
    offset = result.offset
    size = result.size
    if (job.cancelled) return
    progress(Math.floor(100 * result.offset / result.size))
    if (result.offset === result.size) return
  } while (!job.cancelled)
}

// Each release is verified before activation. A failed transfer leaves earlier
// completed installs available for retry without changing any game or defaults.
export async function installSelection(request, rows, job, report) {
  const total = rows.reduce((sum, row) => sum + row.bytes, 0)
  let finished = 0
  for (const row of rows) {
    if (job.cancelled) return
    job.id = row.pin.id
    job.sha256 = row.sha256
    job.bytes = row.bytes
    job.token = null
    await stageRelease(request, job, percent => {
      report({ name: row.name, value: finished + row.bytes * percent / 100, total })
    })
    if (job.cancelled) return
    await request('install', { token: job.token, sha256: job.sha256 })
    job.token = null
    finished += row.bytes
  }
}
