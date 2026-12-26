import { Button, Codicon, Tip, useEffect, useRef, useState } from '#sdk'
import { playerSize } from '#shared/player/scale.js'
import { AsyncButton } from '#shared/ui/page.js'
import { Elapsed } from '#shared/ui/time.js'
import { watchSize } from '#shared/ui/watch-size.js'

/** Lies over the whole stage of the emulator it stands in for, full screen included. */
export function ChromaticView({ chromatic }) {
  const { stream, ready, silent, since, buffering, watch, record, stop, keepLast, screenshot } = chromatic
  const screen = useRef(null)
  const video = useRef(null)
  const [size, setSize] = useState({})
  const [heard, setHeard] = useState(false)

  useEffect(watch, [watch])
  useEffect(() => watchSize(([entry]) => {
    const { width, height } = playerSize('screen', 'fit', entry.contentRect)
    setSize({ width, height })
  }, screen.current), [])
  useEffect(() => { video.current.srcObject = stream }, [stream])
  useEffect(() => { video.current.muted = !heard }, [heard])

  return <div className="cs-chroma">
    <div className="cs-chroma-screen" ref={screen}><video autoPlay muted playsInline ref={video} style={size} /></div>
    <div className="cs-rp-bar cs-chroma-bar">
      {since
        ? <AsyncButton icon="debug-stop" key="stop" run={stop} variant="default">Stop</AsyncButton>
        : <AsyncButton disabled={!ready} icon="record" key="record" run={record} variant="default">Record</AsyncButton>}
      {since && <span className="cs-chroma-time"><Elapsed since={since} /></span>}
      <AsyncButton disabled={!ready || !buffering} icon="history" run={keepLast} variant="ghost">Last 30 s</AsyncButton>
      <AsyncButton icon="device-camera" run={screenshot} variant="ghost">Screenshot</AsyncButton>
      <Tip label="Sound">
        <span style={{ display: 'inline-flex' }}>
          <Button aria-label="Sound" aria-pressed={heard} disabled={silent} onClick={() => setHeard(!heard)} size="sm" variant={heard ? 'secondary' : 'ghost'}>
            <Codicon name={heard ? 'unmute' : 'mute'} size={14} /><span className="cs-lbl">Sound</span>
          </Button>
        </span>
      </Tip>
    </div>
  </div>
}
