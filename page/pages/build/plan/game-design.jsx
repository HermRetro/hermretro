import { Codicon, useState } from '#sdk'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { AssetImage } from '#pages/build/assets/images.js'
import { projectPiece } from '#pages/build/viewer/pieces.js'
import { Pin } from '#pages/build/player/pin-editor.jsx'
import { isApproval, savedCard, selectedOption, soundStage, STAGE_NAMES } from './plan-view.js'
import { LiveTopics } from './topics.jsx'
import { Palette } from './plan-cards.js'

export const labels = {
  ...STAGE_NAMES,
  brief: 'Game brief',
  style: 'Art style',
  art: 'Game art',
  level: 'Playtest',
  levels: 'Level layouts',
  sound: 'Sound'
}
function kept(plan, key) {
  const value = plan.audio?.[key]
  const options = plan.cards[soundStage(plan)]?.sounds[key] ?? []
  return (Array.isArray(value) ? value : [value]).map((i) => options[i]).filter(Boolean)
}
function soundCount(plan) {
  return ['music', 'effects']
    .filter((k) => plan.audio?.[k] != null)
    .map((k) => {
      if (plan.audio[k] === 'auto') return k === 'music' ? 'Music delegated' : 'Effects delegated'
      const count = kept(plan, k).length
      return count + ' ' + (k === 'music' ? 'track' : 'effect') + (count === 1 ? '' : 's')
    })
    .join(' · ')
}
export function Controls({ game, plan }) {
  const controls = Object.entries(game?.card?.controls ?? {}).map(([button, action]) => ({ button, action }))
  return (controls.length ? controls : (plan.cards.brief?.controls ?? [])).map(({ button, action }, i) => (
    <div className="cs-gd-line" key={i}>
      {action}
      <span className="cs-grow" />
      <kbd>{button}</kbd>
    </div>
  ))
}
function Cast({ game, limit = 4 }) {
  const assets = useProjectAssets(game?.id, game?.sourceDigest)
  const sprites = assets && assets.filter((a) => a.kind === 'sprite')
  return sprites?.length ? (
    <div className="cs-gd-cast">
      {sprites.slice(0, limit).map((asset) => (
        <span key={asset.path}>
          <AssetImage asset={projectPiece(asset)} />
          {asset.name}
        </span>
      ))}
    </div>
  ) : null
}

export function GameDesign({ game, plan, close, edit, decisions, steer }) {
  const brief = savedCard(plan, 'brief')
  const level = savedCard(plan, 'level')
  const levels = savedCard(plan, 'levels')
  const style = selectedOption(plan, 'style')
  const details = brief?.details ?? []
  const sound = !plan.continuous && soundCount(plan)
  const maps = levels?.options ?? []
  const [expanded, expand] = useState(null)
  const [showSounds, toggleSounds] = useState(false)
  return (
    <aside className="cs-b-pm-sheet cs-gd-design open" aria-label="Game design">
      <h3>
        Game design
        <span className="cs-grow" />
        <button aria-label="Edit game design" onClick={edit}>
          <Codicon name="edit" />
        </button>
        <button aria-label="Close game design" onClick={close}>
          <Codicon name="close" />
        </button>
      </h3>
      <div className="cs-gd-identity">
        {style?.image && <img src={style.image} alt={style.name} />}
        <div>
          <strong>{plan.gameName ?? brief?.title ?? game?.title}</strong>
          <p>
            {details
              .filter((d) => /^(genre|players)$/i.test(d.name))
              .map((d) => d.text)
              .join(' · ') || style?.name}
          </p>
          {style?.image && <Palette image={style.image} />}
        </div>
      </div>
      {steer && <LiveTopics plan={plan} save={steer} key={JSON.stringify([plan.openTopics, plan.finish])} />}
      {brief && (
        <section>
          <b>Goal</b>
          <p>{brief.summary}</p>
        </section>
      )}
      {game && (
        <section className="cs-gd-sprites">
          <b>Cast</b>
          <Cast game={game} />
        </section>
      )}
      {(brief || (plan.live && Object.keys(game?.card?.controls ?? {}).length > 0)) && (
        <section>
          <b>Controls</b>
          <Controls game={game} plan={plan} />
        </section>
      )}
      {(level || maps.length > 0) && (
        <section>
          <b>{plan.continuous ? 'Playtests and maps' : 'Levels'}</b>
          {[level, ...maps].map(
            (entry, i) =>
              entry && (
                <div key={i}>
                  <button className="cs-gd-line" disabled={!entry.image} onClick={() => expand(expanded === i ? null : i)}>
                    {entry.image ? <img src={entry.image} alt="" /> : String(i + 1).padStart(2, '0')} {entry.name || (plan.continuous ? 'Playtest' : 'First level')}
                    <span className="cs-grow" />
                    {entry.image ? (
                      <Codicon name={expanded === i ? 'chevron-down' : 'chevron-right'} />
                    ) : (
                      plan.approved.includes('level') && <Codicon name="check" />
                    )}
                  </button>
                  {expanded === i && <img className="cs-gd-map" alt={entry.name} src={entry.image} />}
                </div>
              )
          )}
        </section>
      )}
      {sound && (
        <section>
          <b>Sound</b>
          <button className="cs-gd-line" onClick={() => toggleSounds(!showSounds)}>
            <Codicon name="unmute" />
            {sound}
            <span className="cs-grow" />
            <Codicon name={showSounds ? 'chevron-down' : 'chevron-right'} />
          </button>
          {showSounds && <SoundList plan={plan} />}
        </section>
      )}
      {plan.decisions?.filter(row => !['brief', 'level', 'levels'].includes(row.kind)).map(({ topic, value, by, kind, effect }, i) => (
        <section key={'decision' + i}>
          <b>{topic === kind ? labels[kind] : topic} · {by === 'agent' ? 'HermRetro' : 'You'}</b>
          <p>{value}{effect && ' · ' + effect}</p>
        </section>
      ))}
      {plan.sheet.map(({ section, text }, i) => (
        <section key={i}>
          <b>{section}</b>
          <p>{text}</p>
        </section>
      ))}
      {details
        .filter((d) => !/^(genre|players)$/i.test(d.name))
        .map(({ name, text }, i) => (
          <section key={i}>
            <b>{name}</b>
            <p>{text}</p>
          </section>
        ))}
      {decisions && <button onClick={decisions}>Your decisions</button>}
    </aside>
  )
}
export function SoundList({ plan }) {
  return ['music', 'effects'].flatMap((k) =>
    kept(plan, k).map((cue, i) => (
      <div key={k + i} className="cs-gd-line">
        {cue.name}
        <span className="cs-grow" />
        {cue.scene}
      </div>
    ))
  )
}
export function Decision({ plan, stage, game, children }) {
  const option = selectedOption(plan, stage)
  const card = plan.cards[stage]
  const value =
    {
      brief: card?.title,
      art: 'Cast and scenery',
      level: card?.name ?? 'First level',
      levels: card?.options?.map((o) => o.name).join(' · '),
      presentation: ['title', 'cover'].map((k) => selectedOption(plan, k)?.name).join(' · '),
      sound: soundCount(plan)
    }[stage] ?? option?.name
  return (
    <div className="cs-gd-choice">
      <Codicon name="check" size={16} />
      <div>
        <b>{labels[stage]}</b>
        {value}
      </div>
      {card?.previous && (
        <span>
          <Codicon name="history" size={14} />2 versions
        </span>
      )}
      <span className="cs-grow" />
      {option?.image && (
        <>
          <Palette image={option.image} />
          <img src={option.image} alt="" />
        </>
      )}
      {stage === 'art' && game && <Cast game={game} limit={2} />}
      {stage === 'sound' && <Codicon name="unmute" />}
      {children}
    </div>
  )
}

