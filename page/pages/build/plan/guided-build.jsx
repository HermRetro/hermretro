import { Codicon } from '#sdk'
import { Slot } from '#core/slots.js'
import { Cartridge } from '#areas/games/index.js'
import { selectedOption } from './plan-view.js'
import { Controls } from './game-design.jsx'
import { canPlayInBuild } from '#pages/build/player/play-card.js'
import { AssetImage } from '#pages/build/assets/images.js'
import { projectPiece } from '#pages/build/viewer/pieces.js'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { Card, Primary } from './review-card.jsx'
import { doing } from './build-progress.js'
import { OpenTopics } from './topics.jsx'

function Ready({ ctx, game, hardwareOn, onShowGames, onPlay, plan }) {
  const title = game.displayTitle || game.title
  const screen = selectedOption(plan, 'title') ?? selectedOption(plan, 'style')
  const play = canPlayInBuild(game) ? onPlay : null
  return (
    <div className="cs-gd-ready cs-b-pm-ready">
      <Card
        label="Ready to play"
        title={title}
        actions={
          <>
            <button onClick={onShowGames}>Show in Games</button>
            <span className="cs-grow" />
            <Slot name="build.gameActions" props={{ ctx, game, busy: false }} />
            <Slot name="emulator.barActions" props={{ ctx, game, hardwareOn, label: 'Install on Chromatic' }} />
            {play && (
              <button className="go cs-b-pc-go" onClick={play}>
                Play
                <Codicon name="triangle-right" size={15} />
              </button>
            )}
          </>
        }
      >
        <div className="cs-gd-reveal">
          <div className="cs-gd-shine">
            <Cartridge game={game} title={title} label={play ? 'Play ' + title : title} onClick={play} disabled={!play} />
            {Array.from({ length: 25 }, (_, i) => (
              <b aria-hidden="true" key={i} style={{ left: ((i * 31 + 4) % 96) + '%', top: ((i * 17 + 2) % 94) + '%' }}>
                {i % 3 ? '✦' : '▪'}
              </b>
            ))}
          </div>
          <div>
            {screen?.image && <img src={screen.image} alt={screen.name} />}
            <Controls plan={plan} game={game} />
          </div>
        </div>
      </Card>
    </div>
  )
}

function Meter({ game, tasks }) {
  const assets = useProjectAssets(game?.id, game?.sourceDigest)
  const sprite = assets && assets.find((asset) => asset.kind === 'sprite')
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
  const done = tasks.filter((task) => task.state === 'done').length
  const failed = game?.state === 'failed' || builds.at(-1)?.state === 'failed' || tasks.some((task) => task.state === 'failed')
  if (!busy && plan.delivered && game?.state === 'ready') return <Ready {...props} />
  const title = busy ? 'Building ' + (plan.gameName ?? game?.title ?? plan.cards.brief?.title ?? 'the game') : failed ? 'Build failed' : 'Build paused'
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
      <OpenTopics plan={plan} send={send} />
      {tasks.length > 0 && (
        <ul className="cs-b-pm-jobs">
          {tasks.map((task, i) => (
            <li className={task.state} key={i}>
              <div>{task.name}</div>
              {task.state === 'done' && <Codicon name="check" size={14} />}
              <em>{task.state === 'now' ? (busy ? doing(chat) : failed ? 'Failed' : 'Paused') : task.state}</em>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
