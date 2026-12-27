import { Codicon, useEffect, useRef } from '#sdk'
import { makeFrame } from './scenes.js'
import { hasSound } from './signals.js'

function Canvas({ example, play }) {
  const ref = useRef(null)
  const draw = useRef(null)
  const { kind, theme, frog, bird, vehicle } = example
  useEffect(() => {
    draw.current = makeFrame(ref.current, { kind, theme, frog, bird, vehicle })
  }, [kind, theme, frog, bird, vehicle])
  useEffect(() => {
    const paint = draw.current
    if (!paint) return
    paint(0)
    if (!play || !window.requestAnimationFrame || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let start, frame, last = -1
    function animate(now) {
      start ??= now
      const elapsed = now - start
      const step = Math.floor(elapsed / 50)
      if (step !== last) {
        last = step
        paint(elapsed < 1800 ? Math.min(1, elapsed / 1500) : 0)
      }
      if (elapsed < 1800) frame = window.requestAnimationFrame(animate)
    }
    frame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frame)
  }, [kind, theme, frog, bird, vehicle, play])
  return <canvas ref={ref} width={128} height={88} />
}

export function Illustration({ example, play }) {
  return (
    <span className="cs-gd-art" aria-hidden="true">
      {example.kind && <Canvas example={example} play={play} />}
      {example.colors && (
        <span className="cs-gd-colors">
          {example.colors.map((color, i) => <i key={i} style={{ backgroundColor: color }} />)}
        </span>
      )}
      {hasSound(example.kind) && <span className="cs-gd-speaker"><Codicon name="unmute" /></span>}
    </span>
  )
}
