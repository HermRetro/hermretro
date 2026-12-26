const CAMERA = /Chromatic - Player (\d+)/
const SOUND = /Chromatic(?: - Player (\d+))?/
const REPEATED = ['default', 'communications']
const NONE = 'No Chromatic found'

export const onMac = () => navigator.userAgent.includes('Macintosh')
export const playerOf = (label, pattern = CAMERA) => Number(pattern.exec(label)?.[1])

/** A Mac cuts the last letter off a microphone's name, so its player number only counts where it matches. */
function soundOf(camera, cameras, sounds) {
  const player = playerOf(camera.label)
  return sounds.find(({ groupId }) => groupId && groupId === camera.groupId)
    ?? sounds.find(({ label }) => playerOf(label, SOUND) === player)
    ?? (cameras.length === 1 && sounds.length === 1 ? sounds[0] : null)
}

export async function findChromatics() {
  const devices = await navigator.mediaDevices.enumerateDevices()
  const cameras = devices.filter(({ kind, label }) => kind === 'videoinput' && CAMERA.test(label))
  const sounds = devices.filter(({ kind, label, deviceId }) => kind === 'audioinput' && SOUND.test(label) && !REPEATED.includes(deviceId))
  return cameras.map(camera => ({
    camera: camera.deviceId, player: playerOf(camera.label), sound: soundOf(camera, cameras, sounds)?.deviceId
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
