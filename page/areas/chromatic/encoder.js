const TYPE = 'video/mp4;codecs=avc1.42E01F,opus'
const SECOND = 1000
const REMEMBERED = 30 * SECOND

export const canRecord = () => Boolean(navigator.mediaDevices && window.MediaStreamTrackProcessor &&
  window.MediaStreamTrackGenerator && window.MediaRecorder?.isTypeSupported(TYPE))

/** Encodes `tracks` as MP4 and hands each piece to `take`, as the emulator's recorder does. What it returns ends the
 *  recording and answers once the last piece was handed over; `broke` runs when the encoder ends it. */
export function encode(tracks, take, broke = () => {}) {
  const recorder = new MediaRecorder(new MediaStream(tracks), { mimeType: TYPE, videoKeyFrameIntervalDuration: SECOND })
  const { promise: ended, resolve } = Promise.withResolvers()
  recorder.ondataavailable = ({ data, timecode }) => { if (data.size) take(data, timecode) }
  recorder.onerror = broke
  recorder.onstop = resolve
  recorder.start(SECOND)
  return () => {
    if (recorder.state !== 'inactive') recorder.stop()
    return ended
  }
}

const boxSize = async (blob, at) => new DataView(await blob.slice(at, at + 4).arrayBuffer()).getUint32(0)
const startsFragment = async piece => await piece.slice(4, 8).text() === 'moof'

/** Chromium can put several fragments into one piece. Keep the whole piece crossing the cutoff so the decoder
 *  has its key frame. The saved MP4's index starts playback at the exact cutoff. */
export function remember(tracks, broke) {
  const pieces = []
  let first
  const end = encode(tracks, (piece, time) => {
    first ??= piece
    pieces.push({ piece, time })
    while (pieces[0].time <= time - REMEMBERED) pieces.shift()
  }, broke)
  return async (keep = true) => {
    await end()
    if (!keep) return
    const kept = pieces.map(({ piece }) => piece)
    if (!first || kept[0] === first) return new Blob(kept)
    while (kept.length && !await startsFragment(kept[0])) kept.shift()
    const names = await boxSize(first, 0)
    return new Blob([first.slice(0, names + await boxSize(first, names)), ...kept])
  }
}