export function GuidedMessage({ plan, user, children }) {
  if (plan.continuous && user.text?.startsWith('My picks\n1. ')) {
    const picks = user.text.slice('My picks\n1. '.length).split(/\n[2-5]\. /)
    return (
      <details className="cs-gd-receipt">
        <summary>
          <Codicon name="check" size={16} />
          <strong>My picks</strong>
          <span className="cs-gd-picks">{picks.join(' · ')}</span>
          <Codicon name="chevron-down" />
        </summary>
        {children}
      </details>
    )
  }
  if (user.text?.startsWith('Playtest feedback · ')) return <FeedbackReceipt user={user}>{children}</FeedbackReceipt>
  return (
    <DecisionReceipt plan={plan} user={user}>
      {children}
    </DecisionReceipt>
  )
}

function DecisionReceipt({ plan, user, children }) {
  const text = user.text ?? ''
  if (!isApproval(text)) return children
  const stage = text.startsWith('Approved: playtest') ? 'level' : plan.all.find(
    (k) =>
      text.startsWith('Approved: ' + STAGE_NAMES[k].toLowerCase() + '.') ||
      text.startsWith('Approved: ' + STAGE_NAMES[k].toLowerCase() + ' (')
  )
  if (!stage) return children
  // A revisited stage may now have different artwork or a different title.
  const value = text.match(/\((.*)\)\./)?.[1]
  if (stage === 'art' && value && /^\d+ (?:tracks?|effects?)/.test(value)) {
    return (
      <>
        {value.split(' · ').map((part) => (
          <details className="cs-gd-receipt" key={part}>
            <summary>
              <Codicon name="check" size={16} />
              <Codicon name={part.includes('track') ? 'pulse' : 'unmute'} />
              <strong>{part.includes('track') ? 'Music' : 'Sound effects'}</strong>
              {part}
              <span className="cs-grow" />
              <Codicon name="chevron-down" />
            </summary>
            {children}
          </details>
        ))}
      </>
    )
  }
  return (
    <details className="cs-gd-receipt">
      <summary>
        <Codicon name="check" size={16} />
        <strong>{labels[stage]}</strong>
        {value}
        <span className="cs-grow" />
        <Codicon name="chevron-down" />
      </summary>
      {children}
    </details>
  )
}
function FeedbackReceipt({ user, children }) {
  const pin = user.text?.match(/^Playtest feedback · [^\n]+\n\n1\. Report issue \(pin at x=(\d+), y=(\d+) on the 160×144 screen\)\n(.+)$/)
  const frame = user.attachments?.[0]?.image
  return pin && frame && user.attachments.length === 1 ? (
    <div className="cs-b-user cs-gd-feedback">
      <div>
        <img src={frame} alt="Pinned frame" />
        <Pin point={{ x: Number(pin[1]), y: Number(pin[2]) }} />
      </div>
      {pin[3]}
    </div>
  ) : (
    children
  )
}
