import { Codicon, useCallback, useEffect, useRef, useState } from '#sdk'
import { Primary } from '#pages/build/plan/review-card.jsx'
import { Illustration, Playback } from './illustration.jsx'

function Progress({ game, plan, at, folded, toggle }) {
  const topic = plan.subjects?.[at]
  return (
    <div className="cs-gd-meta cs-gd-position">
      <svg width="19" height="17" viewBox="0 0 19 17" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
        <path d="M1 1h2v15H1zM4 1h3v3H4zM10 1h3v3h-3zM16 1h3v3h-3zM7 4h3v3H7zm6 0h3v3h-3zM4 7h3v3H4zM10 7h3v3h-3zM16 7h3v3h-3z" />
      </svg>
      <span className={topic ? 'cs-gd-subject' : undefined}>{topic || game?.title || plan.cards?.brief?.title || 'Guided'}</span>
      <span className="cs-grow" />
      <span>Question {at + 1} of {plan.questions.length}</span>
      <span className="cs-gd-steps" aria-hidden="true">
        {plan.questions.map((_, i) => <i key={i} className={i <= at ? 'on' : ''} />)}
      </span>
      <button type="button" aria-expanded={!folded} aria-label={folded ? 'Expand choices' : 'Collapse choices'} onClick={toggle}>
        <Codicon name={folded ? 'chevron-down' : 'chevron-up'} />
      </button>
    </div>
  )
}

function Option({ option, index, failed, chosen, select }) {
  return (
    <button type="button" aria-pressed={chosen} className="cs-gd-option" onClick={() => select(index)}>
      <Illustration option={option} index={index} failed={failed} />
      <span className="cs-gd-copy">
        <span>
          <kbd>{index + 1}</kbd>
          <strong>{option.name}</strong>
          {chosen && <Codicon name="check" size={16} />}
        </span>
        <span>{option.note}</span>
        {option.recommended && <b><Codicon name="star-full" size={12} />Recommended</b>}
      </span>
    </button>
  )
}

export function ChoiceDeck({ plan, game, refresh, stale, tryGame, at, back, selected, choose, answer, next, last }) {
  const [folded, fold] = useState(false)
  const [broken, setBroken] = useState([])
  const failed = useCallback(() => setBroken(items => [...items, at]), [at])
  const deck = useRef(null)
  const drafts = useRef([])
  const options = plan.choices[at]
  const missing = stale || broken.includes(at) || options.some(option => option.unavailable)
  const animated = !missing && options.some(option => option.frames > 1)
  const illustrated = options.every(option => option.image)
  const pick = selected[at]
  const custom = pick === options.length
  useEffect(() => {
    const focus = document.activeElement
    if (!folded && !focus?.matches?.('textarea, input, [contenteditable=true]')) {
      const first = deck.current.querySelector('.cs-gd-option[aria-pressed=true]') ?? deck.current.querySelector('.cs-gd-option')
      first?.focus({ preventScroll: true })
    }
  }, [at, folded])

  function select(index) {
    if (missing && index < options.length) return
    choose(index, options[index]?.name ?? drafts.current[at] ?? '')
  }
  function handleKey(e) {
    if (folded || e.target.tagName === 'TEXTAREA' || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return
    const index = Number(e.key) - 1
    if (index >= 0 && index <= options.length) {
      e.preventDefault()
      select(index)
      deck.current.querySelectorAll('.cs-gd-option')[index]?.focus({ preventScroll: true })
    }
  }
  return (
    <section className="cs-gd-review cs-gd-questions" ref={deck} onKeyDown={handleKey} aria-label="Guided choices">
      <header>
        <Progress game={game} plan={plan} at={at} folded={folded} toggle={() => fold(!folded)} />
        {!folded && (
          <div className="cs-gd-prompt">
            <h2 aria-live="polite">{plan.questions[at]}</h2>
            {animated && <Playback key={at} deck={deck} options={options} failed={failed} />}
            {tryGame && <button type="button" onClick={tryGame}><Codicon name="play" size={15} />Play Test</button>}
          </div>
        )}
      </header>
      {!folded && (
        <>
          {missing ? (
            <button type="button" className="cs-gd-refresh" onClick={refresh}><Codicon name="refresh" />Refresh choices</button>
          ) : (
            <div key={at} className={'cs-gd-options' + (illustrated ? ' illustrated' : '')} role="group" aria-label={plan.questions[at]}>
              {options.map((option, i) => (
                <Option key={i} option={option} index={i} failed={failed} chosen={pick === i} select={select} />
              ))}
            </div>
          )}
          {custom && (
            <textarea
              autoFocus
              aria-label="Your answer"
              maxLength={600}
              value={answer}
              placeholder="Your answer…"
              onChange={e => {
                drafts.current[at] = e.target.value
                choose(options.length, e.target.value)
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  if (answer.trim()) next(answer)
                }
              }}
            />
          )}
          <footer className="cs-b-pm-review">
            {at > 0 && <button aria-label="Back" onClick={back}><Codicon name="arrow-left" /><span>Back</span></button>}
            <button aria-pressed={custom} onClick={() => select(options.length)}><Codicon name="edit" />Something else</button>
            <button onClick={() => { choose(null, ''); next('') }}>Decide for me</button>
            <span className="cs-grow" />
            <Primary disabled={!answer.trim() || (missing && !custom)} onClick={() => next(answer)}>{last ? 'Send' : 'Next'}</Primary>
          </footer>
        </>
      )}
    </section>
  )
}
