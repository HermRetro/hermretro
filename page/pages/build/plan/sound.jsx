import { Codicon, host, useEffect, useRef, useState } from '#sdk'

const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

function sequence(option) {
  return option.notes.split(' ').map(token => {
    const [pitch, rows] = token.split(':')
    const midi = 12 * (1 + Number(pitch.at(-1))) + semitones[pitch[0]] + Number(pitch.includes('#'))
    return { hz: pitch === '-' ? 0 : 440 * 2 ** ((midi - 69) / 12), duration: (Number(rows) * option.ticksPerRow) / 60 }
  })
}

export function Sound({ kind, options, pick, choose }) {
  const player = useRef(null)
  const [playing, setPlaying] = useState(null)
  function stop() {
    const current = player.current
    if (!current) return
    player.current = null
    clearTimeout(current.timer)
    void current.context.close()
  }
  useEffect(() => stop, [])
  function play(index, notes) {
    stop()
    setPlaying(null)
    if (index === playing) return
    try {
      const context = new AudioContext()
      player.current = { context }
      const start = context.currentTime
      let at = start
      for (const { hz, duration } of notes) {
        if (hz) {
          const tone = context.createOscillator()
          const gain = context.createGain()
          tone.type = 'square'
          tone.frequency.value = hz
          gain.gain.setValueAtTime(0, at)
          gain.gain.linearRampToValueAtTime(0.06, at + 0.003)
          gain.gain.linearRampToValueAtTime(0, at + duration)
          tone.connect(gain).connect(context.destination)
          tone.start(at)
          tone.stop(at + duration)
        }
        at += duration
      }
      setPlaying(index)
      player.current.timer = setTimeout(
        () => {
          stop()
          setPlaying(null)
        },
        (at - start) * 1000
      )
    } catch {
      stop()
      host.notify({ kind: 'error', message: 'Audio preview unavailable.' })
    }
  }
  return (
    <div className="cs-gd-sound">
      {options.map((option, index) => {
        const notes = sequence(option)
        const active = playing === index
        const seconds = notes.reduce((n, t) => n + t.duration, 0)
        return (
          <div key={index} className="cs-gd-row">
            <button aria-label={(active ? 'Stop ' : 'Play ') + option.name} onClick={() => play(index, notes)}>
              <Codicon name={active ? 'debug-stop' : 'play'} />
            </button>
            <button aria-pressed={pick === index} onClick={() => choose(index)}>
              {option.name}
              <span className="cs-gd-wave">
                {notes.map(({ hz, duration }, i) => (
                  <i key={i} style={{ flex: duration, height: hz ? Math.min(32, Math.sqrt(hz)) : 2 }} />
                ))}
              </span>
              {seconds.toFixed(1)}s {pick === index && <Codicon name="check" />}
            </button>
          </div>
        )
      })}
      <button
        aria-pressed={pick === 'off'}
        onClick={() => {
          stop()
          setPlaying(null)
          choose('off')
        }}
      >
        {kind === 'music' ? 'No music' : 'No sound effects'}
      </button>
    </div>
  )
}
