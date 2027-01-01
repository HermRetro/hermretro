// Optional headless integration check using the same Playwright installation as the studio harness.
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { chromiumPath } from '../studio/chromium.mjs'
import path from 'node:path'

const hermes = process.env.HERMES_SOURCE || path.join(homedir(), '.hermes', 'hermes-agent')
const desktop = path.resolve(hermes, 'apps/desktop')
const require = createRequire(path.join(desktop, 'package.json'))
const { chromium } = require('@playwright/test')
const url = readFileSync(0, 'utf8')
const browser = await chromium.launch({ headless: true, executablePath: chromiumPath(chromium, desktop) })
try {
  const page = await browser.newPage()
  page.on('response', r => { if (!r.ok()) console.error('Player HTTP status',r.status()) })
  page.on('requestfailed', r => console.error('Player request error', r.failure()?.errorText))
  page.on('pageerror', error => console.error(error.message))
  page.on('console', message => { if (message.type() === 'error') console.error(message.text()) })
  await page.setContent('<iframe sandbox="allow-scripts"></iframe>')
  await page.evaluate(src => {
    window.states = []
    const frame = document.querySelector('iframe')
    window.addEventListener('message', e => {
      if (e.source === frame.contentWindow && e.data.cs === 'state') window.states.push(e.data.paused)
    })
    frame.src = src
  }, url)
  await page.waitForFunction(() => window.states.length > 0, null, { timeout: 8500 }).catch(async error => {
    console.error(await page.evaluate(() => window.states))
    console.error(await page.frames()[1]?.evaluate(() => [document.body.innerText.slice(0,60),document.title]))
    throw error
  })
  if (await page.evaluate(() => window.states[0])) throw new Error('Player startup failed')
  const command = action => page.evaluate(action => {
    document.querySelector('iframe').contentWindow.postMessage({ cs: 'cmd', type: 'press', action }, '*')
  }, action)
  await command('play')
  await page.waitForFunction(() => window.states.at(-1) === true)
  await command('restart')
  await page.waitForFunction(() => window.states.at(-1) === false)
  console.log('Verified frame, pause and restart in Chromium')
} finally {
  await browser.close()
}
