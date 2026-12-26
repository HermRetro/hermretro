const CAMERA = /^Chromatic - Player (\d{1,2})\b/
const SOUND = /^(?:Microphone \()?Chromatic - Player (\d{1,2})\b/
const UNNUMBERED = /^Chromatic(?: \(374e:[\da-f]{4}\))?$/i
const REPEATED = ['default', 'communications']
const NONE = 'No Chromatic found'

export const onMac = () => navigator.userAgent.includes('Macintosh')
const playerOf = camera => Number(CAMERA.exec(camera.label)[1])

/** A Mac can cut the last digit off the microphone's name. Only a device group or a single pair can resolve that. */
function soundOf(camera, cameras, sounds) {
  const player = playerOf(camera)
  const number = sound => SOUND.exec(sound.label)?.[1]
  const sameGroup = device => camera.groupId && device.groupId === camera.groupId
  const grouped = sounds.filter(sameGroup)
  if (grouped.length > 1 || (grouped.length && cameras.filter(sameGroup).length > 1)) return
  const paired = grouped[0] ?? (cameras.length === 1 && sounds.length === 1 ? sounds[0] : null)
  if (paired) {
    const digits = number(paired)
    if (!digits || Number(digits) === player || String(player).padStart(2, '0').startsWith(digits)) return paired
    return
  }
  if (cameras.filter(other => playerOf(other) === player).length !== 1) return
  const matches = sounds.filter(sound => Number(number(sound)) === player &&
    !cameras.some(other => other.groupId && other.groupId === sound.groupId))
  if (matches.length === 1) return matches[0]
}

export async function findChromatics() {
  const devices = (await navigator.mediaDevices.enumerateDevices()).filter(({ deviceId }) => deviceId && !REPEATED.includes(deviceId))
  const cameras = devices.filter(({ kind, label }) => kind === 'videoinput' && CAMERA.test(label))
  const sounds = devices.filter(({ kind, label }) => kind === 'audioinput' && (SOUND.test(label) || UNNUMBERED.test(label)))
  return cameras.map(camera => ({
    camera: camera.deviceId, player: playerOf(camera), sound: soundOf(camera, cameras, sounds)?.deviceId
  }))
}

function problem(error, what) {
  if (error.name === 'OverconstrainedError') return error.constraint === 'deviceId' ? NONE : 'Update your Chromatic’s firmware.'
  if (error.name === 'NotFoundError') return NONE
  if (error.name === 'NotAllowedError') return `Allow the ${what} for Hermes in System Settings.`
  return `Another app may be using your Chromatic’s ${what}.`
}

async function open(constraints, what) {
  try {
    const stream = await navigator.mediaDevices.getUserMedia(constraints)
    return stream.getTracks()[0]
  } catch (error) {
    throw new Error(problem(error, what), { cause: error })
  }
}

export const openCamera = ({ camera }) => open({
  video: {
    deviceId: { exact: camera }, width: { exact: 320 }, height: { exact: 288 }, frameRate: { ideal: 60 }, resizeMode: { exact: 'none' }
  }
}, 'camera')

export const openSound = ({ sound }) => open({
  audio: {
    deviceId: { exact: sound }, channelCount: 2, autoGainControl: false, echoCancellation: false, noiseSuppression: false
  }
}, 'microphone')
