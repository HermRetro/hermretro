// Every control the ModRetro player draws around the game lives here instead.
import { Codicon, jsx, jsxs } from '#sdk'
import { AGENT } from '#core/ids.js'
import { BarMenu } from './menu.js'
import { scaleLabel, SCALES } from '#shared/player/scale.js'

export function BarButton({ icon, label, text = null, onClick, pressed, disabled = false, primary = false, local = false }) {
  return jsxs('button', {
    'aria-label': label,
    'aria-pressed': pressed,
    'data-player-local': local || undefined,
    className: `cs-ip-btn${primary ? ' primary' : ''}`,
    disabled,
    onClick,
    title: label,
    type: 'button',
    children: [jsx(Codicon, { name: icon, size: 14 }), text ? jsx('span', { className: 'cs-ip-lbl', children: text }) : null]
  })
}

export function ControlBar({ onShowKeys, prefs, setPrefs, skins, finish, fits, frame, ready, onAsk, onAnnotate, onShot, onMore, onFull, onClose }) {
  const skin = skins.find(entry => entry.id === finish)

  return jsxs('div', {
    className: 'cs-ip-bar',
    children: [
      onShowKeys ? jsx(BarButton, { icon: 'record-keys', label: 'Show controls', onClick: onShowKeys }) : null,
      prefs.view === 'device'
        ? skin
          ? jsx(BarMenu, {
              icon: 'symbol-color',
              items: skins.map(entry => ({ id: entry.id, label: entry.name, swatch: entry.swatch, checked: entry.id === skin.id })),
              label: 'Chromatic finish',
              onPick: id => setPrefs({ finish: id }),
              text: skin.name
            })
          : null
        : null,
      jsx(BarButton, { disabled: !ready, icon: frame.muted ? 'mute' : 'unmute', label: frame.muted ? 'Turn the sound on' : 'Mute', local: true, onClick: () => frame.press('sound') }),
      jsx(BarButton, { disabled: !ready, icon: frame.paused ? 'play' : 'debug-pause', label: frame.paused ? 'Resume' : 'Pause', local: true, onClick: () => frame.press('play') }),
      frame.recording ? jsx(BarButton, { icon: 'debug-stop', label: 'Stop recording', onClick: () => onMore('record') }) : null,
      jsx(BarMenu, {
        disabled: !ready,
        icon: 'ellipsis',
        items: [
          { id: 'view', icon: 'device-mobile', label: prefs.view === 'screen' ? 'Show the Chromatic around the game' : 'Screen only' },
          ...(prefs.view === 'device' ? [] : SCALES.map(scale => ({
            id: scale, checked: prefs.scale === scale, disabled: !fits.includes(scale), label: scaleLabel(scale)
          }))),
          { id: 'annotate', icon: 'inspect', label: 'Annotate' },
          { id: 'shot', icon: 'device-camera', label: 'Screenshot' },
          { id: 'ask', icon: 'comment-discussion', label: `Ask ${AGENT}` },
          { id: 'restart', icon: 'debug-restart', label: 'Restart the game' },
          { id: 'record', icon: frame.recording ? 'debug-stop' : 'record', label: frame.recording ? 'Stop recording' : 'Record a video' }
        ],
        label: 'More',
        onPick: id => {
          if (SCALES.includes(id)) setPrefs({ scale: id })
          else if (id === 'view') setPrefs({ view: prefs.view === 'device' ? 'screen' : 'device' })
          else if (id === 'annotate') onAnnotate()
          else if (id === 'shot') onShot()
          else if (id === 'ask') onAsk()
          else onMore(id)
        }
      }),
      jsx(BarButton, { disabled: !ready, icon: 'screen-full', label: 'Full screen', local: true, onClick: onFull }),
      jsx(BarButton, { icon: 'close', label: 'Close the game', local: true, onClick: onClose })
    ]
  })
}
