import { run } from 'node:test'
import { spec } from 'node:test/reporters'

const [seconds, ...files] = process.argv.slice(2)
const stop = new AbortController()
const running = new Set()
const tests = run({
  files,
  concurrency: true,
  timeout: 120_000,
  execArgv: ['--import', './tests/engine/register.mjs', ...(process.env.CI_IMPACT_DIR ? ['--import', './tools/check/impact/observe-node.mjs'] : [])],
  signal: stop.signal,
})
tests.on('test:dequeue', ({ name, nesting }) => nesting === 0 && files.includes(name) && running.add(name))
tests.on('test:complete', ({ name, nesting }) => nesting === 0 && running.delete(name))
tests.on('test:fail', () => { process.exitCode = 1 })
setTimeout(() => {
  process.exitCode = 1
  console.error(`unfinished after ${seconds} s: ${[...running].join(' ')}`)
  stop.abort()
}, seconds * 1000).unref()
tests.compose(spec).pipe(process.stdout)
