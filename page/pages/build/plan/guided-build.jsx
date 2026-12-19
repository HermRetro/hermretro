import { Codicon } from '#sdk'
import { Slot } from '#core/slots.js'
import { Cartridge } from '#areas/games/index.js'
import { canPlayInBuild } from '#pages/build/player/play-card.js'
import { AssetImage } from '#pages/build/assets/images.js'
import { projectPiece } from '#pages/build/viewer/pieces.js'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { Card, Primary } from './guided-review.jsx'
import { selectedOption } from './plan-view.js'
import { doing } from './build-progress.js'

function Ready({ ctx, game, hardwareOn, onPlay, onShowGames, plan }) {
  const title = selectedOption(plan, 'title')
  const controls = Object.entries(game.card?.controls ?? {}).filter(([, action]) => typeof action === 'string' && action.trim())
  return (
    <Card
      label="Ready to play"
      title={game.title}
      actions={
        <>
          <button onClick={onShowGames}>Show in Games</button>
          <Slot name="build.gameActions" props={{ ctx, game, busy: false }} />
          <span className="cs-grow" />
          <Slot name="emulator.barActions" props={{ ctx, game, hardwareOn }} />
          {canPlayInBuild(game) && <Primary onClick={onPlay}>Play</Primary>}
        </>
      }
    >
      <div className="cs-b-pm-card cs-b-pm-ready">
        <Cartridge disabled game={game} label={game.title} title={game.title} />
        {title?.image && <img alt={title.name} src={title.image} />}
        <dl className="cs-b-pm-rows">
          {controls.flatMap(([button, action]) => [
            <dt key={button}>
              <kbd>{button}</kbd>
            </dt>,
            <dd key={button + '-action'}>{action}</dd>
          ])}
        </dl>
      </div>
    </Card>
  )
}

function Meter({ game, tasks }) {
  const assets = useProjectAssets(game?.id, game?.sourceDigest)
  const sprite = assets && assets.find(asset => asset.kind === 'sprite')
  return (
    <div className="cs-gd-meter">
      {sprite && <AssetImage asset={projectPiece(sprite)} />}
      {tasks.length ? tasks.map((task, i) => <i key={i} className={task.state} />) : <i className="now" />}
    </div>
  )
}

export function GuidedBuild(props) {
  const { game, plan, chat, busy, builds, work, onWork, onPlay, send, stop } = props
  const { tasks } = plan
  const done = tasks.filter(task => task.state === 'done').length
  const failed = game?.state === 'failed' || builds.at(-1)?.state === 'failed' || tasks.some(task => task.state === 'failed')
  if (!busy && plan.delivered && game?.state === 'ready') return <Ready {...props} />
  const title = busy ? 'Building ' + (game?.title ?? plan.cards.brief?.title ?? 'the game') : failed ? 'Build failed' : 'Build paused'
  return (
    <Card
      label={tasks.length ? 'Build · ' + done + ' of ' + tasks.length : 'Build'}
      title={title}
      actions={
        <>
          <button onClick={onWork}>{work ? 'Hide details' : failed ? 'Show log' : 'Show details'}</button>
          <span className="cs-grow" />
          {!busy && canPlayInBuild(game) && <button onClick={onPlay}>Play last build</button>}
          {busy ? (
            <button onClick={stop}>Stop</button>
          ) : (
            <Primary onClick={() => send(failed ? 'Fix the failed build and retry.' : 'Continue building my game.')}>
              {failed ? 'Fix and retry' : 'Continue'}
            </Primary>
          )}
        </>
      }
    >
      <Meter game={game} tasks={tasks} />
      <ul className="cs-b-pm-jobs">
        {tasks.map((task, i) => (
          <li className={task.state} key={i}>
            <div>{task.name}</div>
            {task.state === 'done' && <Codicon name="check" size={14} />}
            <em>{task.state === 'now' ? (busy ? doing(chat) : failed ? 'Failed' : 'Paused') : task.state}</em>
          </li>
        ))}
      </ul>
    </Card>
  )
}
