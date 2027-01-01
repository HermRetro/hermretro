import { APPROVED, PICKED_STAGES, STAGE_NAMES } from './plan-view.js'

export function approvalMessage(plan, { pick, rest, audio, topics }, builds) {
  const card = plan.cards[plan.shown]
  let choice = PICKED_STAGES.includes(plan.shown) ? card?.options?.[pick]?.name : null
  if (plan.shown === 'brief' && topics?.length && !rest) choice = 'ask me about ' + topics.join(', ')
  const muted = Object.entries(audio ?? {}).flatMap(([key, kept]) =>
    (card?.sounds?.[key] ?? []).filter((_, index) => kept === 'off' || (Array.isArray(kept) && !kept.includes(index))).map((cue) => cue.name)
  )
  if (plan.guided && ['art', 'sound'].includes(plan.shown) && audio) {
    choice = Object.entries(audio)
      .map(([key, indices]) => {
        if (indices === 'auto') return key === 'music' ? 'Music delegated' : 'Effects delegated'
        const count = indices === 'off' ? 0 : Array.isArray(indices) ? indices.length : 1
        return count + ' ' + (key === 'music' ? 'track' : 'effect') + (count === 1 ? '' : 's')
      })
      .join(' · ')
  }
  if (plan.guided && plan.shown === 'level') {
    const build = builds.findLast((entry) => entry.state === 'built')
    choice = [card.name, build && 'Build ' + String(build.n).padStart(2, '0')]
      .filter(Boolean)
      .join(' · ')
  }
  if (muted.length) choice = [choice, 'Muted: ' + muted.join(', ')].filter(Boolean).join(' · ')
  if (plan.shown === 'presentation') {
    const { title, cover } = pick
    choice = `title #${title + 1} ${card.title[title].name}, cover #${cover + 1} ${card.cover[cover].name}`
  }
  if (card?.topic) choice = [card.topic, choice].filter(Boolean).join(' · ')
  const label = plan.continuous && plan.shown === 'level' ? 'Playtest' : STAGE_NAMES[plan.shown]
  const what = `${label.toLowerCase()}${choice ? ` (${choice})` : ''}`

  return rest ? `${APPROVED}${what}. Skip the rest of the reviews and build the game.` : `${APPROVED}${what}.`
}
