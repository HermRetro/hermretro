// Launched only by desktop_install_check.py in its disposable home. Use the same Electron functions
// the Install from Git dialog calls for a local, combined agent + Desktop package.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { runScenario } from '../../tests/page/harness.mjs'

const [modules, desktop, python, source] = process.argv.slice(2)
const home = process.env.HERMES_HOME
assert.equal(home, path.join(process.cwd(), '.hermes'))
const require = createRequire(import.meta.url)
const esbuild = require(path.join(modules, 'esbuild'))
const helpers = path.resolve('electron.cjs')
await esbuild.build({
  stdin: {
    contents: `export { probePluginRepo } from './desktop-plugin-install'
               export { reconcileDesktopHalvesReport, PACKAGE_MARKER } from './desktop-plugins-root'`,
    resolveDir: path.join(desktop, 'electron')
  },
  bundle: true,
  platform: 'node',
  alias: { 'js-yaml': path.join(modules, 'js-yaml') },
  outfile: helpers
})
const { probePluginRepo, reconcileDesktopHalvesReport, PACKAGE_MARKER } = require(helpers)
const probe = await probePluginRepo('git', source)
assert.ok(probe.ok, probe.error)
assert.ok(probe.agent && probe.desktop, 'Review repository must find both components')
assert.equal(probe.agentName, 'hermretro')
assert.equal(probe.desktopName, 'hermretro')
assert.match(probe.sha, /^[0-9a-f]{40}$/)
const head = dir => execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (source.startsWith('file:')) assert.equal(probe.sha, head(fileURLToPath(source)))
console.log('Reviewed both components at', source, probe.sha)

const install = fileURLToPath(new URL('desktop_agent.py', import.meta.url))
execFileSync(python, ['-I', install, source, probe.sha], { stdio: ['ignore', 'inherit', 'inherit'], timeout: 480_000 })
const agent = path.join(home, 'plugins', 'hermretro')
assert.equal(head(agent), probe.sha)
const app = path.join(home, 'desktop-plugins')
mkdirSync(app, { recursive: true })
const report = await reconcileDesktopHalvesReport(home, app)
assert.deepEqual(report.refused, [])
const folder = path.join(app, 'hermretro')
const bundle = path.join(folder, 'plugin.js')
assert.equal(JSON.parse(readFileSync(path.join(folder, PACKAGE_MARKER))).package, 'hermretro')
assert.ok(readFileSync(bundle).equals(readFileSync(path.join(agent, 'desktop/plugin.js'))), 'Desktop copied a different bundle')

// Render the installed entry with the page tests' SDK stand-in and the real gateway answer.
await runScenario(async ({ scenario, render, check, dom }) => {
  const firstRun = 'plugin.hermretro.first_run'
  scenario.byMethod[firstRun] = JSON.parse(readFileSync('welcome.json'))
  await render()
  check('installed page requests setup state', () => {
    assert.ok(scenario.calls.some(([kind, name]) => kind === 'request' && name === firstRun))
  })
  check('installed page offers Setup HermRetro', () => {
    const setup = [...dom.window.document.querySelectorAll('button')].find(el => el.textContent === 'Setup HermRetro')
    assert.ok(setup && !setup.disabled)
  })
}, { bundle })
