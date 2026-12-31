import { Codicon, jsx, jsxs, useState } from '#sdk'

const SPEEDS = [['½×', 0.5], ['1×', 1], ['2×', 2]]

export function PreviewFailure({ message, retry }) {
  return jsxs('span', {
    className: 'cs-small cs-v-failure',
    role: 'status',
    children: [message, jsx('button', {
      className: 'cs-v-b', type: 'button', children: 'Retry',
      onClick: event => {
        // This button disappears as soon as the request starts.
        event.currentTarget.closest('.cs-v')?.focus({ preventScroll: true })
        retry()
      }
    })]
  })
}

export function HintBar({ hints }) {
  return jsx('div', {
    className: 'cs-v-keys',
    children: hints.map(([keys, words]) => jsxs('span', { children: [jsx('kbd', { children: keys }), words] }, keys))
  })
}

export function NoteBar({ path, action, disabled, initial = '', inputRef, placeholder, onSubmit }) {
  // Drafts live for one open viewer. An acknowledgement only consumes the edit it submitted.
  const [drafts, setDrafts] = useState(() => new Map())
  const draft = drafts.get(path)
  const text = draft?.text ?? initial
  const edit = value => setDrafts(current => new Map(current).set(path, { text: value }))

  const submit = async () => {
    if (disabled || !(await onSubmit(text.trim()))) return
    setDrafts(current => {
      if (!draft || current.get(path) !== draft) return current
      const next = new Map(current)
      next.delete(path)
      return next
    })
  }

  return jsxs('form', {
    className: 'cs-v-bar',
    onSubmit: event => {
      event.preventDefault()
      void submit()
    },
    children: [
      jsx('input', { 'aria-label': placeholder, className: 'cs-v-input', disabled, onChange: event => edit(event.target.value), placeholder, ref: inputRef, value: text }),
      jsx('button', { className: 'cs-v-b go', disabled, type: 'submit', children: action })
    ]
  })
}

function Scrubber({ frame, frames, onFrame }) {
  const seek = event => {
    const box = event.currentTarget.getBoundingClientRect()
    const at = box.width ? (event.clientX - box.left) / box.width : 0

    onFrame(Math.max(0, Math.min(frames - 1, Math.floor(at * frames))))
  }

  return jsx('div', {
    'aria-label': 'Frame',
    'aria-valuemax': frames,
    'aria-valuemin': 1,
    'aria-valuenow': frame + 1,
    className: 'cs-v-time',
    tabIndex: 0,
    onKeyDown: event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.nativeEvent?.isComposing) return
      const next = { Home: 0, End: frames - 1, ArrowUp: frame + 1, ArrowRight: frame + 1, ArrowDown: frame - 1, ArrowLeft: frame - 1 }[event.key]
      if (!Number.isInteger(next)) return
      event.preventDefault()
      event.stopPropagation()
      onFrame(Math.max(0, Math.min(frames - 1, next)))
    },
    onPointerDown: event => {
      if (event.button !== 0) return
      event.currentTarget.focus({ preventScroll: true })
      event.currentTarget.setPointerCapture?.(event.pointerId)
      seek(event)
    },
    onPointerMove: event => {
      if (event.buttons & 1) {
        seek(event)
      }
    },
    role: 'slider',
    children: jsxs('div', { children: [jsx('i', { style: { width: `${((frame + 1) / frames) * 100}%` } }), jsx('b', { style: { left: `${((frame + 0.5) / frames) * 100}%` } })] })
  })
}

export function PlaybackBar({ frame, frames, playing, speed, onFrame, onPlaying, onSpeed, onStep }) {
  return jsxs('div', {
    className: 'cs-v-bar',
    children: [
      jsx('button', { 'aria-label': playing ? 'Pause' : 'Play', className: `cs-v-b${playing ? ' on' : ''}`, onClick: () => onPlaying(!playing), type: 'button', children: jsx(Codicon, { name: playing ? 'debug-pause' : 'play', size: 14 }) }),
      jsx('button', { 'aria-label': 'Previous frame', className: 'cs-v-b', onClick: () => onStep(-1), type: 'button', children: jsx(Codicon, { name: 'debug-step-back', size: 14 }) }),
      jsx('button', { 'aria-label': 'Next frame', className: 'cs-v-b', onClick: () => onStep(1), type: 'button', children: jsx(Codicon, { name: 'debug-step-over', size: 14 }) }),
      jsx(Scrubber, { frame, frames, onFrame }),
      jsx('span', {
        className: 'cs-v-seg',
        children: SPEEDS.map(([label, value]) => jsx('button', { 'aria-pressed': value === speed, className: `cs-v-b${value === speed ? ' on' : ''}`, onClick: () => onSpeed(value), type: 'button', children: label }, label))
      })
    ]
  })
}
