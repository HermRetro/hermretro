import { Codicon, useState } from '#sdk'
import { ArtCard, notesMessage } from './art-card.js'
import { BriefCard, LevelCard, OptionsCard } from './plan-cards.js'
import { STAGE_NAMES, selectedOption } from './plan-view.js'
import { Sound } from './sound.jsx'
import { AssetPopup } from '#pages/build/viewer/asset-popup.js'
import { OpenAsset } from '#pages/build/viewer/stage.js'
import { canPlayInBuild } from '#pages/build/player/play-card.js'

export function Card({ label, title, children, actions, compact = false, hidden = false }) {
  return (
    <section hidden={hidden} aria-label={compact ? title : undefined} className={'cs-gd-review' + (compact ? ' cs-gd-playing' : '')}>
      {!compact && <header>
        <div className="cs-gd-meta">{label}</div>
        <h2>{title}</h2>
      </header>}
      {children}
      {actions && <footer className="cs-b-pm-review">{actions}</footer>}
    </section>
  )
}

export function Primary({ disabled, onClick, children }) {
  return (
    <button type="button" className="go" disabled={disabled} onClick={onClick}>
      {children}
      <Codicon name="triangle-right" size={15} />
    </button>
  )
}

export function Tabs({ items, current, onPick }) {
  return (
    <div className="cs-gd-tabs">
      {Object.entries(items).map(([key, label]) => (
        <button type="button" key={key} aria-pressed={key === current} onClick={() => onPick(key)}>
          {label}
        </button>
      ))}
    </div>
  )
}

const name = stage => (stage === 'level' ? 'Playtest' : STAGE_NAMES[stage])
const soundNames = { music: 'Music', effects: 'Sound effects' }

