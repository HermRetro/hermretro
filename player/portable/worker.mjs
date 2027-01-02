// Appended inside the dedicated module worker. The desktop only accepts complete RGBA frames.
{
  let instance
  self.onmessage = async ({ data }) => {
    try {
      if (data.game) instance = await createPlayer(data.game, data.wasm, data.save)
      const frame = await instance.step(data.buttons)
      const pixels = frame instanceof Uint8ClampedArray ? frame : frame.pixels
      if (!(pixels instanceof Uint8ClampedArray)) throw new TypeError('Expected RGBA pixels')
      self.postMessage({ pixels, audio: frame.audio, save: frame.save })
    } catch (error) {
      console.error(error.message)
      self.postMessage(null)
    }
  }
}
