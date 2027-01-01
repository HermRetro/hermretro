import { Codicon, useEffect, useRef, useState } from '#sdk'
import { loadClip, replay } from './playback.js'

function ScreenText({ label, name }) {
  const text = label.text === '@name' ? name : label.text
  if (!text) return null
  const room = 2 * Math.min(label.x, 160 - label.x)
  const size = Math.min(label.size, room * 1.65 / [...text].length)
  return (
    <span
      dir="auto"
      data-frame={label.frame}
      hidden={label.frame > 0}
      style={{ left: label.x / 1.6 + '%', top: label.y / 1.44 + '%', color: label.color, fontSize: size / 1.6 + 'cqi' }}
    >{text}</span>
  )
}

export function Illustration({ option, index, failed, name, cartridge }) {
  const { line, image, width, height, frames } = option
  if (option.wordmark) return <span className="cs-gd-wordmark" dir="auto">{option.name}</span>
  if (line) return <span className="cs-gd-quote" dir="auto">{line}</span>
  if (!image) return null
  const pixels = frames > 1
    ? <canvas data-option={index} width={width} height={height} />
    : <img src={image} alt="" width={width} height={height} onError={failed} />
  const picture = option.labels?.length ? (
    <span className="cs-gd-screen">
      {pixels}
      {option.labels.map((label, i) => <ScreenText key={i} label={label} name={name} />)}
    </span>
  ) : pixels
  const style = cartridge ? ' cart' : Math.max(width, height) <= 64 ? ' sprite' : ''
  return (
    <span className={'cs-gd-art' + style} aria-hidden="true">
      {cartridge ? <span className="cs-cart"><span className="slot">{picture}</span></span> : picture}
    </span>
  )
}

export function Playback({ deck, options, failed, opening }) {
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
        if (opening || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) set('ready')
        else play()
      })
      .catch(() => { if (!closed) failed() })
    return () => {
      closed = true
      stop.current?.()
      stop.current = null
    }
  }, [deck, options, failed, opening])
  const playing = state === 'playing'
  return (
    <button type="button" disabled={state === 'loading'} onClick={play}>
      <Codicon name={playing ? 'debug-pause' : 'refresh'} size={14} />{playing ? 'Pause' : opening ? 'Try opening' : 'Replay'}
    </button>
  )
}
