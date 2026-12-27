import { Codicon, useState } from '#sdk'

import { AssetImage } from '#pages/build/assets/images.js'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { projectPiece } from '#pages/build/viewer/pieces.js'
import { Card, Primary, Tabs } from './review-card.jsx'
import { labels } from './game-design.jsx'
import { selectedOption } from './plan-view.js'
import { sampleRate, usePreview } from './sound-preview.js'

const label = { music: 'Music', effects: 'Sound effects' }
const clock = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
const duration = (clip) => clip ? clip.samples / sampleRate : 0
const length = (clip) => clip ? clock(Math.ceil(duration(clip))) : '–:––'

function Wave({ clip, position }) {
  return (
    <div className="cs-gd-wave" aria-hidden="true">
      {clip?.peaks.map((height, i) => (
        <i
          key={i}
          className={i * duration(clip) < position * clip.peaks.length ? 'heard' : ''}
          style={{ flex: 1, height: Math.max(2, height) + '%' }}
        />
      ))}
    </div>
  )
}

export function Sound(props) {
  const options = props.plan.cards[props.plan.shown].sounds[props.kind]
  return options.some((o) => o.notes) ? <SoundAlternatives {...props} options={options} /> : <Recordings {...props} />
}

// Saved melody cards are alternatives. A gateway still serving them expects one index or silence.
function SoundAlternatives({ plan, game, sounds, kind, options, audio, selectAudio, onTab, approve, finish, send }) {
  const pick = audio[kind]
  const next = sounds.find((key) => key !== kind && audio[key] == null)
  const choose = (value) => selectAudio({ ...audio, [kind]: value })
  return (
    <Card
      label={game.title}
      title={label[kind]}
      actions={
        <>
          <button onClick={() => onTab('art')}>Game art</button>
          {plan.soundCapture && <button onClick={() => send('Build and record these sounds in the game and show the updated set.')}>Record previews</button>}
          <span className="cs-grow" />
          {finish && !next && pick != null && <button onClick={finish}>Finish for me</button>}
          <Primary disabled={pick == null} onClick={() => next ? onTab(next) : approve()}>{next ? 'Next' : 'Approve'}</Primary>
        </>
      }
    >
      <Tabs items={Object.fromEntries(sounds.map((k) => [k, label[k]]))} current={kind} onPick={onTab} />
      <div className="cs-gd-toggle">
        {options.map((option, index) => (
          <button key={index} aria-pressed={pick === index} onClick={() => choose(index)}>{option.name}</button>
        ))}
        <button aria-pressed={pick === 'off'} onClick={() => choose('off')}>{kind === 'music' ? 'No music' : 'No sound effects'}</button>
      </div>
    </Card>
  )
}

