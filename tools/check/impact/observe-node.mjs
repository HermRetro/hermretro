// Run inside each isolated node:test worker. Only repository-relative names leave the process.
import { Session } from 'node:inspector'
import { mkdirSync, writeFileSync } from 'node:fs'
import { relative, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const folder = process.env.CI_IMPACT_DIR
const test = relative(process.cwd(), process.argv[1])
if (folder && test.startsWith('tests/') && test.endsWith('.test.mjs')) {
  delete process.env.CI_IMPACT_DIR
  const session = new Session()
  session.connect()
  session.post('Profiler.enable')
  session.post('Profiler.startPreciseCoverage', { callCount: false, detailed: false })
  process.once('exit', () => {
    session.post('Profiler.takePreciseCoverage', (error, data) => {
      if (error) throw error
      const hits = new Set()
      for (const script of data.result) {
        if (!script.url.startsWith('file:') || !script.functions.some(fn => fn.ranges.some(r => r.count))) continue
        const name = relative(process.cwd(), fileURLToPath(script.url))
        if (/^(page|engine|tests|tools)\//.test(name) && !name.includes('node_modules/')) hits.add(name)
        if (/\/chromatic-page-[^/]+\/plugin(-\d+)?\.mjs$/.test(name)) hits.add('desktop/plugin.js')
      }
      mkdirSync(folder, { recursive: true })
      writeFileSync(join(folder, 'node-' + process.pid + '.json'), JSON.stringify({ [test]: [...hits].sort() }))
    })
    session.disconnect()
  })
}
