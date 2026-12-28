// Read-only. Keep these names in sync with backend/system/experiments.json.
export const FLAGS = Object.freeze({
  discover: { hides: 'the Discover page, submissions and catalogue updates' },
  discover_hosting: { hides: 'temporary hosting consent for Discover releases' },
  guided: { hides: 'the choice of Guided mode for new games' },
  benchmark: { hides: 'the Benchmark page' }
})

export const flagsOn = data => new Set(data?.private_experiments && Array.isArray(data.flags) ? data.flags : [])
