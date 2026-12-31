// Development-only sampling in a visible sandbox frame. Count emulated work separately
// from presentations: one animation callback may render more than one hardware frame.
export async function endurance(page, seconds) {
  const stage = page.locator('.cs-rp-stage[data-shown]:not(.off):visible iframe')
  await stage.waitFor({ timeout: 15_000 })
  const handle = await stage.elementHandle()
  const errors = []
  const report = error => { if (errors.length < 10) errors.push(String(error).slice(0, 200)) }
  page.on('pageerror', report)
  try {
    const frame = await handle.contentFrame()
    if (!frame) throw new Error('Open a playable game before measuring playback.')
    const result = await frame.evaluate(async seconds => {
      const player = typeof emulator === 'undefined' ? null : emulator
      if (!player?.video || player.isPaused || document.hidden || document.hermretroPlaybackHeld) {
        throw new Error('Start the game and keep the player visible.')
      }
      const video = player.video
      const render = video.renderTexture
      let displayed = 0
      let longestGap = 0
      let previous = performance.now()
      const start = previous
      const initialTicks = player.ticks
      const samples = []
      const snapshot = () => {
        const elapsed = performance.now() - start
        longestGap = Math.max(longestGap, performance.now() - previous)
        samples.push({
          seconds: Math.round(elapsed / 10) / 100, displayed,
          simulatedSeconds: Math.round((player.ticks - initialTicks) * 100 / CPU_TICKS_PER_SECOND) / 100,
          heapMiB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null
        })
      }
      video.renderTexture = function (...args) {
        const now = performance.now()
        longestGap = Math.max(longestGap, now - previous)
        previous = now
        displayed++
        return render.apply(this, args)
      }
      let timer
      try {
        snapshot()
        if (seconds > 60) {
          timer = setInterval(() => {
            snapshot()
            if (samples.length * 60 >= seconds) clearInterval(timer)
          }, 60_000)
        }
        await new Promise(resolve => setTimeout(resolve, seconds * 1000))
        snapshot()
        const last = samples.at(-1)
        if (emulator !== player || !displayed || player.isPaused || document.hidden || document.hermretroPlaybackHeld) {
          throw new Error('The player stopped or changed during the run.')
        }
        return {
          renderer: video.renderer?.gl ? 'WebGL' : video.renderer?.ctx ? 'Canvas2D' : 'unknown',
          displayedFps: Math.round(100 * displayed / last.seconds) / 100,
          speedPercent: Math.round(1000 * last.simulatedSeconds / last.seconds) / 10,
          longestGapMs: Math.round(longestGap), samples
        }
      } finally {
        clearInterval(timer)
        video.renderTexture = render
      }
    }, seconds)
    if (errors.length) throw new Error(errors.join('\n'))
    return result
  } finally {
    await handle.dispose()
    page.off('pageerror', report)
  }
}
