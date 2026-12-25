const TYPE = 'video/mp4;codecs=avc1.42E01F,opus'
const SECOND = 1000
const REMEMBERED = 30

export const canRecord = () => Boolean(navigator.mediaDevices && window.MediaStreamTrackProcessor &&
  window.MediaStreamTrackGenerator && window.MediaRecorder?.isTypeSupported(TYPE))

/** Encodes `tracks` as MP4 and hands each second to `take`, as the emulator's recorder does. What it returns ends the
 *  recording and answers once the last piece was handed over; `broke` runs when the encoder ends it. */
export function encode(tracks, take, broke = () => {}) {
  const recorder = new MediaRecorder(new MediaStream(tracks), { mimeType: TYPE, videoKeyFrameIntervalDuration: SECOND })
  const { promise: ended, resolve } = Promise.withResolvers()
  recorder.ondataavailable = ({ data }) => { if (data.size) take(data) }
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

/** Encodes `tracks` and keeps only the newest half minute. What it returns ends that and answers with its file: the
 *  first piece's header, then the pieces kept, from the first a player can start at. */
export function remember(tracks) {
  const pieces = []
  let first
  const end = encode(tracks, piece => {
    first ??= piece
    pieces.push(piece)
    if (pieces.length > REMEMBERED) pieces.shift()
  })
  return async () => {
    await end()
    if (!first || pieces[0] === first) return new Blob(pieces)
    while (pieces.length && !await startsFragment(pieces[0])) pieces.shift()
    const names = await boxSize(first, 0)
    return new Blob([first.slice(0, names + await boxSize(first, names)), ...pieces])
  }
}
