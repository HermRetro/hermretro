import { replayRun } from './replay.js'

const TYPE = 'video/mp4;codecs=avc1.42E01F,opus'
const SECOND = 1000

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

/** Stop to flush even the most recent picture. requestData alone can return an empty piece. */
export function remember(tracks, broke = () => {}, history = []) {
  const end = encode(tracks, piece => run.add(piece), broke)
  const run = replayRun(history, () => {
    void end()
    broke()
  })
  return async (keep = true) => {
    await end()
    return run.finish(keep)
  }
}
