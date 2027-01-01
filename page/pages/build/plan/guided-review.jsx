import { Codicon, useState } from '#sdk'
import { ArtCard, notesMessage } from './art-card.js'
import { BriefCard, OptionsCard } from './plan-cards.js'
import { STAGE_NAMES, PICKED_STAGES } from './plan-view.js'
import { PlaytestInvite } from './playtest-invite.jsx'
import { Decisions, Preferences } from './decisions.jsx'
import { Sound } from './sound.jsx'
import { AssetPopup, useAssetPopup } from '#pages/build/viewer/asset-popup.js'
import { OpenAsset } from '#pages/build/viewer/stage.js'
import { Card, Primary, Tabs } from './review-card.jsx'
import { BriefChoices, BriefTitle } from './examples/brief-choices.jsx'
import { useBriefTopics } from './topics.jsx'

const name = (stage) => (stage === 'level' ? 'Playtest' : STAGE_NAMES[stage])
const soundNames = { music: 'Music', effects: 'Sound effects' }

function Layouts({ options, first }) {
  const [zoom, setZoom] = useState(null)
  return (
    <div className={'cs-gd-levels' + (zoom == null ? '' : ' zoom')}>
      {options.map(
        (map, i) =>
          (zoom == null || zoom === i) && (
            <button key={i} disabled={!map.image} onClick={() => setZoom(zoom == null ? i : null)}>
              {map.image && <img alt={map.name} src={map.image} />}
              <div className="cs-gd-mix">
                {String(i + first).padStart(2, '0')}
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
  const card = plan.cards[stage]
  const { topics, editor } = useBriefTopics(plan, card)
  const presentation = stage === 'presentation'
  const choices = presentation ? ['title', 'cover'] : PICKED_STAGES.includes(stage) ? [stage] : []
  const [picks, choose] = useState(() => Object.fromEntries(
    choices.filter((key) => (presentation ? card[key] : card.options).length === 1).map((key) => [key, 0])
  ))
  const skip = plan.delegated
  const [asset, inspect] = useAssetPopup(game, game?.session?.storedId, game?.projectRoot)
  const [audio, selectAudio] = useState({})
  const [changes, revise] = useState({})
  const sounds = Object.keys(soundNames).filter((kind) => card.sounds?.[kind]?.length)
  const [tab, setTab] = useState(presentation ? 'title' : stage === 'sound' ? sounds[0] : stage)
  const [draft, edit] = useState('')
  const back = () => setPanel('')
  const later = plan.live ? plan.all : plan.all.slice(plan.continuous ? 1 : plan.all.indexOf(stage) + 1)
  const remaining = later.filter((k) => !skip.includes(k))
  const brief = stage === 'brief'
  const opening = brief && Array.isArray(plan.interview) && !plan.approved.includes('brief')
  const revisit = opening ? (kind, i) => onRevisit(kind, i, topics) : onRevisit
  const art = stage === 'art'
  const level = stage === 'level'
  const pick = presentation ? picks : (picks[stage] ?? null)
  const ready = choices.every((k) => picks[k] != null) && sounds.every((k) => audio[k] != null)
  const noted = Object.keys(notes).length
  const approve = (rest = false, delegate = false, selection = audio) =>
    onApprove({ pick, rest, delegate, audio: selection, ...(topics ? { topics } : {}) })
  const keepSounds = (_rest, _delegate, selection) => {
    selectAudio(selection)
    setTab(stage)
  }
  if (decisions) return <Decisions {...{game, plan, onSave, send}} onRevisit={revisit} change={!noted} back={closeDecisions} />
  if (panel === 'preferences') return <Preferences {...{ later, skip, back }} save={onSave} />
  if (panel === 'finish')
    return (
      <Card
        label={name(stage)}
        title={plan.continuous ? 'Finish this request?' : 'Approve and finish the game?'}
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
          {!plan.continuous && <div className="cs-gd-meta">HermRetro decides</div>}
          {!plan.continuous && later.map((k) => (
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
        {...{ ctx, game, builds, plan, played, approve, send, chat, change }}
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
  ) : stage === 'proposal' ? (
    <div>{card.summary}</div>
  ) : stage === 'levels' ? (
    <Layouts options={card.options} first={plan.continuous ? 1 : 2} />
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
      : card.topic ?? ({ art: 'Game art', style: 'Art style', levels: 'Level layouts' }[stage] ?? name(stage))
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
            : choices.length && pick != null
              ? 'Use ' + card.options[pick].name
              : 'Approve'
  const review = (
    <Card
      hidden={Boolean(asset)}
      label={label}
      title={opening ? <BriefTitle cover={plan.briefCover} title={title} /> : title}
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
              <>
                <button onClick={() => send('Show new ' + (presentation ? tab : card.topic || stage) + ' options for this review.')}>New options</button>
                {plan.continuous && <button onClick={change}>Request changes</button>}
              </>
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
      {opening && <BriefChoices plan={plan} onRevisit={revisit} />}
      {editor}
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
