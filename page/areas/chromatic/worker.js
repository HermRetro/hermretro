// Runs in a worker of its own, made from this function's source: nothing in here may reach the module. Camera pictures
// come in, the game's own pixels go out at four times their size, as the emulator's recordings have them.
export function pictureWorker(createDecoder) {
  const SCALE = 4
  const BLACK = 0xff000000
  const small = new OffscreenCanvas(160, 144)
  const large = new OffscreenCanvas(160 * SCALE, 144 * SCALE)
  const exact = small.getContext('2d')
  // Every VideoFrame reads this canvas back. With a GPU canvas on a Mac, repainting the timer
  // alongside the preview made the encoder skip pictures even when the worker kept up.
  const enlarged = large.getContext('2d', { alpha: false, willReadFrequently: true })
  const image = exact.createImageData(160, 144)
  const pixels = new Uint32Array(image.data.buffer)
  const decode = createDecoder()
  let bytes = new Uint8Array(0)
  let passes = 0
  let retry = 0
  let lit = false
  let writer
  enlarged.imageSmoothingEnabled = false

  // How often a system mixes the colours shows in how many samples fit none, checked again at most once a second.
  function read(planes) {
    let fewest = decode(bytes, planes, passes, pixels)
    if (!fewest || Date.now() < retry) return
    retry = Date.now() + 1000
    for (const count of [0, 1, 2]) {
      const misfits = decode(bytes, planes, count, pixels)
      if (misfits * 2 < fewest) [fewest, passes] = [misfits, count]
    }
    decode(bytes, planes, passes, pixels)
  }

  async function show(frame) {
    const size = frame.allocationSize()
    if (bytes.length !== size) bytes = new Uint8Array(size)
    read(await frame.copyTo(bytes))
    exact.putImageData(image, 0, 0)
    enlarged.drawImage(small, 0, 0, large.width, large.height)
    if (!lit && pixels.some(pixel => pixel !== BLACK)) {
      lit = true
      postMessage('lit')
    }
    await writer.write(new VideoFrame(large, { timestamp: frame.timestamp }))
  }

  async function play(reader) {
    for (;;) {
      const { value: frame, done } = await reader.read()
      if (done) return
      try {
        await show(frame)
      } finally {
        frame.close()
      }
    }
  }

  onmessage = ({ data: { readable, writable, snap } }) => {
    if (writable) writer = writable.getWriter()
    if (readable) play(readable.getReader()).catch(() => postMessage('failed'))
    if (snap) small.convertToBlob().then(png => snap.postMessage(png))
  }
}
