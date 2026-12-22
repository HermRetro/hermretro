// Launched only by desktop_install_check.py in its disposable home. Use the same Electron functions
// the Install from Git dialog calls for a local, combined agent + Desktop package.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { runScenario } from '../../tests/page/harness.mjs'

const [modules, desktop, python, source, expected] = process.argv.slice(2)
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
  alias: {
    'js-yaml': path.join(modules, 'js-yaml'),
    fflate: path.join(modules, 'fflate')
  },
  outfile: helpers
})
const { probePluginRepo, reconcileDesktopHalvesReport, PACKAGE_MARKER } = require(helpers)
const probe = await probePluginRepo('git', source)
assert.ok(probe.ok, probe.error ?? 'Desktop did not recognize this repository')
assert.ok(probe.agent && probe.desktop, 'Review repository must find both components')
assert.equal(probe.agentName, 'hermretro')
assert.equal(probe.desktopName, 'hermretro')
assert.match(probe.sha, /^[0-9a-f]{40}$/)
const head = dir => execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (expected) assert.equal(probe.sha, expected, 'Desktop reviewed a different revision')
if (source.startsWith('file:')) assert.equal(probe.sha, head(fileURLToPath(source)))
console.log('Reviewed both components at', source, probe.sha)

const install = fileURLToPath(new URL('../../tests/integration/hermes/desktop_agent.py', import.meta.url))
execFileSync(python, ['-I', install, source, probe.sha], { stdio: ['ignore', 'inherit', 'inherit'], timeout: 480_000 })
const agent = path.join(home, 'plugins', 'hermretro')
assert.equal(head(agent), probe.sha)
const app = path.join(home, 'desktop-plugins')
mkdirSync(app, { recursive: true })
const report = await reconcileDesktopHalvesReport(home, app)
assert.deepEqual(report.refused, [])
const folder = path.join(app, 'hermretro')
assert.ok(report.published.includes(folder), 'Desktop did not publish the installed package')
const bundle = path.join(folder, 'plugin.js')
assert.equal(JSON.parse(readFileSync(path.join(folder, PACKAGE_MARKER))).package, 'hermretro')
assert.ok(readFileSync(bundle).equals(readFileSync(path.join(agent, 'desktop/plugin.js'))), 'Desktop copied a different bundle')

// Run the same disk scan and opt-in enablement as Desktop. Only the host services and SDK
// come from the test. The route must be registered by the loader's activation callback.
async function activate(ctx, work) {
  const host = fileURLToPath(new URL('desktop-host.mjs', import.meta.url))
  const loader = path.join(work, 'loader.cjs')
  await esbuild.build({
    stdin: {
      contents: `export { discoverRuntimePlugins } from './runtime-loader'
                 export { enablePackageDesktopHalf, $pluginRecords } from './plugins-store'
                 export { connect } from 'desktop-host'`,
      resolveDir: path.join(desktop, 'src/contrib')
    },
    bundle: true,
    platform: 'node',
    target: 'node22',
    outfile: loader,
    inject: [host],
    alias: {
      'desktop-host': host,
      nanostores: path.join(modules, 'nanostores'),
      '@hermes/shared': path.resolve(desktop, '../shared/src/desktop-plugin-files.ts'),
      '@/lib/desktop-fs': host,
      '@/sdk/runtime': host,
      '@/store/notifications': host,
      '@/store/plugin-preview-grants': host
    },
    plugins: [{
      name: 'page-context',
      setup(build) {
        build.onResolve({ filter: /^\.\/(events|plugin)$/ }, () => ({ path: host }))
      }
    }]
  })
  const runtime = require(loader)
  runtime.connect(app, work, ctx)
  await runtime.discoverRuntimePlugins()
  const record = () => runtime.$pluginRecords.get().hermretro
  assert.equal(record()?.file, bundle, 'Desktop did not discover the installed plugin')
  assert.equal(record().packageName, 'hermretro')
  assert.equal(record().status, 'disabled', record().error ?? 'Expected an opt-in Desktop package')
  await runtime.enablePackageDesktopHalf('hermretro')
  assert.equal(record().status, 'loaded', record().error ?? 'Desktop did not activate hermretro')
}

await runScenario(async ({ scenario, render, check, dom }) => {
  const welcome = JSON.parse(readFileSync('welcome.json'))
  const actions = []
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    actions.push(params?.action ?? 'status')
    return welcome
  }
  await render()
  check('installed page reads setup status', () => assert.deepEqual(actions, ['status']))
  check('installed page offers Setup HermRetro', () => {
    const setup = [...dom.window.document.querySelectorAll('button')].find(el => el.textContent === 'Setup HermRetro')
    assert.ok(setup && !setup.disabled)
  })
}, { activate })
