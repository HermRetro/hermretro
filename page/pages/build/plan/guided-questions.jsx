import { Codicon, useEffect, useRef, useState } from '#sdk'
import { Card, Primary } from './review-card.jsx'
import { answersMessage } from './question-form.js'
import { illustratedQuestions, picksReply } from './choice-reply.js'
import { ChoiceDeck } from './examples/choice-deck.jsx'

export function GuidedQuestions({ plan, game, refresh, stale, tryGame, send, onAnswer }) {
  const examples = illustratedQuestions(plan)
  const [at, set] = useState(0)
  const [answers, save] = useState([])
  const [selected, select] = useState([])
  const form = useRef(null)
  const options = plan.choices?.[at] ?? []
  const custom = options.length
  const pick = selected[at]
  const last = at === plan.questions.length - 1
  const answer = answers[at] ?? ''
  function choose(i, text) {
    const next = answers.slice()
    next[at] = text
    save(next)
    const indices = selected.slice()
    indices[at] = i
    select(indices)
  }
  function next(value) {
    const all = answers.slice()
    all[at] = value
    save(all)
    if (!last) return set(at + 1)
    const message = examples ? picksReply(all) : answersMessage(plan.questions, all)
    if (!onAnswer) return void send(message)
    const values = all.map((text, index) => {
      if (!text.trim()) return null
      const i = selected[index]
      return plan.choices[index]?.[i] ? i : text.trim()
    })
    void onAnswer(values, message)
  }
  useEffect(() => {
    form.current?.querySelector('textarea, button')?.focus({ preventScroll: true })
  }, [at])
  if (examples) {
    return <ChoiceDeck plan={plan} game={game} refresh={refresh} stale={stale} tryGame={tryGame} at={at} selected={selected} choose={choose}
      answer={answer} next={next} last={last} back={() => set(at - 1)} />
  }
  return (
    <Card
      label={'Question ' + (at + 1) + ' of ' + plan.questions.length}
      title={plan.questions[at]}
      actions={
        <>
          {at > 0 && <button onClick={() => set(at - 1)}>Back</button>}
          <span className="cs-grow" />
          <button
            onClick={() => {
              choose(null, '')
              next('')
            }}
          >
            Decide for me
          </button>
          <Primary disabled={!answer.trim()} onClick={() => next(answer)}>
            {last ? 'Send' : 'Next'}
          </Primary>
        </>
      }
    >
      <div
        className="cs-gd-answers"
        ref={form}
        onKeyDown={e => {
          if (e.target.tagName === 'TEXTAREA' || e.altKey || e.ctrlKey || e.metaKey) return
          const i = Number(e.key) - 1
          if (i >= 0 && i <= custom && custom) {
            e.preventDefault()
            choose(i, options[i]?.name ?? '')
          }
        }}
      >
        {custom > 0 &&
          [...options, { name: 'Something else' }].map((option, i) => (
            <button
              key={i}
              aria-pressed={pick === i}
              className={pick === i ? 'chosen' : ''}
              onClick={() => choose(i, i < custom ? option.name : pick === i ? answer : '')}
            >
              <kbd>{i + 1}</kbd>
              <span className="cs-gd-answer">
                {option.name}
                {option.recommended && <b>Recommended</b>}
                {option.note && <small>{option.note}</small>}
              </span>
              {option.palette?.map((color, j) => (
                <i key={j} style={{ background: color }} />
              ))}
              {pick === i && <Codicon name="check" />}
            </button>
          ))}
        {(!custom || pick === custom) && (
          <textarea
            autoFocus
            aria-label="Your answer"
            maxLength={600}
            value={answer}
            placeholder="Your answer…"
            onChange={e => choose(custom, e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                if (answer.trim()) next(answer)
              }
            }}
          />
        )}
      </div>
    </Card>
  )
}
