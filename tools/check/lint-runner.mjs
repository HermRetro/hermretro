// Load the rules and Prettier configuration only after fingerprinting their files.
import { fileURLToPath } from 'node:url'
import { cachedLint } from './lint-cache.mjs'

const [target, option] = process.argv.slice(2)
const root = fileURLToPath(new URL('../../', import.meta.url))
const fix = option === '--fix'
if (target !== 'page') throw new Error('expected page')

const report = await cachedLint(root, target, async () => {
  const { lintPage } = await import('../bundle/lint-page.mjs')
  return lintPage({ fix })
})

const { printReport } = await import('../bundle/eslint-run.mjs')
process.exitCode = printReport(report, ' (automatic ones: node tools/bundle/lint-page.mjs --fix)')
