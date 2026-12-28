import { Codicon, useState } from '#sdk'
import { Palette } from './plan-cards.js'
import { selectedOption, soundStage } from './plan-view.js'
import { Decision, SoundList, labels } from './game-design.jsx'
import { Card, Primary } from './review-card.jsx'

const name = (stage) => labels[stage]

export function Decisions(props) {
  const { plan, game, change, back, onSave, onRevisit, send } = props
  const [editing, edit] = useState(false)
  const [history, show] = useState(false)
  if (!plan.continuous) return <PreviousDecisions {...props} />
  if (plan.live && !plan.decisions.length) return <Preferences later={plan.all} skip={plan.delegated} save={onSave} back={back} />
  if (editing) return <Preferences later={plan.live ? plan.all : plan.all.slice(1)} skip={plan.delegated} save={onSave} back={() => edit(false)} />
  const entries = history ? plan.history : plan.decisions
  return (
    <Card
      label={plan.gameName ?? game?.title ?? plan.cards.brief?.title}
      title={history ? 'Earlier choices' : 'Your decisions'}
      actions={
        <>
          <button onClick={() => edit(true)}>Reviews</button>
          {plan.history?.length > 0 && <button onClick={() => show(!history)}>{history ? 'Current' : 'History'}</button>}
          <span className="cs-grow" />
          <Primary onClick={back}>Back to chat</Primary>
        </>
      }
    >
      <div>
        {entries.map(({ kind, by, topic, value }, index) => {
          const title = topic === kind ? labels[kind] : topic
          const fresh = ['level', 'sound', 'art', 'note'].includes(kind) || (by === 'agent' && kind !== 'question')
          const revisit = () => {
            if (!fresh) return onRevisit(kind, index)
            back()
            void send('Revisit ' + title + ' with me. Show a fresh Guided review of just that decision.')
          }
          return (
            <div className="cs-gd-choice cs-gd-record" key={index}>
              <Codicon name={history ? 'history' : 'check'} size={16} />
              <div>
                <b>{title} · {by === 'user' ? 'You' : 'HermRetro'}</b>
                {value}
              </div>
              {change && !history && (
                <button onClick={revisit}>
                  Revisit
                  <Codicon name="chevron-right" size={13} />
                </button>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export function Preferences({ later, skip, save, back }) {
  const [value, set] = useState(skip)
  return (
    <Card
      label="Guided"
      title="Choose your reviews"
      actions={
        <>
          <button onClick={() => set([])}>Review all</button>
          <span className="cs-grow" />
          <button onClick={back}>Cancel</button>
          <Primary onClick={() => save(value)}>Save choices</Primary>
        </>
      }
    >
      <div>
        {later.map((stage) => (
          <div key={stage} className="cs-gd-row">
            {name(stage)}
            <span className="cs-grow" />
            <div className="cs-gd-toggle">
              {['Review', 'HermRetro'].map((text, i) => (
                <button
                  key={text}
                  aria-pressed={value.includes(stage) === Boolean(i)}
                  onClick={() => set([...value.filter((k) => k !== stage), ...(i ? [stage] : [])])}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function PreviousDecisions({ plan, game, change, back, onRevisit }) {
  const [confirm, setConfirm] = useState(null)
  const stage = confirm === 'sound' ? soundStage(plan) : confirm
  const decisions = plan.approved
    .filter((key) => key !== 'levels' || plan.cards.levels?.options?.length)
    .flatMap((k) => (k === soundStage(plan) && Object.keys(plan.audio).length ? [k, 'sound'] : [k]))
  const previous = plan.cards.style?.previous
  const current = selectedOption(plan, 'style')
  const later = decisions.slice(decisions.indexOf(stage))
  return (
    <Card
      label={plan.gameName ?? game?.title ?? plan.cards.brief?.title}
      title={confirm ? 'Revisit ' + labels[confirm].toLowerCase() + '?' : 'Your decisions'}
      actions={
        <>
          <button onClick={confirm ? () => setConfirm(null) : back}>{confirm ? 'Cancel' : 'Back to chat'}</button>
          <span className="cs-grow" />
          {confirm ? (
            <Primary onClick={() => onRevisit(stage)}>Reopen {labels[stage].toLowerCase()}</Primary>
          ) : (
            <Primary onClick={back}>{plan.delivered ? 'Back to game' : 'Continue review'}</Primary>
          )}
        </>
      }
    >
      {confirm ? (
        <div>
          {stage === 'style' && current ? (
            <div className="cs-gd-versions">
              {[previous, current].map(
                (o, i) =>
                  o && (
                    <div key={i}>
                      {o.image && <img src={o.image} alt={o.name} />}
                      <div>
                        <b>{i ? 'Current' : 'Earlier'}</b>
                        <strong>{o.name}</strong>
                        {o.image && <Palette image={o.image} />}
                      </div>
                    </div>
                  )
              )}
            </div>
          ) : confirm === 'sound' ? (
            <SoundList plan={plan} />
          ) : (
            <Decision plan={plan} game={game} stage={stage} />
          )}
          <div className="cs-gd-meta">Review again</div>
          <div className="cs-gd-path">
            {later.map((k, i) => (
              <span key={k}>
                {i > 0 && <Codicon name="arrow-right" size={14} />}
                {labels[k]}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div>
          {decisions.map((key) => (
            <Decision key={key} stage={key} game={game} plan={plan}>
              {change && (
                <button onClick={() => setConfirm(key)}>
                  Revisit
                  <Codicon name="chevron-right" size={13} />
                </button>
              )}
            </Decision>
          ))}
        </div>
      )}
    </Card>
  )
}
