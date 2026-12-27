import { Codicon, useEffect, useRef, useState } from '#sdk'
import { loadClip, replay } from './playback.js'

export function Illustration({ option, index, failed }) {
  const { line, image, width, height, frames } = option
  if (line) return <span className="cs-gd-quote" dir="auto">{line}</span>
  if (!image) return null
  return (
    <span className={'cs-gd-art' + (Math.max(width, height) <= 64 ? ' sprite' : '')} aria-hidden="true">
      {frames > 1
        ? <canvas data-option={index} width={width} height={height} />
        : <img src={image} alt="" width={width} height={height} onError={failed} />}
    </span>
  )
}

export function Playback({ deck, options, failed }) {
  const clips = useRef([])
  const stop = useRef(null)
  const [state, set] = useState('loading')
  function play() {
    if (stop.current) {
      stop.current()
      stop.current = null
      set('ready')
      return
    }
    set('playing')
    stop.current = replay(window, clips.current, () => {
      stop.current = null
      set('ready')
    })
  }
  useEffect(() => {
    let closed = false
    const nodes = [...deck.current.querySelectorAll('canvas[data-option]')]
    Promise.all(nodes.map(node => loadClip(node, options[node.dataset.option], window.Image)))
      .then(paints => {
        if (closed) return
        clips.current = paints
        for (const paint of paints) paint(0)
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) set('ready')
        else play()
      })
      .catch(() => { if (!closed) failed() })
    return () => {
      closed = true
      stop.current?.()
      stop.current = null
    }
  }, [deck, options, failed])
  const playing = state === 'playing'
  return (
    <button type="button" disabled={state === 'loading'} onClick={play}>
      <Codicon name={playing ? 'debug-pause' : 'refresh'} size={14} />{playing ? 'Pause' : 'Replay'}
    </button>
  )
}
