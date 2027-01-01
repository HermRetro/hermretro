export const running = job => job?.state === 'running'

// Running records have only scalar fields. A poll can repeat the last event or start reply.
function sameJob(before, job) {
  if (before === job) return true
  const keys = Object.keys(before)
  return keys.length === Object.keys(job).length && keys.every(key => before[key] === job[key])
}

// Keep the gateway’s 100 most recent results, including dismissed choices. Retaining
// the last answer prevents an older poll from reviving a job that has already ended.
// Active jobs and choices awaiting the user are kept separately from that limit.
export function jobHistory() {
  const ended = new Set()

  function retire(jobs, id) {
    ended.add(id)
    if (ended.size <= 100) return jobs
    const oldest = ended.values().next().value
    ended.delete(oldest)
    const { [oldest]: _gone, ...rest } = jobs
    return rest
  }

  function record(jobs, job, awaitingChoice) {
    const before = jobs[job.id]
    // A start response or poll can arrive after the terminal event.
    if (before && (!running(before) || sameJob(before, job))) return jobs
    // A late poll must not roll a transfer back to an earlier step or restore Cancel.
    if (before && running(job) && ['export', 'publish'].includes(job.kind)) {
      const steps = ['starting', 'checking', 'packing', 'saving', 'creating', 'publishing', 'submitting']
      if (steps.indexOf(before.step) > steps.indexOf(job.step) || before.percent > job.percent) return jobs
    }
    const next = { ...jobs, [job.id]: job }
    return running(job) || awaitingChoice ? next : retire(next, job.id)
  }

  function release(jobs, id) {
    return jobs[id]?.state === 'needsChoice' ? retire(jobs, id) : jobs
  }

  return { record, release }
}

const activeByGame = new WeakMap()

export function jobFor(jobs, game) {
  const shelf = game.job ? (jobs[game.job.id] ?? game.job) : null

  // The job store replaces the whole snapshot on change. Index it once for cards and announcements.
  let active = activeByGame.get(jobs)
  if (!active) {
    active = new Map()
    for (const job of Object.values(jobs)) {
      if (running(job) && !active.has(job.game)) active.set(job.game, job)
    }
    activeByGame.set(jobs, active)
  }
  return active.get(game.id) ?? shelf
}
