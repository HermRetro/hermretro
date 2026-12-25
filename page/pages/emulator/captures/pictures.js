const WIDTH = 160
const HEIGHT = 144
// A recording has the game at four times its size (engine/src/web-annotations/video-capture.js, #areas/chromatic).
const SCALE = 4
const SECONDS = 6
const DELAYS = [3, 3, 4]

const until = (video, event) => new Promise((resolve, reject) => {
  video[`on${event}`] = resolve
  video.onerror = () => reject(new Error('The video could not be read.'))
})

/** Each game pixel's colour, 5 bits a channel, from the four pixels in its middle: compression changes them least. */
function coloursOf({ data, width }) {
  const middle = [0, 4, 4 * width, 4 * width + 4]
  return Uint16Array.from({ length: WIDTH * HEIGHT }, (_, at) => {
    const corner = 4 * ((Math.floor(at / WIDTH) * SCALE + 1) * width + (at % WIDTH) * SCALE + 1)
    const channel = shift => Math.round(middle.reduce((sum, offset) => sum + data[corner + offset + shift], 0) * 31 / 1020)
    return channel(0) | (channel(1) << 5) | (channel(2) << 10)
  })
}

/** Six seconds of the recording at `url` from `from` on, or its last six, as 30 pictures a second for a GIF. */
export async function readPictures(url, from) {
  const video = Object.assign(document.createElement('video'), { crossOrigin: 'anonymous', preload: 'auto', src: url })
  await until(video, 'loadeddata')
  const canvas = new OffscreenCanvas(SCALE * WIDTH, SCALE * HEIGHT)
  const context = canvas.getContext('2d', { alpha: false, willReadFrequently: true })
  context.imageSmoothingEnabled = false
  const start = Math.max(0, Math.min(from, video.duration - SECONDS))
  const hundredths = 100 * Math.min(SECONDS, video.duration)
  const pictures = []
  for (let at = 0; at < hundredths; at += pictures.at(-1).delay) {
    video.currentTime = start + at / 100
    await until(video, 'seeked')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    pictures.push({ colours: coloursOf(context.getImageData(0, 0, canvas.width, canvas.height)), delay: DELAYS[pictures.length % 3] })
  }
  video.src = ''
  return { width: WIDTH, height: HEIGHT, pictures }
}
