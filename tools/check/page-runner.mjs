import { run } from 'node:test'
import { spec } from 'node:test/reporters'

import { staleReasons } from '../bundle/bundle.mjs'

if (staleReasons().length === 0) process.env.HERMRETRO_BUNDLE_VERIFIED = '1'

const tests = run({ files: process.argv.slice(2), concurrency: true })
tests.on('test:fail', () => { process.exitCode = 1 })
tests.compose(spec).pipe(process.stdout)
