// The sandbox's named endpoint uses the built-in scripted workshop turn. Measure only
// visible milestones, never the contents of provider or gateway messages.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { lstat, readFile } from 'node:fs/promises'
import path from 'node:path'

export async function timeSetup(page, sandbox) {
  const tools = path.join(sandbox, 'hermes', 'hermretro', '.cache', 'toolchain')
  const existing = await lstat(tools).catch(error => {
    if (error.code !== 'ENOENT') throw error
  })
  if (existing) throw new Error('Run python tools/dev studio scenario timed-setup first.')
  const app = page.locator('.cs-page')
  const button = name => app.getByRole('button', { name, exact: true })
  const welcome = button('Setup HermRetro')
  await welcome.waitFor({ timeout: 5000 })
  // Start with the gateway already open and the plugin unmounted.
  await page.evaluate(() => { location.hash = '#/' })
  await app.waitFor({ state: 'detached' })
  const nav = page.getByText('HermRetro', { exact: true }).first()
  await nav.waitFor()
  const start = performance.now()
  const stamps = {}
  const mark = name => { stamps[name] = Math.round(performance.now() - start) }
  await nav.click()
  await welcome.waitFor()
  mark('welcome')
  await welcome.click()
  mark('setup')
  const idea = app.locator('textarea[aria-label="Your game idea"]')
  const prompt = 'Make a cozy workshop where a little robot fixes toys.'
  await idea.waitFor({ timeout: 60_000 })
  mark('newGame')
  await idea.fill(prompt)
  await app.locator('[data-scene="installing"]').waitFor({ timeout: 60_000 })
  mark('installing')
  await button('Skip for now').waitFor()
  mark('providers')
  const port = Number(await readFile(path.join(sandbox, 'model.port'), 'utf8'))
  const profile = path.join(sandbox, 'hermes', 'profiles', 'hermretro')
  if (!(await lstat(profile)).isDirectory() || !Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid sandbox studio')
  for (const [key, value] of Object.entries({
    api: `http://127.0.0.1:${port}/benchmark/v1`, api_key: 'sandbox', transport: 'chat_completions', default_model: 'script', context_length: '128000'
  })) {
    await promisify(execFile)('hermes', ['config', 'set', 'providers.sandbox.' + key, value], { env: { ...process.env, HERMES_HOME: profile } })
  }
  await button('Refresh models').click()
  const save = button('Use for new games')
  await save.waitFor()
  mark('models')
  await save.click()
  mark('save')
  const send = app.locator('.cs-b-new .cs-b-send:enabled')
  await send.waitFor({ timeout: 120_000 })
  mark('sendEnabled')
  if (await idea.inputValue() !== prompt) throw new Error('Setup lost the New Game draft.')
  await send.click()
  mark('submit')
  await app.locator('.cs-b-new').waitFor({ state: 'hidden' })
  mark('conversation')
  await app.locator('.cs-b-pc-go').click({ timeout: 180_000 })
  // The stage also reveals a stalled frame after a timeout. Require a boot acknowledgement
  // from the same inline player before counting that visible frame as playable.
  const player = app.locator('.cs-ip[aria-label="Play Tinker Shop"]:has(.cs-ip-bar button[aria-label="Pause"]:enabled)')
  await player.locator('.cs-rp-stage[data-shown="true"] iframe[title^="Tinker Shop in "]').waitFor({ timeout: 180_000 })
  mark('playable')
  return { milliseconds: stamps }
}
