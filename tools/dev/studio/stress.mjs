// Exercise the real Games → Emulator handoff. No trace or timer runs in an installed plugin.
import assert from 'node:assert/strict'
import { performance } from 'node:perf_hooks'

const round = n => Math.round(n * 100) / 100
const stage = '.cs-rp-stage[data-shown]:visible iframe'

function timings(values, target) {
  const ordered = [...values].sort((a, b) => a - b)
  const at = p => round(ordered[Math.ceil(p * ordered.length) - 1])
  const middle = Math.floor(ordered.length / 2)
  const median = ordered.length % 2 ? at(.5) : round((ordered[middle - 1] + ordered[middle]) / 2)
  return { count: values.length, median, p95: at(.95), max: at(1), target, over: values.filter(n => n >= target).length }
}

// Time the click in the renderer, excluding the driver's actionability and transport delay.
// Count a paint opportunity after the destination appears, not just a change of tab state.
async function transition(page, title = null) {
  return page.evaluate(title => new Promise((resolve, reject) => {
    const root = document.querySelector('.cs-page')
    const destination = title ? 'emulator' : 'games'
    const find = (selector, match) => [...root.querySelectorAll(selector)].find(match)
    const button = title
      ? find('.cs-gcard button', b => b.getAttribute('aria-label') === 'Play ' + title)
      : find('nav button', b => b.textContent.trim() === 'Games')
    if (!button || button.disabled) return reject(new Error('Expected playable sandbox games. Run the games scenario first.'))
    const previous = root.querySelector('.cs-rp-stage iframe')
    const started = performance.now()
    const timer = setTimeout(() => {
      observer.disconnect()
      reject(new Error('Did not reach ' + (title || 'Games')))
    }, 15000)
    let scheduled = false
    let painted
    const afterPaint = fn => requestAnimationFrame(() => requestAnimationFrame(fn))
    const observer = new MutationObserver(check)
    function check() {
      if (root.dataset.page !== destination) return
      if (!scheduled) {
        scheduled = true
        afterPaint(() => { painted = performance.now() - started })
      }
      if (title) {
        const next = root.querySelector('.cs-rp-stage[data-shown]:not(.off) iframe')
        if (!next || next === previous || !next.title.startsWith(title + ' in ')) return
      } else if (!root.querySelector('.cs-gcard .cs-cart')) return
      observer.disconnect()
      afterPaint(() => {
        clearTimeout(timer)
        resolve({ painted, ready: performance.now() - started })
      })
    }
    observer.observe(root, { subtree: true, childList: true, attributes: true })
    button.click()
    check()
  }), title)
}

async function sampleMemory(session, switches) {
  await session.send('HeapProfiler.collectGarbage')
  const { usedSize } = await session.send('Runtime.getHeapUsage')
  const { documents, nodes, jsEventListeners } = await session.send('Memory.getDOMCounters')
  return { switches, heapMiB: round(usedSize / 1048576), documents, nodes, jsEventListeners }
}

async function idle(session) {
  // Chromium's cumulative renderer CPU includes the host Webapp. Keep its baseline separate.
  const cpu = async () => (await session.send('SystemInfo.getProcessInfo')).processInfo
    .filter(item => item.type === 'renderer')
  const before = await cpu()
  const start = performance.now()
  await new Promise(resolve => setTimeout(resolve, 10_000))
  const elapsed = performance.now() - start
  const after = await cpu()
  const deltas = after.map(item => item.cpuTime - before.find(first => first.id === item.id)?.cpuTime)
  return after.length === before.length && deltas.length && deltas.every(Number.isFinite)
    ? round(100_000 * deltas.reduce((sum, delta) => sum + delta, 0) / elapsed)
    : null
}

