function nodeState(node) {
  if (!node) {
    return { ok: false, label: 'Unknown' }
  }

  const required = parseInt(String(node.required ?? '22'), 10) || 22
  const major = parseInt(String(node.version ?? '').replace(/^v/i, ''), 10)
  const ok = Boolean(node.found) && Number.isFinite(major) && major >= required
  return { ok, required, version: node.found ? node.version : null }
}

const STEP_TITLES = {
  profile: 'Create the hermretro profile',
  toolchain: 'Install the game toolchain'
}

function toolchainState(data, doctor) {
  const report = doctor.data
  const engine = data.engine ?? {}

  if (doctor.isError || (report && !report.ok)) {
    return 'error'
  }

  if (!report) {
    return doctor.verified ? 'done' : 'checking'
  }

  // A gateway waiting for its restart checks the updated engine by the rules of the code it still runs.
  const unverified = engine.verified === false && !data.restart_needed

  return (report.missing_required ?? []).length || (!data.upstream_tools && (!engine.present || unverified)) ? 'todo' : 'done'
}

export function computeSteps({ backend, status, doctor }) {
  const data = backend === 'ok' ? status.data : null

  const states = {
    profile: !data ? 'waiting' : !data.profile || data.profile.is_studio ? 'done' : 'todo',
    toolchain: !data ? 'waiting' : data.skip_gb_tools ? 'done' : nodeState(data.node).ok ? toolchainState(data, doctor) : 'blocked'
  }

  return Object.keys(STEP_TITLES).map(id => ({
    id,
    title: STEP_TITLES[id],
    state: states[id],
    complete: states[id] === 'done'
  }))
}

export const STEP_SHORT = {
  profile: 'Studio profile',
  toolchain: 'Game toolchain'
}
