import { host, useEffect, useRef, useState } from '#sdk'
import { buildRpc } from '#pages/build/chat/binding.js'

export const sampleRate = 48000

// The desktop player sends one unsigned byte per channel to Web Audio, divided by 255.
async function recording(active, clip, params) {
  const buffer = active.context.createBuffer(2, clip.samples, sampleRate)
  const left = buffer.getChannelData(0)
  const right = buffer.getChannelData(1)
  for (let offset = 0; offset < clip.samples * 2;) {
    const { pcm } = await buildRpc({ action: 'sound', ...params, offset })
    if (active.cancelled) return null
    const bytes = window.atob(pcm)
    if (!bytes.length || bytes.length % 2 || offset + bytes.length > clip.samples * 2) throw new Error('Invalid audio')
    for (let i = 0; i < bytes.length; i += 2) {
      left[(offset + i) / 2] = bytes.charCodeAt(i) / 255
      right[(offset + i) / 2] = bytes.charCodeAt(i + 1) / 255
    }
    offset += bytes.length
  }
  return buffer
}

export function usePreview(game, review, kind) {
  const player = useRef(null)
  const cache = useRef(new Map())
  const [playing, setPlaying] = useState(null)
  const [elapsed, time] = useState(0)
  const [volume, setVolume] = useState(0.72)
  const [loop, setLoop] = useState(false)

  function stop() {
    const active = player.current
    if (!active) return
    player.current = null
    active.cancelled = true
    clearInterval(active.timer)
    if (active.source) active.source.onended = null
    void active.context.close()
  }
  useEffect(() => stop, [])

  async function play(index, mode, clip, restart = false) {
    stop()
    setPlaying(null)
    time(0)
    if (!restart && index === playing) return
    let active
    try {
      const context = new window.AudioContext()
      active = { context, gain: context.createGain(), loop }
      player.current = active
      active.gain.gain.value = volume
      setPlaying(index)
      await context.resume()
      if (active.cancelled) return
      const params = { game: game.id, stored: game.session?.storedId, review, kind, index, mode }
      const saved = cache.current
      const buffer = saved.get(clip.digest) ?? (await recording(active, clip, params))
      if (active.cancelled) return
      if (saved.size >= 2 && !saved.has(clip.digest)) saved.delete(saved.keys().next().value)
      saved.set(clip.digest, buffer)
      const source = context.createBufferSource()
      active.source = source
      source.buffer = buffer
      source.loop = active.loop
      source.connect(active.gain).connect(context.destination)
      source.onended = () => {
        if (player.current === active) {
          stop()
          time(0)
          setPlaying(null)
        }
      }
      const start = context.currentTime
      source.start()
      active.timer = setInterval(() => time((context.currentTime - start) % buffer.duration), 80)
    } catch {
      if (active?.cancelled) return
      stop()
      setPlaying(null)
      host.notify({ kind: 'error', message: 'Audio preview unavailable.' })
    }
  }
  return {
    play,
    playing,
    elapsed,
    volume,
    loop,
    adjust(value) {
      setVolume(value)
      if (player.current) player.current.gain.gain.value = value
    },
    repeat() {
      setLoop(!loop)
      if (player.current) {
        player.current.loop = !loop
        if (player.current.source) player.current.source.loop = !loop
      }
    }
  }
}
