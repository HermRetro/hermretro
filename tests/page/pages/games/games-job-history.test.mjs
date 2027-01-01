import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from '../../aliases.mjs'

registerAliases()
const { jobFor, jobHistory } = await import('#pages/games/install/job-history.js')

test('a long session bounds dismissed choices and keeps running jobs and pending reviews', () => {
  const history = jobHistory()
  const choice = id => ({ id, state: 'needsChoice', game: 'download' })
  const running = { id: 'transfer', game: 'other', state: 'running' }
  const open = choice('open')
  let jobs = history.record({}, running)
  jobs = history.record(jobs, open, true)
  for (let i = 0; i < 300; i++) {
    const job = choice('review-' + i)
    jobs = history.record(jobs, job, true)
    jobs = history.release(jobs, job.id)
  }
  assert.equal(Object.keys(jobs).length, 102)
  assert.equal(jobs['review-199'], undefined)
  assert.ok(jobs['review-200'])
  assert.ok(jobs.open === open)
  assert.ok(jobFor(jobs, { id: running.game }) === running)
  for (let i = 200; i < 300; i++) {
    const review = choice('review-' + i)
    assert.ok(history.record(jobs, review) === jobs)
    assert.ok(history.record(jobs, { ...review, state: 'running' }) === jobs)
  }
  jobs = history.release(jobs, open.id)
  jobs = history.record(jobs, { ...running, state: 'succeeded' })
  assert.equal(Object.keys(jobs).length, 100)
  assert.ok(jobs.open === open)
  assert.equal(jobs.transfer.state, 'succeeded')
})

test('choices from other clients share the limit with completed jobs', () => {
  const history = jobHistory()
  let jobs = {}
  for (let i = 0; i < 500; i++) {
    jobs = history.record(jobs, { id: 'other-' + i, state: i % 2 ? 'needsChoice' : 'failed' })
  }
  assert.equal(Object.keys(jobs).length, 100)
  assert.equal(jobs['other-399'], undefined)
  assert.equal(jobs['other-499'].state, 'needsChoice')
})
