// Load the rules and Prettier configuration only after fingerprinting their files.
import { fileURLToPath } from 'node:url'
import { cachedLint } from './lint-cache.mjs'

const [target, option] = process.argv.slice(2)
const root = fileURLToPath(new URL('../../', import.meta.url))
const fix = option === '--fix'
const page = target === 'page'
if (!page && target !== 'engine') throw new Error('expected page or engine')

const report = await cachedLint(root, target, async () => {
  if (page) {
    const { lintPage } = await import('../bundle/lint-page.mjs')
    return lintPage({ fix })
  }
  const { lintEngine } = await import('../engine/lint.mjs')
  return lintEngine({ fix })
})

const { printReport } = await import('../bundle/eslint-run.mjs')
process.exitCode = printReport(report, page
  ? ' (automatic ones: node tools/bundle/lint-page.mjs --fix)'
  : ' (then node tools/engine/bundle.mjs and python tools/engine/manifest.py write)')
