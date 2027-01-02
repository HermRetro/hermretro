// Appended inside the dedicated module worker. The desktop only accepts complete RGBA frames.
{
  let instance
  self.onmessage = async ({ data }) => {
    try {
      if (data.game) instance = await createPlayer(data.game, data.wasm)
      const pixels = await instance.step(data.buttons)
      if (!(pixels instanceof Uint8ClampedArray)) throw new TypeError('Expected RGBA pixels')
      self.postMessage(pixels)
    } catch (error) {
      console.error(error.message)
      self.postMessage(null)
    }
  }
}
