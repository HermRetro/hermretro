// Runs inside the visible sandbox iframe. Keep only durations, counts and elapsed
// timestamps. A renderTexture call is a presentation request, not a display scan.
async function measure(seconds) {
  const player = emulator
  const { video, audio } = player
  const context = Audio.ctx
  const start = performance.now()
  const initialTicks = player.ticks
  const initialAudio = context.currentTime
  const samples = []
  const worstGaps = []
  const gapsAtLeastMs = { 50: 0, 100: 0, 250: 0, 500: 0 }
  const sound = { buffers: 0, late: 0, maxLateMs: 0 }
  const saves = { writes: 0, maxMs: 0 }
  const round = n => Math.round(n * 100) / 100
  let displayed = 0
  let previous = start
  let longestGap = 0
  let lastCallback = start
  let callbackGap = 0
  let longestCallbackGap = 0
  let drawMs = 0
  let runMs = 0
  let saveMs = 0
  let maxDraw = 0
  let maxRun = 0
  let interrupted = false
  function checkPlayback() {
    if (document.hidden || document.hermretroPlaybackHeld || context.state !== 'running') interrupted = true
  }

  function retain(list, item) {
    list.push(item)
    list.sort((a, b) => b.durationMs - a.durationMs)
    if (list.length > 8) list.pop()
  }

  function gap(now) {
    const duration = now - previous
    longestGap = Math.max(longestGap, duration)
    if (duration >= 50) {
      for (const threshold in gapsAtLeastMs) {
        if (duration >= Number(threshold)) gapsAtLeastMs[threshold]++
      }
      retain(worstGaps, {
        atMs: round(previous - start), durationMs: round(duration), callbackGapMs: round(callbackGap),
        drawMs: round(drawMs), runMs: round(runMs), saveMs: round(saveMs)
      })
    }
    previous = now
    callbackGap = drawMs = runMs = saveMs = 0
  }

  const longTasks = { count: 0, worst: [] }
  function recordTasks(entries) {
    for (const task of entries) {
      if (task.startTime < start) continue
      longTasks.count++
      retain(longTasks.worst, { atMs: round(task.startTime - start), durationMs: round(task.duration) })
    }
  }

  function snapshot() {
    samples.push({
      seconds: round((performance.now() - start) / 1000), displayed,
      simulatedSeconds: round((player.ticks - initialTicks) / CPU_TICKS_PER_SECOND),
      heapMiB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null
    })
  }

  // The player uses prototype methods, some of which the frame shim also wraps.
  const restore = []
  function wrap(target, key, instrument) {
    const own = Object.hasOwn(target, key)
    const method = target[key]
    const wrapper = instrument(method)
    target[key] = wrapper
    restore.push(() => {
      if (target[key] !== wrapper) return
      if (own) target[key] = method
      else delete target[key]
    })
  }

  let timer, observer
  try {
    document.addEventListener('visibilitychange', checkPlayback)
    document.addEventListener('hermretro-playback-change', checkPlayback)
    context.addEventListener('statechange', checkPlayback)
    checkPlayback()
    if (globalThis.PerformanceObserver?.supportedEntryTypes?.includes('longtask')) {
      observer = new PerformanceObserver(list => recordTasks(list.getEntries()))
      observer.observe({ type: 'longtask' })
    }
    // The player requests its next frame at the beginning of each animation callback.
    wrap(player, 'requestAnimationFrame', request => function () {
      const now = performance.now()
      callbackGap = Math.max(callbackGap, now - lastCallback)
      longestCallbackGap = Math.max(longestCallbackGap, callbackGap)
      lastCallback = now
      return request.call(this)
    })
    wrap(player, 'runUntil', run => function (ticks) {
      const at = performance.now()
      const result = run.call(this, ticks)
      const elapsed = performance.now() - at
      runMs += elapsed
      maxRun = Math.max(maxRun, elapsed)
      return result
    })
    wrap(video, 'renderTexture', render => function () {
      gap(performance.now())
      displayed++
      const result = render.call(this)
      drawMs = performance.now() - previous
      maxDraw = Math.max(maxDraw, drawMs)
      return result
    })
    wrap(vm, 'updateExtRam', save => function () {
      const at = performance.now()
      const result = save.call(this)
      const elapsed = performance.now() - at
      saveMs += elapsed
      saves.writes++
      saves.maxMs = Math.max(saves.maxMs, round(elapsed))
      return result
    })
    wrap(audio, 'pushBuffer', push => function () {
      sound.buffers++
      if (this.startSec && this.startSec < context.currentTime) {
        sound.late++
        sound.maxLateMs = Math.max(sound.maxLateMs, round(1000 * (context.currentTime - this.startSec)))
      }
      return push.call(this)
    })
    snapshot()
    if (seconds > 60) {
      timer = setInterval(() => {
        snapshot()
        if (samples.length * 60 >= seconds) clearInterval(timer)
      }, 60_000)
    }
    await new Promise(resolve => setTimeout(resolve, seconds * 1000))
    gap(performance.now())
    snapshot()
    checkPlayback()
    if (observer) recordTasks(observer.takeRecords())
    if (emulator !== player || !displayed || player.isPaused || interrupted) {
      throw new Error('The player stopped or changed during the run.')
    }
    sound.clockSeconds = round(context.currentTime - initialAudio)
    if (!sound.buffers || !sound.clockSeconds) throw new Error('The player audio clock or buffers stopped.')
    const last = samples.at(-1)
    return {
      renderer: video.renderer?.gl ? 'WebGL' : video.renderer?.ctx ? 'Canvas2D' : 'unknown',
      displayedFps: round(displayed / last.seconds),
      speedPercent: Math.round(1000 * last.simulatedSeconds / last.seconds) / 10,
      longestGapMs: Math.round(longestGap), samples,
      longestCallbackGapMs: round(longestCallbackGap), maxDrawMs: round(maxDraw), maxRunMs: round(maxRun),
      gapsAtLeastMs, worstGaps, audio: sound, saves, longTasks: observer ? longTasks : null
    }
  } finally {
    clearInterval(timer)
    observer?.disconnect()
    context.removeEventListener('statechange', checkPlayback)
    document.removeEventListener('visibilitychange', checkPlayback)
    document.removeEventListener('hermretro-playback-change', checkPlayback)
    for (const undo of restore) undo()
  }
}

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
    const started = await frame.evaluate(() => {
      const player = typeof emulator === 'undefined' ? null : emulator
      if (!player?.video || player.isPaused || document.hidden || document.hermretroPlaybackHeld) {
        throw new Error('Start the game and keep the player visible.')
      }
      return player.audio.started
    })
    // Click inside the player. A key press can go to the parent when the frame has no focus.
    if (!started) await frame.locator('#mainCanvas').click({ timeout: 3000 })
    await frame.waitForFunction(() => emulator.audio.started && Audio.ctx.state === 'running', null, { timeout: 3000 })
    const result = await frame.evaluate(measure, seconds)
    if (errors.length) throw new Error(errors.join('\n'))
    return result
  } finally {
    page.off('pageerror', report)
    await handle.dispose()
  }
}
