// Chromium delivers pieces of a fragmented MP4. A delivery can split a box, or carry several seconds at once.
// Follow the video clock, and only forget pictures at a key frame. The backend indexes the exact 30 seconds.
const SECONDS = 30
const MAX_BYTES = 128 * 1024 * 1024
const NOT_KEY = 0x10000
const FIRST_FLAGS = 4

function* boxes(view) {
  for (let at = 0; at < view.byteLength;) {
    const size = view.getUint32(at)
    if (size < 8 || at + size > view.byteLength) throw new Error('Incomplete recording.')
    const name = String.fromCharCode(...new Uint8Array(view.buffer, view.byteOffset + at + 4, 4))
    yield [name, new DataView(view.buffer, view.byteOffset + at + 8, size - 8)]
    at += size
  }
}

function videoTrack(movie) {
  for (const [name, track] of boxes(movie)) {
    if (name !== 'trak') continue
    const { tkhd, mdia } = Object.fromEntries(boxes(track))
    const { hdlr, mdhd } = Object.fromEntries(boxes(mdia))
    if (hdlr.getUint32(8) !== 0x76696465) continue // vide
    return { id: tkhd.getUint32(20), clock: mdhd.getUint32(20) }
  }
  throw new Error('No video in the recording.')
}

/** Chromium's first-sample flags override the track defaults. Empty runs have no usable clock. */
function timing(fragment, video) {
  for (const [name, track] of boxes(fragment)) {
    if (name !== 'traf') continue
    const { tfhd, tfdt, trun } = Object.fromEntries(boxes(track))
    const count = trun.getUint32(4)
    if (!count || tfhd.getUint32(4) !== video.id) continue
    const first = trun.getUint32(0) & FIRST_FLAGS
    const flags = first ? trun.getUint32(12) : tfhd.getUint32(8)
    const at = Number(tfdt.getBigUint64(4))
    let end = at
    for (let index = 0; index < count; index++) {
      // As in backend/player/mp4.py, use the preceding sample's duration for the final picture.
      const start = end
      const last = index === count - 1 && video.previous !== undefined
      end += last ? start - video.previous : trun.getUint32(12 + first + 8 * index)
      video.previous = start
    }
    return { key: !(flags & NOT_KEY), start: at / video.clock, last: video.previous / video.clock, end: end / video.clock }
  }
}

/** Keep one key frame before the cutoff, even when the cutoff is right on a fragment boundary. */
function forget(history) {
  let left = SECONDS
  for (let index = history.length - 1; index >= 0; index--) {
    const { groups, end } = history[index]
    if (!groups.length) continue
    const cutoff = end - left
    if (groups[0].start < cutoff) {
      while (groups.length > 1 && groups[1].start < cutoff) history[index].bytes -= groups.shift().bytes
      history.splice(0, index)
      return
    }
    left -= end - groups[0].start
  }
}

/** One encoder run. A new run can begin while the last piece of the old one is still on its way. Read in order,
 *  sharing the history across saves and sound retries. Only the headers need to come out of their blobs. */
export function replayRun(history, failed) {
  let reading = history.at(-1)?.done ?? Promise.resolve()
  const { promise: done, resolve } = Promise.withResolvers()
  const run = { done, header: [], groups: [], end: 0, bytes: 0 }
  history.push(run)
  let tail = new Blob()
  let finalEnd = 0
  let video, fragment, problem

  async function read(piece) {
    // A stalled video clock or a broken box must not let the buffer grow for the life of the connection.
    run.bytes += piece.size
    if (history.reduce((total, part) => total + part.bytes, 0) > MAX_BYTES) throw new Error('The recording is too large.')
    tail = new Blob([tail, piece])
    while (tail.size >= 8) {
      const prefix = new DataView(await tail.slice(0, 8).arrayBuffer())
      const size = prefix.getUint32(0)
      if (size < 8) throw new Error('Incomplete recording.')
      if (tail.size < size) return
      const box = tail.slice(0, size)
      tail = tail.slice(size)
      const name = String.fromCharCode(...new Uint8Array(prefix.buffer, 4))
      if (name === 'ftyp' || name === 'moov') run.header.push(box)
      if (name === 'moov') video = videoTrack(new DataView(await box.slice(8).arrayBuffer()))
      if (name === 'moof') fragment = box
      if (name !== 'mdat' || !fragment) continue
      const picture = timing(new DataView(await fragment.slice(8).arrayBuffer()), video)
      if (picture?.key) run.groups.push({ start: picture.start, pieces: [], bytes: 0 })
      const group = run.groups.at(-1)
      if (group) {
        group.pieces.push(fragment, box)
        group.bytes += fragment.size + box.size
      }
      if (picture) {
        // Only the next fragment or the end of the run settles how long this picture lasts.
        run.end = picture.last
        finalEnd = picture.end
      }
      fragment = null
      forget(history)
    }
  }

  return {
    add(piece) {
      reading = reading.then(() => { if (!problem) return read(piece) }).catch(error => {
        problem = error
        failed()
      })
    },
    async finish(keep) {
      try {
        await reading
        const include = run.groups.length > 0 && !problem
        if (include) {
          run.end = finalEnd
          forget(history)
        }
        const index = history.indexOf(run)
        if (!include && index >= 0) history.splice(index, 1)
        if (!keep) return
        if (problem) throw problem
        const recorded = history.slice(0, include ? index + 1 : index)
        return new Blob(recorded.flatMap(part => [...part.header, ...part.groups.flatMap(group => group.pieces)]))
      } finally {
        resolve()
      }
    }
  }
}
