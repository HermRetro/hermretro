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
  do {
    const { url, sha256, token } = job
    const result = await request('github', { url, sha256, token })
    job.token = result.token
    progress(Math.floor(100 * result.offset / result.size))
    if (result.offset === result.size) return
  } while (!job.cancelled)
}
