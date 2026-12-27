import { Codicon, useEffect, useRef, useState } from '#sdk'
import { Primary } from '#pages/build/plan/review-card.jsx'
import { illustrations } from './options.js'
import { Illustration } from './illustration.jsx'
import { playSound } from './signals.js'

function Progress({ game, plan, at, folded, toggle }) {
  return (
    <div className="cs-gd-meta cs-gd-position">
      <svg width="19" height="17" viewBox="0 0 19 17" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
        <path d="M1 1h2v15H1zM4 1h3v3H4zM10 1h3v3h-3zM16 1h3v3h-3zM7 4h3v3H7zm6 0h3v3h-3zM4 7h3v3H4zM10 7h3v3h-3zM16 7h3v3h-3z" />
      </svg>
      <span>{game?.title ?? plan.cards?.brief?.title ?? 'Guided'}</span>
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

function Option({ option, index, example, play, chosen, select }) {
  return (
    <button type="button" aria-pressed={chosen} className="cs-gd-option" onClick={() => select(index)}>
      {example && <Illustration example={example} play={play} />}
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

export function ChoiceDeck({ plan, game, idea, tryGame, at, back, selected, choose, answer, next, last }) {
  const [folded, fold] = useState(false)
  const [replay, setReplay] = useState(null)
  const deck = useRef(null)
  const stop = useRef(null)
  const drafts = useRef([])
  const options = plan.choices[at]
  const examples = illustrations(plan, at, selected, game?.title, idea)
  const pick = selected[at]
  const custom = pick === options.length
  function reset() {
    stop.current?.()
    stop.current = null
    setReplay(null)
  }
  useEffect(() => () => stop.current?.(), [])
  useEffect(() => {
    const focus = document.activeElement
    if (!folded && !focus?.matches?.('textarea, input, [contenteditable=true]')) {
      const first = deck.current.querySelector('.cs-gd-option[aria-pressed=true]') ?? deck.current.querySelector('.cs-gd-option')
      first?.focus({ preventScroll: true })
    }
  }, [at, folded])

  function select(index) {
    reset()
    choose(index, options[index]?.name ?? drafts.current[at] ?? '')
    const example = examples?.[index]
    if (example?.kind) {
      setReplay({ index })
      stop.current = playSound(example.kind)
    }
  }
  function advance(value) {
    reset()
    next(value)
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
        <Progress game={game} plan={plan} at={at} folded={folded} toggle={() => { reset(); fold(!folded) }} />
        {!folded && (
          <div className="cs-gd-prompt">
            <h2 aria-live="polite">{plan.questions[at]}</h2>
            {tryGame && <button type="button" onClick={tryGame}><Codicon name="play" size={15} />Play Test</button>}
          </div>
        )}
      </header>
      {!folded && (
        <>
          <div className={'cs-gd-options' + (examples ? ' illustrated' : '')} role="group" aria-label={plan.questions[at]}>
            {options.map((option, i) => (
              <Option key={i} option={option} index={i} example={examples?.[i]}
                play={replay?.index === i ? replay : null} chosen={pick === i} select={select} />
            ))}
          </div>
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
                  if (answer.trim()) advance(answer)
                }
              }}
            />
          )}
          <footer className="cs-b-pm-review">
            {at > 0 && <button aria-label="Back" onClick={() => { reset(); back() }}><Codicon name="arrow-left" /><span>Back</span></button>}
            <button aria-pressed={custom} onClick={() => select(options.length)}><Codicon name="edit" />Something else</button>
            <button onClick={() => { choose(null, ''); advance('') }}>Decide for me</button>
            <span className="cs-grow" />
            <Primary disabled={!answer.trim()} onClick={() => advance(answer)}>{last ? 'Send' : 'Next'}</Primary>
          </footer>
        </>
      )}
    </section>
  )
}
