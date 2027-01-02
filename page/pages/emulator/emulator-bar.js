import { Button, Codicon, jsx, jsxs, Tip } from '#sdk'
import { ChromaticButton, useChromatic } from '#areas/chromatic/index.js'
import { chatless } from '#core/chat-insert.js'
import { DEMO_ID } from '#core/ids.js'
import { Slot } from '#core/slots.js'
import { AsyncButton } from '#shared/ui/page.js'
import { Captures } from './captures/captures.jsx'

export function EmulatorBar({ ctx, game, player, focused, frame, hardwareOn, capturesOpen, onPlayback, onAsk, onToggleCaptures, onFull, visible, backendReady = true }) {
  const portable = Boolean(player?.data?.player)
  const onDemo = game?.id === DEMO_ID
  const shown = useChromatic(game) ?? player?.data?.url

  const bar = jsxs('div', {
    className: 'cs-rp-bar',
    children: [
      jsx('span', { className: 'cs-grow' }),
      jsx(Tip, {
        label: 'Lit while the player has keyboard focus. Keys typed on this page also reach the game.',
        children: jsxs('span', { className: focused ? 'cs-rp-focus on' : 'cs-rp-focus', children: [jsx('i', {}), jsx('span', { className: 'cs-lbl', children: 'Keyboard' })] })
      }),
      portable && jsx(PortableControls, { frame }),
      !portable && backendReady && game && !onDemo ? jsx(Slot, { name: 'emulator.barActions', props: { ctx, game, hardwareOn } }) : null,
      !portable && jsx(ChromaticButton, { ctx, disabled: !backendReady || !game, game, visible }),
      chatless(game) ? null : jsx(AsyncButton, { disabled: !backendReady || !shown, icon: 'comment-discussion', run: onAsk, title: "Puts this frame and a note into the game's chat, not sent", variant: 'ghost', children: 'Ask Hermes' }),
      !portable && jsx(Tip, {
        label: 'Screenshots and videos of this game',
        children: jsx('span', {
          style: { display: 'inline-flex' },
          children: jsxs(Button, {
            'aria-label': 'Captures',
            disabled: !backendReady || !game,
            onClick: onToggleCaptures,
            size: 'sm',
            variant: capturesOpen ? 'secondary' : 'ghost',
            children: [jsx(Codicon, { name: 'device-camera', size: 14 }), jsx('span', { className: 'cs-lbl', children: 'Captures' })]
          })
        })
      }),
      jsx(Tip, {
        label: 'Full screen',
        children: jsx('span', {
          style: { display: 'inline-flex' },
          children: jsx(Button, { 'aria-label': 'Full screen', disabled: !shown, onClick: onFull, size: 'sm', variant: 'ghost', children: jsx(Codicon, { name: 'screen-full', size: 14 }) })
        })
      })
    ]
  }, 'bar')

  return [bar, !portable && backendReady && visible && capturesOpen && game ? jsx(Captures, { ctx, game, onPlayback }, game.id) : null]
}

// The portable frame renders pixels only. The studio owns its controls.
function PortableControls({ frame }) {
  const controls = [
    ['play', frame.paused ? 'Resume' : 'Pause', frame.paused ? 'play' : 'debug-pause'],
    ...(frame.paused ? [['step', 'Step one frame', 'debug-step-over']] : []),
    ...(frame.audio ? [['sound', frame.muted ? 'Turn the sound on' : 'Mute', frame.muted ? 'mute' : 'unmute']] : []),
    ['restart', 'Restart the game', 'debug-restart']
  ]
  return controls.map(([action, label, icon]) => jsx(Button, {
    'aria-label': label, title: label, disabled: !frame.ready, onClick: () => frame.press(action),
    size: 'sm', variant: 'ghost', children: jsx(Codicon, { name: icon, size: 14 })
  }, action))
}