function Recordings({ plan, game, sounds, kind, audio, selectAudio, changes, revise, send, approve, onTab, finish }) {
  const groups = plan.cards[plan.shown].sounds
  const options = groups[kind]
  const [current, select] = useState(0)
  const [editing, edit] = useState(null)
  const [chosen, setMode] = useState('solo')
  const preview = usePreview(game, plan.review, kind)
  const cue = options[current]
  const heard = (option) => (option[chosen] ? chosen : option.inGame ? 'inGame' : 'solo')
  const mode = heard(cue)
  const clip = cue[mode]
  const image = selectedOption(plan, 'style')?.image
  const assets = useProjectAssets(game.id, game.sourceDigest)
  function artwork(option) {
    const names = [option.scene, option.name].filter(Boolean).map((text) => text.toLowerCase())
    const asset = assets && assets.find((a) => ['sprite', 'background'].includes(a.kind) && names.includes(a.name?.toLowerCase()))
    return asset ? <AssetImage asset={projectPiece(asset)} /> : image && <img src={image} alt="" />
  }
  const all = options.map((_, i) => i)
  const kept = audio[kind] === 'off' ? [] : Array.isArray(audio[kind]) ? audio[kind] : all
  const change = (i, value) => revise({ ...changes, [kind]: { ...changes[kind], [i]: value } })
  const requests = sounds.flatMap((key) =>
    groups[key].flatMap((o, i) =>
      changes[key]?.[i]?.trim() ? [label[key] + ' · ' + o.name + ' (#' + (i + 1) + '): ' + changes[key][i].trim()] : []
    )
  )
  const choose = (indices) => selectAudio({ ...audio, [kind]: indices.length ? indices : 'off' })
  const play = (i) => {
    select(i)
    void preview.play(i, heard(options[i]), options[i][heard(options[i])])
  }
  const switchMode = (nextMode) => {
    if (nextMode === mode) return
    setMode(nextMode)
    if (preview.playing != null) void preview.play(current, nextMode, cue[nextMode], true)
  }
  const next = sounds.find((k) => k !== kind && audio[k] == null)
  const accept = (value) => {
    const updated = { ...audio, [kind]: value }
    if (next) {
      selectAudio(updated)
      onTab(next)
    } else approve(false, false, updated)
  }
  const submit = () => {
    if (requests.length) {
      const choices = sounds.map(
        (k) =>
          label[k] +
          ' to keep: ' +
          (audio[k] === 'auto'
            ? 'Decide for me'
            : audio[k] === 'off'
              ? 'none'
              : groups[k]
                  .filter((_, i) => !audio[k] || audio[k].includes(i))
                  .map((o) => o.name)
                  .join(', '))
      )
      void send(['Revise these sounds and show the updated set:', ...requests, ...choices].join('\n'))
    } else accept(kept.length ? kept : 'off')
  }
  const noun = kind === 'music' ? 'music' : 'sounds'
  const save = !kept.length ? 'Approve' : kept.length === all.length ? 'Keep all ' + noun : 'Keep selected'
  return (
    <Card
      label={game.title}
      title="Sound studio"
      actions={
        <>
          {!requests.length && <button onClick={() => accept('auto')}>Decide for me</button>}
          {plan.shown !== 'sound' && <button onClick={() => onTab(plan.shown)}>{labels[plan.shown]}</button>}
          <span className="cs-grow" />
          {finish && !next && !requests.length && audio[kind] != null && <button onClick={finish}>Finish for me</button>}
          <button
            onClick={() => {
              choose(kept.length ? [] : all)
              revise({ ...changes, [kind]: {} })
              edit(null)
            }}
          >
            {kept.length ? 'No ' + noun : 'Restore ' + noun}
          </button>
          <Primary onClick={submit}>{requests.length ? 'Send changes' : save}</Primary>
        </>
      }
    >
      <div className="cs-gd-studio">
        <div className="cs-gd-mix">
          <Tabs
            items={Object.fromEntries(sounds.map((k) => [k, label[k] + ' (' + groups[k].length + ')']))}
            current={kind}
            onPick={onTab}
          />
          <span className="cs-grow" />
          {cue.solo && cue.inGame && (
            <div className="cs-gd-toggle">
              <button aria-pressed={mode === 'solo'} onClick={() => switchMode('solo')}>Solo</button>
              <button aria-pressed={mode === 'inGame'} onClick={() => switchMode('inGame')}>In game</button>
            </div>
          )}
          <Codicon name={preview.volume ? 'unmute' : 'mute'} size={14} />
          <input
            aria-label="Volume"
            type="range"
            min="0"
            max="1"
            step=".01"
            value={preview.volume}
            onChange={(e) => preview.adjust(Number(e.target.value))}
          />
        </div>
        <div className="cs-gd-deck">
          {artwork(cue)}
          <div className="cs-grow">
            <div className="cs-gd-mix">
              <strong>{cue.name}</strong>
              <span className="cs-grow" />
              <b>{cue.scene}</b>
            </div>
            {clip ? (
              <Wave clip={clip} position={preview.elapsed} />
            ) : (
              <button onClick={() => send('Build and record these sounds in the game and show the updated set.')}>
                Record previews
              </button>
            )}
            <div className="cs-gd-mix">
              <button disabled={!clip} aria-label="Previous sound" onClick={() => play((current + options.length - 1) % options.length)}>
                <Codicon name="chevron-left" />
              </button>
              <button disabled={!clip} aria-label={preview.playing === current ? 'Stop preview' : 'Play preview'} onClick={() => play(current)}>
                <Codicon name={preview.playing === current ? 'debug-stop' : 'play'} />
              </button>
              <button disabled={!clip} aria-label="Next sound" onClick={() => play((current + 1) % options.length)}>
                <Codicon name="chevron-right" />
              </button>
              <span className="cs-grow" />
              <b>
                {clock(preview.elapsed)} / {length(clip)}
              </b>
              <span className="cs-grow" />
              <button disabled={!clip} aria-pressed={preview.loop} onClick={preview.repeat}>
                <Codicon name="sync" size={13} />
                Loop
              </button>
            </div>
          </div>
        </div>
        <div className="cs-gd-playlist">
          {options.map((o, i) => {
            const active = i === preview.playing
            const keep = kept.includes(i)
            const note = changes[kind]?.[i] ?? ''
            return (
              <div key={i}>
                <div className={'cs-gd-cue' + (i === current ? ' current' : '')}>
                  <button disabled={!o[heard(o)]} aria-label={(active ? 'Stop ' : 'Play ') + o.name} onClick={() => play(i)}>
                    <Codicon name={active ? 'debug-stop' : 'play'} size={15} />
                    {artwork(o)}
                    {o.name}
                  </button>
                  <span>{o.scene}</span>
                  <span className="cs-grow" />
                  <em>{note}</em>
                  <b>{length(o[heard(o)])}</b>
                  <button
                    aria-label={'Change ' + o.name}
                    onClick={() => {
                      if (!keep) choose([...kept, i])
                      edit(editing === i ? null : i)
                    }}
                  >
                    <Codicon name={note ? 'edit' : keep ? 'check' : 'mute'} size={14} />
                    {note ? 'Change' : keep ? 'Keep' : 'Muted'}
                  </button>
                  <button
                    aria-label={'Regenerate ' + o.name}
                    onClick={() => {
                      if (!keep) choose([...kept, i])
                      change(i, 'Try a new version')
                      edit(i)
                    }}
                  >
                    <Codicon name="refresh" size={14} />
                  </button>
                  <button
                    aria-label={(keep ? 'Mute ' : 'Keep ') + o.name}
                    onClick={() => {
                      choose(keep ? kept.filter((j) => j !== i) : [...kept, i])
                      change(i, '')
                      edit(null)
                    }}
                  >
                    <Codicon name={keep ? 'mute' : 'unmute'} size={14} />
                  </button>
                </div>
                {editing === i && (
                  <textarea
                    autoFocus
                    rows={2}
                    aria-label={'Changes to ' + o.name}
                    placeholder="What should change?"
                    value={note}
                    onChange={(e) => change(i, e.target.value)}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
