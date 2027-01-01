const WIDTH = 160
const HEIGHT = 144
// A recording has the game at four times its size (engine/src/web-annotations/video-capture.js, #areas/chromatic).
const SCALE = 4
const SECONDS = 6
const DELAYS = [3, 3, 4]
const READ_TIMEOUT = 15_000
const unreadable = () => new Error('The video could not be read.')

const until = (video, event) => new Promise((resolve, reject) => {
  const timer = setTimeout(() => finish(false), READ_TIMEOUT)
  function finish(ok) {
    clearTimeout(timer)
    video[`on${event}`] = null
    video.onerror = null
    if (ok) resolve()
    else reject(unreadable())
  }
  video[`on${event}`] = () => finish(true)
  video.onerror = () => finish(false)
})

/** Each game pixel's colour, 5 bits a channel, from the four pixels in its middle: compression changes them least. */
function coloursOf({ data, width }) {
  const stride = 4 * width
  const colours = new Uint16Array(WIDTH * HEIGHT)
  const channel = i => Math.round((data[i] + data[i + 4] + data[i + stride] + data[i + stride + 4]) * 31 / 1020)
  for (let y = 0; y < HEIGHT; y++) {
    let i = (y * SCALE + 1) * stride + 4
    for (let x = 0; x < WIDTH; x++, i += SCALE * 4) {
      colours[y * WIDTH + x] = channel(i) | (channel(i + 1) << 5) | (channel(i + 2) << 10)
    }
  }
  return colours
}

async function sample(video, from) {
  const canvas = new OffscreenCanvas(SCALE * WIDTH, SCALE * HEIGHT)
  const context = canvas.getContext('2d', { alpha: false, willReadFrequently: true })
  context.imageSmoothingEnabled = false
  const start = Math.max(0, Math.min(from, video.duration - SECONDS))
  const hundredths = Math.max(2, Math.round(100 * Math.min(SECONDS, video.duration)))
  const pictures = []
  for (let at = 0; at < hundredths; at += pictures.at(-1).delay) {
    video.currentTime = start + at / 100
    await until(video, 'seeked')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    const interval = DELAYS[pictures.length % DELAYS.length]
    // A one-tick frame can be shown for a tenth of a second. Add that tick to the previous frame.
    const delay = hundredths - at < interval + 2 ? hundredths - at : interval
    pictures.push({ colours: coloursOf(context.getImageData(0, 0, canvas.width, canvas.height)), delay })
  }
  return { width: WIDTH, height: HEIGHT, pictures }
}

/** Six seconds of the recording at `url` from `from` on, or its last six, as 30 pictures a second for a GIF. */
export async function readPictures(url, from) {
  const video = Object.assign(document.createElement('video'), { crossOrigin: 'anonymous', preload: 'auto', src: url })
  try {
    await until(video, 'loadeddata')
    // MediaRecorder can leave a WebM without a duration. Seeking past the end lets the decoder find it.
    if (!Number.isFinite(video.duration)) {
      video.currentTime = Number.MAX_SAFE_INTEGER
      await until(video, 'seeked')
    }
    if (!Number.isFinite(video.duration) || video.duration <= 0) throw unreadable()
    return await sample(video, from)
  } finally {
    video.src = ''
  }
}
