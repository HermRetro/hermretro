import { run } from 'node:test'
import { spec } from 'node:test/reporters'

import { staleReasons } from '../bundle/bundle.mjs'

if (staleReasons().length === 0) process.env.HERMRETRO_BUNDLE_VERIFIED = '1'

const execArgv = process.env.CI_IMPACT_DIR ? ['--import', './tools/check/impact/observe-node.mjs'] : []
const tests = run({ files: process.argv.slice(2), concurrency: true, execArgv })
tests.on('test:fail', () => { process.exitCode = 1 })
tests.compose(spec).pipe(process.stdout)
