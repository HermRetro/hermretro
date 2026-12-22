import { Codicon, useState } from '#sdk'
import { useGameImage } from '#areas/games/index.js'
import { AssetImage } from '#pages/build/assets/images.js'
import { canPlayInBuild } from '#pages/build/player/play-card.js'
import { levelReport, playtestChecks } from '#pages/build/player/use-playtest.js'
import { selectedOption } from './plan-view.js'

export function PlaytestInvite({ ctx, game, builds, plan, onPlay, onSounds, approve, send, chat }) {
  const build = builds.findLast((b) => b.state === 'built')
  const image = useGameImage(game, !build?.thumb)
  const preview = (!image?.cover && image?.thumb) || selectedOption(plan, 'style')?.image
  const level = plan.cards.level
  const { pending } = playtestChecks(ctx, game.id, build?.n, levelReport(level))
  const feedback = chat?.items?.some((item) => item.kind === 'user' && item.text?.startsWith('Playtest feedback · '))
  const [started, start] = useState(false)
  const playable = canPlayInBuild(game)
  const follow = feedback || pending.some((item) => item.state === 'fixed')
  return (
    <div className="cs-gd-invite">
      {build?.thumb ? <AssetImage asset={build.thumb} /> : preview ? <img src={preview} alt="" /> : <Codicon name="game" size={32} />}
      <div className="cs-grow">
        <b>Playtest{build && '  /  Build ' + String(build.n).padStart(2, '0')}</b>
        <strong>{level.name || 'First level'}</strong>
        {pending.length > 0 && (
          <span>
            <Codicon name="checklist" size={14} />
            {pending.length} {follow ? 'follow-up' : 'question'}
            {pending.length === 1 ? '' : 's'}
          </span>
        )}
      </div>
      {playable ? (
        <>
          {onSounds && (
            <button className="cs-b-pm-quiet" onClick={onSounds}>
              Sound studio
            </button>
          )}
          {(started || feedback) && (
            <button className="cs-b-pm-quiet" onClick={() => approve()}>
              Approve level
            </button>
          )}
          <button
            className="cs-b-pm-btn go"
            onClick={() => {
              start(true)
              onPlay()
            }}
          >
            <Codicon name="play" size={15} />
            Play Test
          </button>
        </>
      ) : (
        <>
          <button className="cs-b-pm-quiet" onClick={() => approve(false, true)}>
            Decide for me
          </button>
          <button className="cs-b-pm-btn go" onClick={() => send('Rebuild the playable first level and show it for review.')}>
            Rebuild level
          </button>
        </>
      )}
    </div>
  )
}