async function fullscreen(page, current) {
  await page.getByRole('button', { name: 'Full screen', exact: true }).click()
  await page.waitForFunction(() => document.fullscreenElement?.classList.contains('cs-rp-stage'), null, { timeout: 3000 })
  await page.evaluate(() => document.exitFullscreen())
  assert.ok(await current.evaluate(node => node.isConnected), 'Fullscreen replaced a live frame')
}

async function background(frame) {
  const stopped = await frame.evaluate(async () => {
    // Hidden frames may receive no further animation callbacks. Wait for the hold
    // and audio signals, then verify that the emulator clock really stopped.
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => finish(new Error('Hidden player still active')), 3000)
      function finish(error) {
        clearTimeout(timeout)
        document.removeEventListener('hermretro-playback-change', check)
        Audio.ctx.removeEventListener('statechange', check)
        if (error) reject(error)
        else resolve()
      }
      function check() {
        if (document.hermretroPlaybackHeld && Audio.ctx.state !== 'running') finish()
      }
      document.addEventListener('hermretro-playback-change', check)
      Audio.ctx.addEventListener('statechange', check)
      check()
    })
    const ticks = emulator.ticks
    await new Promise(resolve => setTimeout(resolve, 50))
    return emulator.ticks === ticks
  })
  assert.ok(stopped, 'A hidden game continued to run')
}

export async function stress(page, openStudio, count) {
  const memory = await page.context().newCDPSession(page)
  const browser = await page.context().browser().newBrowserCDPSession()
  const samples = []
  const games = []
  const play = []
  const errors = []
  const collect = error => { if (errors.length < 10) errors.push(String(error).slice(0, 200)) }
  page.on('pageerror', collect)
  try {
    await page.evaluate(() => { location.hash = '#/' })
    await page.locator('.cs-page').waitFor({ state: 'detached' })
    await page.getByText('HermRetro', { exact: true }).first().waitFor()
    const hostCpu = await idle(browser)
    await openStudio()
    if (!await page.locator('.cs-page[data-page=games]').count()) await transition(page)
    const titles = ['Tinker Shop', 'Lantern Reef']
    for (const title of titles) await page.getByRole('button', { name: 'Play ' + title, exact: true }).waitFor({ timeout: 5000 })
    const first = await page.evaluate(() => document.querySelector('.cs-rp-stage iframe')?.title)
    if (first?.startsWith(titles[0])) titles.reverse()
    for (let i = 0; i < count; i++) {
      play.push(await transition(page, titles[i % 2]))
      const current = await page.locator(stage).elementHandle()
      try {
        const frame = await current.contentFrame()
        assert.ok(frame, 'Missing player frame')
        await frame.waitForFunction(() => typeof emulator !== 'undefined' && emulator?.ticks > 0, null, { timeout: 5000 })
        assert.equal(await page.locator('.cs-rp-stage iframe').count(), 1, 'Extra player frame')
        if (i % 10 === 0) {
          await frame.locator('body').press('ArrowRight')
          await frame.waitForFunction(() => emulator.audio.started && Audio.ctx.state === 'running', null, { timeout: 3000 })
          await fullscreen(page, current)
        }
        games.push(await transition(page))
        await background(frame)
      } finally {
        await current.dispose()
      }
      if (i === 4 || (i + 1) % 20 === 0 || i + 1 === count) samples.push(await sampleMemory(memory, i + 1))
    }
    const shelfCpu = await idle(browser)
    assert.deepEqual(errors, [])
    return {
      switches: count, fullscreen: Math.ceil(count / 10),
      milliseconds: {
        tabResponse: timings(games.map(item => item.painted), 100),
        tabSwitch: timings(games.concat(play).map(item => item.painted), 200),
        cartridges: timings(games.map(item => item.ready), 500),
        playable: timings(play.map(item => item.ready), 2000)
      },
      rendererCpuPercent: { host: hostCpu, games: shelfCpu },
      samples
    }
  } finally {
    page.off('pageerror', collect)
    await memory.detach()
    await browser.detach()
  }
}
