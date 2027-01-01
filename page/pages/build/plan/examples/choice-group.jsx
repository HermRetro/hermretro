import { Codicon, useCallback, useRef, useState } from '#sdk'
import { Illustration, Playback } from './illustration.jsx'

export function Alternatives({ subject, value, write, delegate }) {
  return (
    <>
      <button type="button" aria-pressed={typeof value === 'string'} onClick={write}>
        <Codicon name="edit" />{subject === 'name' ? 'Your own name' : 'Something else'}
      </button>
      <button type="button" aria-pressed={value === null} onClick={delegate}>Decide for me</button>
    </>
  )
}

function Option({ option, index, chosen, select, mode, failed, name, cartridge, inspect }) {
  const mini = mode === 'round'
  return (
    <button
      type="button"
      aria-pressed={chosen}
      className="cs-gd-option"
      onClick={() => select(index)}
      onFocus={mini ? () => inspect(index) : undefined}
      onPointerEnter={mini ? () => inspect(index) : undefined}
      aria-description={mini ? option.note : undefined}
    >
      {mode !== 'focus' && <Illustration {...{ option, index, failed, name, cartridge }} />}
      <span className="cs-gd-copy">
        <span>
          {!mini && <kbd>{index + 1}</kbd>}
          <strong dir="auto">{option.name}</strong>
          {chosen && <Codicon name="check" size={16} />}
        </span>
        {!mini && option.note && <span>{option.note}</span>}
        {!mini && option.recommended && <b><Codicon name="star-full" size={12} />Recommended</b>}
      </span>
    </button>
  )
}

export function ChoiceGroup({
  plan, number, mode, pick, select, expand, actions, stale, fail, refresh, name, cart, enter
}) {
  const deck = useRef(null)
  const [inspect, point] = useState(null)
  const failed = useCallback(() => fail(number), [number, fail])
  const options = plan.choices[number]
  const subject = plan.subjects?.[number]
  const question = plan.questions[number]
  const mini = mode === 'round'
  const focus = mode === 'focus' && !options[0].given
  const cartridge = !mini && cart && subject === 'cover'
  const current = typeof pick === 'number' ? pick : Math.max(0, options.findIndex(option => option.recommended))
  const preview = options[current]
  const animate = focus ? preview.frames > 1 : options.some(option => option.frames > 1)
  const custom = typeof pick === 'string'
  const shown = options[inspect] ?? preview
  const ownName = subject === 'name'
  return (
    <div ref={deck} className={'cs-gd-group' + (mini ? ' mini' : '')} data-question={number} role="group" aria-label={question}>
      {mini && (
        <div className="cs-gd-mini-title">
          <span>{number + 1}.</span><strong>{question}</strong>
          <button type="button" aria-label={'Compare choices for ' + question} onClick={expand}><Codicon name="screen-full" size={15} /></button>
        </div>
      )}
      {stale ? (
        <div className="cs-gd-local">
          <button type="button" className="cs-gd-refresh" onClick={refresh}><Codicon name="refresh" />Refresh choices</button>
          {mini && <Alternatives {...actions} />}
        </div>
      ) : (
        <>
          <div className={focus ? 'cs-gd-focus' : undefined}>
            {focus && (
              <div className="cs-gd-featured">
                <Illustration option={preview} index={current} failed={failed} name={ownName ? preview.name : name} cartridge={cartridge} />
              </div>
            )}
            <div
              className={'cs-gd-options' + (options.every(option => option.image) ? ' illustrated' : '')}
              onPointerLeave={() => point(null)}
              onBlur={() => point(null)}
            >
              {options.map((option, i) => (
                <Option key={i} option={option} index={i} chosen={pick === i} inspect={point}
                  name={ownName ? option.name : name} {...{ mode, select, failed, cartridge }} />
              ))}
            </div>
          </div>
          {(mini || animate) && (
            <div className="cs-gd-local">
              {mini && <span>{pick === null ? null : shown.note}</span>}
              {animate && (
                <Playback key={(focus ? current : mode) + ':' + cartridge} deck={deck}
                  options={options} failed={failed} opening={subject === 'start'} />
              )}
              {mini && <Alternatives {...actions} />}
            </div>
          )}
        </>
      )}
      {custom && (
        <textarea
          autoFocus
          aria-label={ownName ? 'Your own name' : 'Your answer'}
          maxLength={ownName ? 60 : 600}
          rows={ownName ? 1 : 2}
          value={pick}
          placeholder={ownName ? 'Game name' : 'Your answer…'}
          onChange={e => select(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              if (pick.trim()) enter()
            }
          }}
        />
      )}
    </div>
  )
}
