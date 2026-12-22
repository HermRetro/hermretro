import { Codicon, useState } from '#sdk'
import { ArtCard, notesMessage } from './art-card.js'
import { BriefCard, Palette, OptionsCard } from './plan-cards.js'
import { STAGE_NAMES, selectedOption, soundStage } from './plan-view.js'
import { PlaytestInvite } from './playtest-invite.jsx'
import { Decision, SoundList, labels } from './game-design.jsx'
import { Sound } from './sound.jsx'
import { AssetPopup } from '#pages/build/viewer/asset-popup.js'
import { OpenAsset } from '#pages/build/viewer/stage.js'
import { Card, Primary, Tabs } from './review-card.jsx'

const name = (stage) => (stage === 'level' ? 'Playtest' : STAGE_NAMES[stage])
const soundNames = { music: 'Music', effects: 'Sound effects' }

export function Decisions({ plan, game, change, back, onRevisit }) {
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
      label={game?.title ?? plan.cards.brief?.title}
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

function Layouts({ options }) {
  const [zoom, setZoom] = useState(null)
  return (
    <div className={'cs-gd-levels' + (zoom == null ? '' : ' zoom')}>
      {options.map(
        (map, i) =>
          (zoom == null || zoom === i) && (
            <button key={i} disabled={!map.image} onClick={() => setZoom(zoom == null ? i : null)}>
              {map.image && <img alt={map.name} src={map.image} />}
              <div className="cs-gd-mix">
                {String(i + 2).padStart(2, '0')}
                <strong>{map.name}</strong>
                <span className="cs-grow" />
                <Codicon name={zoom == null ? 'screen-full' : 'screen-normal'} />
              </div>
              {map.note && <span>{map.note}</span>}
            </button>
          )
      )}
    </div>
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

export function GuidedReview({
  plan,
  ctx,
  builds,
  onPlay,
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
  send
}) {
  const stage = plan.shown
  const [played, setPlayed] = useState(false)
  const [panel, setPanel] = useState('')
  const [picks, choose] = useState({})
  const skip = plan.delegated
  const [asset, inspect] = useState(null)
  const [audio, selectAudio] = useState({})
  const [changes, revise] = useState({})
  const [tab, setTab] = useState(stage === 'presentation' ? 'title' : stage)
  const [draft, edit] = useState('')
  const back = () => setPanel('')
  const later = plan.all.slice(plan.all.indexOf(stage) + 1)
  const remaining = later.filter((k) => !skip.includes(k))
  const brief = stage === 'brief'
  const presentation = stage === 'presentation'
  const art = stage === 'art'
  const level = stage === 'level'
  const card = plan.cards[stage]
  const sounds = Object.keys(soundNames).filter((kind) => card.sounds?.[kind]?.length)
  const choices = presentation ? ['title', 'cover'] : stage === 'style' ? ['style'] : []
  const pick = presentation ? picks : (picks.style ?? null)
  const ready = choices.every((k) => picks[k] != null) && sounds.every((k) => audio[k] != null)
  const noted = Object.keys(notes).length
  const approve = (rest = false, delegate = false, selection = audio) => onApprove({ pick, rest, delegate, audio: selection })
  const keepSounds = (_rest, _delegate, selection) => {
    selectAudio(selection)
    setTab(stage)
  }
  if (decisions) return <Decisions game={game} plan={plan} change={!noted} back={closeDecisions} onRevisit={onRevisit} />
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
          {later.map((k) => (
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
        <textarea aria-label="Requested changes" autoFocus value={draft} onChange={(e) => edit(e.target.value)} />
      </Card>
    )
  const change = () => setPanel('change')
  if (sounds.includes(tab))
    return (
      <Sound
        key={tab}
        {...{ plan, game, sounds, audio, selectAudio, changes, revise, send }}
        approve={level ? keepSounds : approve}
        kind={tab}
        onTab={setTab}
        finish={!level && remaining.length ? () => setPanel('finish') : null}
      />
    )
  if (level)
    return (
      <PlaytestInvite
        {...{ ctx, game, builds, plan, played, approve, send, chat }}
        onPlay={() => {
          setPlayed(true)
          onPlay()
        }}
        onSounds={sounds.length ? () => setTab(sounds[0]) : null}
      />
    )
  const next = presentation ? choices.find((k) => k !== tab && picks[k] == null) : art ? sounds[0] : null
  const canAdvance = !presentation || picks[tab] != null
  const option = tab
  const body = brief ? (
    <BriefCard brief={card} inline />
  ) : stage === 'levels' ? (
    <Layouts options={card.options} />
  ) : art ? (
    <OpenAsset.Provider value={inspect}>
      <ArtCard {...{ game, notes, since }} guided />
    </OpenAsset.Provider>
  ) : (
    <div>
      {presentation && <Tabs items={{ title: 'Title screen', cover: 'Cartridge' }} current={tab} onPick={setTab} />}
      <OptionsCard
        stage={option}
        options={presentation ? card[tab] : card.options}
        pick={picks[option]}
        inline
        onPick={choices.length ? (i) => choose({ ...picks, [option]: i }) : null}
      />
    </div>
  )
  const label = brief ? 'Game brief' : presentation ? 'Presentation' : (game?.title ?? plan.cards.brief?.title)
  const title = brief
    ? card.title
    : presentation
      ? (game?.title ?? plan.cards.brief?.title)
      : { art: 'Meet the cast', style: 'Art style', levels: 'Level layouts' }[stage]
  const submit = art
    ? 'Use this art'
    : stage === 'levels'
      ? 'Approve layouts'
      : next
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
            {choices.length ? (
              <button onClick={() => send('Show new ' + (presentation ? tab : stage) + ' options for this review.')}>New options</button>
            ) : (
              <button onClick={change}>{brief ? 'Edit brief' : 'Request changes'}</button>
            )}
            <span className="cs-grow" />
            {brief && <button onClick={() => setPanel('preferences')}>Reviews</button>}
            {!brief && <button onClick={() => approve(false, true)}>Decide for me</button>}
            {remaining.length > 0 && !next && (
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