function Decisions({ plan, change, back, onRevisit }) {
  const [confirm, setConfirm] = useState(null)
  const later = plan.all.slice(plan.all.indexOf(confirm) + 1).filter(key => plan.cards[key] || plan.delegated.includes(key))
  const decisions = plan.approved.filter(key => key !== 'levels' || plan.cards.levels?.options?.length)
  return (
    <Card
      label="Guided"
      title={confirm ? 'Revisit ' + name(confirm) + '?' : 'Your decisions'}
      actions={
        <>
          <button onClick={confirm ? () => setConfirm(null) : back}>{confirm ? 'Cancel' : 'Back'}</button>
          <span className="cs-grow" />
          {confirm && <Primary onClick={() => onRevisit(confirm)}>Reopen review</Primary>}
        </>
      }
    >
      {confirm ? (
        <div>
          <div className="cs-gd-meta">Review again</div>
          {[confirm, ...later].map(k => (
            <div className="cs-gd-row" key={k}>
              {name(k)}
            </div>
          ))}
        </div>
      ) : (
        <div>
          {decisions.map(stage => {
            const card = plan.cards[stage]
            const entries = stage === 'presentation' ? ['title', 'cover'] : [stage]
            return (
              <div className="cs-gd-row" key={stage}>
                {name(stage)}
                <span className="cs-grow" />
                {entries.map(k => {
                  const option = selectedOption(plan, k)
                  return option ? (
                    <span key={k}>
                      {option.image && <img alt="" src={option.image} />}
                      {option.name}
                    </span>
                  ) : null
                })}
                {stage === 'brief' && card.title}
                {stage === 'art' &&
                  Object.entries(plan.audio).map(([kind, i]) => (
                    <span key={kind}>{i === 'off' ? 'No ' + soundNames[kind].toLowerCase() : card.sounds[kind][i].name}</span>
                  ))}
                {stage === 'level' && card.tuning?.map(t => t.value).join(' · ')}
                {change && <button onClick={() => setConfirm(stage)}>Revisit</button>}
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )
}

function Preferences({ later, skip, save, back }) {
  const [value, set] = useState(skip)
  return (
    <Card
      label="Game brief"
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
        {later.map(stage => (
          <div key={stage} className="cs-gd-row">
            {name(stage)}
            <span className="cs-grow" />
            <div className="cs-gd-toggle">
              {['Review', 'HermRetro'].map((text, i) => (
                <button
                  key={text}
                  aria-pressed={value.includes(stage) === Boolean(i)}
                  onClick={() => set([...value.filter(k => k !== stage), ...(i ? [stage] : [])])}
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

export function GuidedReview({
  plan,
  game,
  chat,
  since,
  notes,
  setNotes,
  onSave,
  onStale,
  onApprove,
  onRevisit,
  decisions,
  closeDecisions,
  send,
  playing,
  onPlay
}) {
  const stage = plan.shown
  const [panel, setPanel] = useState('')
  const [picks, choose] = useState({})
  const skip = plan.delegated
  const [asset, inspect] = useState(null)
  const [audio, selectAudio] = useState({})
  const [tab, setTab] = useState(stage === 'presentation' ? 'title' : 'art')
  const [draft, edit] = useState('')
  const back = () => setPanel('')
  const later = plan.all.slice(plan.all.indexOf(stage) + 1)
  const remaining = later.filter(k => !skip.includes(k))
  const brief = stage === 'brief'
  const presentation = stage === 'presentation'
  const art = stage === 'art'
  const level = stage === 'level'
  const card = plan.cards[stage]
  const sounds = Object.keys(soundNames).filter(kind => card.sounds?.[kind]?.length)
  const choices = presentation ? ['title', 'cover'] : stage === 'style' ? ['style'] : []
  const pick = presentation ? picks : (picks.style ?? null)
  const ready = choices.every(k => picks[k] != null) && sounds.every(k => audio[k] != null)
  const noted = Object.keys(notes).length
  const approve = (rest = false, delegate = false) => onApprove({ pick, rest, delegate, audio })
  if (decisions) return <Decisions plan={plan} change={!noted} back={closeDecisions} onRevisit={onRevisit} />
  if (panel === 'preferences') return <Preferences {...{ later, skip, back }} save={onSave} />
  if (panel === 'finish')
    return (
      <Card
        label={name(stage)}
        title="Approve and finish the game?"
        actions={
          <>
            <button onClick={back}>Cancel</button>
            <span className="cs-grow" />
            <Primary onClick={() => approve(true)}>Approve and build</Primary>
          </>
        }
      >
        <div>
          <div className="cs-gd-meta">Approve now</div>
          <div className="cs-gd-row">
            {name(stage)} <Codicon name="check" />
          </div>
          <div className="cs-gd-meta">HermRetro decides</div>
          {later.map(k => (
            <div key={k} className="cs-gd-row">
              {name(k)}
            </div>
          ))}
        </div>
      </Card>
    )
  if (panel === 'change')
    return (
      <Card
        label={name(stage)}
        title="Request changes"
        actions={
          <>
            <button onClick={back}>Cancel</button>
            <span className="cs-grow" />
            <Primary disabled={!draft.trim()} onClick={() => send(draft.trim())}>
              Send
            </Primary>
          </>
        }
      >
        <textarea aria-label="Requested changes" autoFocus value={draft} onChange={e => edit(e.target.value)} />
      </Card>
    )
  const change = () => setPanel('change')
  const next = presentation ? choices.find(k => k !== tab && picks[k] == null) : art ? sounds.find(k => k !== tab && audio[k] == null) : null
  const canAdvance = presentation ? picks[tab] != null : tab === 'art' || audio[tab] != null
  const option = tab === 'art' ? stage : tab
  const body = brief ? (
    <BriefCard brief={card} inline />
  ) : art ? (
    <OpenAsset.Provider value={inspect}>
      {sounds.length > 0 && (
        <Tabs items={{ art: 'Game art', ...Object.fromEntries(sounds.map(k => [k, soundNames[k]])) }} current={tab} onPick={setTab} />
      )}
      {tab === 'art' ? (
        <ArtCard {...{ game, notes, since }} />
      ) : (
        <Sound key={tab} kind={tab} options={card.sounds[tab]} pick={audio[tab]} choose={i => selectAudio({ ...audio, [tab]: i })} />
      )}
    </OpenAsset.Provider>
  ) : level ? (
    !playing && (
      <div>
        {canPlayInBuild(game) && <button onClick={onPlay}>Play</button>}
        <LevelCard
          tuning={card.tuning}
          onEdit={t => {
            edit('Change ' + t.name + ' from ' + t.value + ' to ')
            change()
          }}
        />
      </div>
    )
  ) : (
    <div>
      {presentation && <Tabs items={{ title: 'Title screen', cover: 'Cartridge' }} current={tab} onPick={setTab} />}
      <OptionsCard
        stage={option}
        options={presentation ? card[tab] : card.options}
        pick={picks[option]}
        inline
        onPick={choices.length ? i => choose({ ...picks, [option]: i }) : null}
      />
    </div>
  )
  const label = brief ? 'Game brief' : presentation ? 'Presentation' : level ? 'Playtest' : (game?.title ?? plan.cards.brief?.title)
  const title = brief
    ? card.title
    : presentation
      ? (game?.title ?? plan.cards.brief?.title)
      : level
        ? 'First level'
        : { art: 'Game art', style: 'Art style', levels: 'Level layouts' }[stage]
  const submit = next
    ? 'Choose ' + (soundNames[next]?.toLowerCase() ?? next)
    : presentation
      ? 'Approve both'
      : brief
        ? 'Approve brief'
        : stage === 'style' && pick != null
          ? 'Use ' + card.options[pick].name
          : 'Approve'
  const review = (
    <Card
      hidden={Boolean(asset)}
      label={label}
      compact={level && playing}
      title={title}
      actions={
        noted ? (
          <>
            <button
              onClick={() => {
                const [path, note] = Object.entries(notes)[0]
                inspect({ assets: [{ path, name: note.name }], index: 0 })
              }}
            >
              View note
            </button>
            <span className="cs-grow" />
            <Primary onClick={() => send(notesMessage(notes))}>
              Send {noted} {noted === 1 ? 'note' : 'notes'}
            </Primary>
          </>
        ) : (
          <>
            {choices.length || (art && tab !== 'art') ? (
              <button onClick={() => send('Show new ' + (presentation || art ? tab : stage) + ' options for this review.')}>New options</button>
            ) : (
              <button onClick={change}>{brief ? 'Edit brief' : 'Request changes'}</button>
            )}
            <span className="cs-grow" />
            {brief && <button onClick={() => setPanel('preferences')}>Reviews</button>}
            {!brief && <button onClick={() => approve(false, true)}>Decide for me</button>}
            {remaining.length > 0 && (
              <button disabled={!ready} onClick={() => setPanel('finish')}>
                Finish for me
              </button>
            )}
            <Primary disabled={next ? !canAdvance : !ready} onClick={() => (next ? setTab(next) : approve())}>
              {submit}
            </Primary>
          </>
        )
      }
    >
      {body}
    </Card>
  )
  return (
    <>
      {review}
      {asset && (
        <AssetPopup
          {...asset}
          {...{ chat, game, notes, onStale }}
          review={plan.review}
          onNotes={setNotes}
          inline
          onClose={() => inspect(null)}
        />
      )}
    </>
  )
}
