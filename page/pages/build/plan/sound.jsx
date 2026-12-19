import { Codicon, host, useEffect, useRef, useState } from '#sdk'

import { AssetImage } from '#pages/build/assets/images.js'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { projectPiece } from '#pages/build/viewer/pieces.js'
import { Card, Primary, Tabs } from './review-card.jsx'
import { selectedOption } from './plan-view.js'

const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

function sequence(option) {
  return option.notes.split(' ').map((token) => {
    const [pitch, rows] = token.split(':')
    const midi = 12 * (1 + Number(pitch.at(-1))) + semitones[pitch[0]] + Number(pitch.includes('#'))
    return { hz: pitch === '-' ? 0 : 440 * 2 ** ((midi - 69) / 12), duration: (Number(rows) * option.ticksPerRow) / 60 }
  })
}

const label = { music: 'Music', effects: 'Sound effects' }
const clock = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
const length = (notes) => notes.reduce((sum, n) => sum + n.duration, 0)
function usePreview() {
  const player = useRef(null)
  const [playing, setPlaying] = useState(null)
  const [elapsed, time] = useState(0)
  const [volume, setVolume] = useState(0.72)
  const [loop, setLoop] = useState(false)
  function stop() {
    const active = player.current
    if (!active) return
    player.current = null
    clearInterval(active.timer)
    void active.context.close()
  }
  useEffect(() => stop, [])
  function play(i, notes) {
    stop()
    setPlaying(null)
    time(0)
    if (i === playing) return
    try {
      const context = new AudioContext()
      const active = { context }
      player.current = active
      const rate = context.sampleRate
      const buffer = context.createBuffer(1, Math.ceil(length(notes) * rate), rate)
      const samples = buffer.getChannelData(0)
      let t = 0
      for (const { hz, duration } of notes) {
        const start = Math.round(t * rate)
        t += duration
        const end = Math.round(t * rate)
        if (!hz) continue
        for (let j = start; j < end; j++) {
          const phase = (j - start) / rate
          samples[j] = 0.08 * Math.min(1, phase / 0.003, (end - j) / (end - start)) * ((phase * hz) % 1 < 0.5 ? 1 : -1)
        }
      }
      const source = context.createBufferSource()
      const gain = context.createGain()
      active.source = source
      active.gain = gain
      source.buffer = buffer
      source.loop = loop
      gain.gain.value = volume
      source.connect(gain).connect(context.destination)
      source.onended = () => {
        if (player.current === active) {
          stop()
          time(0)
          setPlaying(null)
        }
      }
      source.start()
      setPlaying(i)
      active.timer = setInterval(() => time(context.currentTime % buffer.duration), 80)
    } catch {
      stop()
      host.notify({ kind: 'error', message: 'Audio preview unavailable.' })
    }
  }
  return {
    play,
    playing,
    elapsed,
    volume,
    loop,
    adjust: (value) => {
      setVolume(value)
      if (player.current) player.current.gain.gain.value = value
    },
    repeat: () => {
      setLoop(!loop)
      if (player.current) player.current.source.loop = !loop
    }
  }
}

function Wave({ notes, position }) {
  const total = length(notes)
  let end = 0
  return (
    <div className="cs-gd-wave" aria-hidden="true">
      {notes.map(({ hz, duration }, i) => {
        const bars = Math.max(1, Math.round((duration / total) * 108))
        const start = end
        end += duration
        return Array.from({ length: bars }, (_, j) => (
          <i
            key={i + '-' + j}
            className={start + (j * duration) / bars < position ? 'heard' : ''}
            style={{ flex: duration / bars, height: hz ? Math.min(100, Math.sqrt(hz) * 4) * (1 - (j / bars) * 0.72) + '%' : 2 }}
          />
        ))
      })}
    </div>
  )
}
export function Sound({ plan, game, sounds, kind, audio, selectAudio, changes, revise, send, approve, onTab, finish }) {
  const groups = plan.cards.art.sounds
  const options = groups[kind]
  const [current, select] = useState(0)
  const [editing, edit] = useState(null)
  const preview = usePreview()
  const cue = options[current]
  const notes = sequence(cue)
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
    preview.play(i, sequence(options[i]))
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
          <button onClick={() => onTab('art')}>Game art</button>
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
            <Wave notes={notes} position={preview.elapsed} />
            <div className="cs-gd-mix">
              <button aria-label="Previous sound" onClick={() => play((current + options.length - 1) % options.length)}>
                <Codicon name="chevron-left" />
              </button>
              <button aria-label={preview.playing === current ? 'Stop preview' : 'Play preview'} onClick={() => play(current)}>
                <Codicon name={preview.playing === current ? 'debug-stop' : 'play'} />
              </button>
              <button aria-label="Next sound" onClick={() => play((current + 1) % options.length)}>
                <Codicon name="chevron-right" />
              </button>
              <span className="cs-grow" />
              <b>
                {clock(preview.elapsed)} / {clock(Math.ceil(length(notes)))}
              </b>
              <span className="cs-grow" />
              <button aria-pressed={preview.loop} onClick={preview.repeat}>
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
                  <button aria-label={(active ? 'Stop ' : 'Play ') + o.name} onClick={() => play(i)}>
                    <Codicon name={active ? 'debug-stop' : 'play'} size={15} />
                    {artwork(o)}
                    {o.name}
                  </button>
                  <span>{o.scene}</span>
                  <span className="cs-grow" />
                  <em>{note}</em>
                  <b>{clock(Math.ceil(length(sequence(o))))}</b>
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
