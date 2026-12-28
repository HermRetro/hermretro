import { Codicon, useCallback, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { Primary } from '#pages/build/plan/review-card.jsx'
import { identityTopic, picksReply, topicLabel } from '#pages/build/plan/choice-reply.js'
import { Alternatives, ChoiceGroup } from './choice-group.jsx'

const answered = value => value !== undefined && (typeof value !== 'string' || !!value.trim())
const label = (group, value) => typeof value === 'number' ? group[value]?.name : value?.trim() || ''

function Progress({ plan, at, count, topic, round, folded, toggle }) {
  const n = plan.questions.length
  return (
    <div className="cs-gd-meta cs-gd-position">
      <svg width="19" height="17" viewBox="0 0 19 17" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
        <path d="M1 1h2v15H1zM4 1h3v3H4zM10 1h3v3h-3zM16 1h3v3h-3zM7 4h3v3H7zm6 0h3v3h-3zM4 7h3v3H4zM10 7h3v3h-3zM16 7h3v3h-3z" />
      </svg>
      <span className="cs-gd-subject">{topic}</span>
      <span className="cs-grow" />
      {!plan.live && <span>{round ? count + ' of ' + n + ' picked' : 'Question ' + (at + 1) + ' of ' + n}</span>}
      <span className="cs-gd-steps" hidden={plan.live} aria-hidden="true">
        {plan.questions.map((_, i) => <i key={i} className={(round ? i < count : i <= at) ? 'on' : ''} />)}
      </span>
      <button type="button" aria-expanded={!folded} aria-label={folded ? 'Expand choices' : 'Collapse choices'} onClick={toggle}>
        <Codicon name={folded ? 'chevron-down' : 'chevron-up'} />
      </button>
    </div>
  )
}

function Switch({ title, items, value, change }) {
  return (
    <div className="cs-gd-toggle" role="group" aria-label={title}>
      {items.map(([key, text]) => (
        <button key={key} type="button" aria-pressed={value === key} onClick={() => change(key)}>{text}</button>
      ))}
    </div>
  )
}

function previous(plan) {
  if (!plan.backToBrief && !plan.revisiting) return undefined
  const saved = plan.decisions.find(row => row.kind === 'question' && row.topic === plan.questions[0])
  if (!saved) return undefined
  if (saved.by === 'agent') return null
  const index = plan.choices[0].findIndex(option => option.name === saved.value)
  return index < 0 ? saved.value : index
}

export function ChoiceDeck({ plan, game, refresh, stale, tryGame, send, onAnswer, back }) {
  const { questions, choices, subjects = [] } = plan
  const modern = plan.live || Array.isArray(plan.interview)
  const batch = questions.length > 1
  const [at, set] = useState(0)
  const [mode, view] = useState(() => {
    if (!modern) return 'compare'
    if (batch) return 'round'
    return choices[0].some(option => option.frames > 1) ? 'focus' : 'compare'
  })
  const initial = previous(plan)
  const [picks, save] = useState(() => questions.map(() => initial))
  const [folded, fold] = useState(false)
  const [cart, showCart] = useState(false)
  const [broken, setBroken] = useState([])
  const fail = useCallback(i => setBroken(items => items.includes(i) ? items : [...items, i]), [])
  const deck = useRef(null)
  const drafts = useRef([])
  const round = mode === 'round'
  const subject = subjects[at]
  const missing = i => stale || broken.includes(i) || choices[i].some(option => option.unavailable)
  const ready = (value, i) => answered(value) && !(typeof value === 'number' && missing(i))
  const count = picks.filter(ready).length
  const complete = count === questions.length
  const last = at === questions.length - 1
  const gameName = subjects.indexOf('name')
  const name = gameName < 0 ? plan.gameName ?? plan.cards?.brief?.title
    : picks[gameName] === undefined ? choices[gameName][0].name : label(choices[gameName], picks[gameName])
  const title = plan.gameName || game?.title || plan.cards?.brief?.title || 'Guided'
  const topic = round ? title : topicLabel(subject) || title
  const identity = subjects.length > 0 && subjects.every(identityTopic)
  const modes = [['compare', 'Compare'], ['focus', 'Focus']]
  if (batch) modes.push(['round', 'Round'])

  // Measure once at the start of the card. The chat follows its bottom, so a tall
  // round would open halfway through the questions. Keep later view choices intact.
  useLayoutEffect(() => {
    const height = deck.current.closest('.cs-b-tx')?.clientHeight
    if (height && deck.current.offsetHeight > height - 32) {
      view(current => current === 'round' ? 'compare' : current)
    }
  }, [])

  useEffect(() => {
    if (folded || document.activeElement?.matches?.('textarea, input, [contenteditable=true]')) return
    const first = deck.current.querySelector('.cs-gd-option[aria-pressed=true]') ?? deck.current.querySelector('.cs-gd-option')
    first?.focus({ preventScroll: true })
  }, [at, folded, mode])

  function select(number, value) {
    if (typeof value === 'number' && missing(number)) return
    if (typeof value === 'string') drafts.current[number] = value
    save(values => values.map((current, i) => i === number ? value : current))
  }
  function advance(values = picks) {
    if (!round && !last) return set(at + 1)
    const open = values.findIndex((value, i) => !ready(value, i))
    if (open !== -1) {
      if (!round) return set(open)
      const group = deck.current.querySelector('[data-question="' + open + '"]')
      const next = group.querySelector('textarea') ?? group.querySelector('.cs-gd-option, .cs-gd-refresh')
      next?.focus()
      return
    }
    if (back && initial === values[0]) return back()
    const message = picksReply(values.map((value, i) => label(choices[i], value)))
    if (!onAnswer) return void send(message)
    void onAnswer(values.map(value => typeof value === 'string' ? value.trim() : value), message)
  }
  function actions(i) {
    return {
      subject: subjects[i],
      value: picks[i],
      write: () => select(i, drafts.current[i] ?? (typeof initial === 'string' ? initial : choices[i][0].given ? choices[i][0].name : '')),
      delegate: () => {
        select(i, null)
        if (!round) advance(picks.map((value, index) => index === i ? null : value))
      }
    }
  }
  function handleKey(e) {
    if (folded || e.target.tagName === 'TEXTAREA' || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return
    const row = e.target.closest('[data-question]')
    if (!row && round) return
    const number = round ? Number(row.dataset.question) : at
    const index = Number(e.key) - 1
    if (index < 0 || !Number.isInteger(index) || index > choices[number].length) return
    e.preventDefault()
    if (index === choices[number].length) return actions(number).write()
    select(number, index)
    const target = row ?? deck.current
    target.querySelectorAll('.cs-gd-option')[index]?.focus({ preventScroll: true })
  }
  function change(key) {
    if (round) set(Math.max(0, picks.findIndex((value, i) => !ready(value, i))))
    view(key)
  }
  const canSend = round ? complete : ready(picks[at], at)
  return (
    <section className="cs-gd-review cs-gd-questions" data-view={mode} ref={deck} onKeyDown={handleKey} aria-label="Guided choices">
      <header>
        <Progress {...{ plan, at, count, topic, round, folded }} toggle={() => fold(!folded)} />
        {!folded && (
          <div className="cs-gd-prompt">
            <h2 aria-live="polite">{round ? identity ? 'Name & art' : 'Game design' : questions[at]}</h2>
            {modern && (batch || !choices[at][0].given) && (
              <Switch title="Question view" items={modes} value={mode} change={change} />
            )}
            {!round && subject === 'cover' && choices[at].every(option => option.image) && (
              <Switch title="Cover preview" items={[[false, 'Artwork'], [true, 'Cartridge']]} value={cart} change={showCart} />
            )}
            {tryGame && <button type="button" onClick={tryGame}><Codicon name="play" size={15} />Play Test</button>}
          </div>
        )}
      </header>
      {!folded && (
        <>
          {questions.map((_, i) => (round || i === at) && (
            <ChoiceGroup
              key={i}
              {...{ plan, mode, fail, refresh, name, cart }}
              number={i}
              pick={picks[i]}
              stale={missing(i)}
              select={value => select(i, value)}
              actions={actions(i)}
              expand={() => { set(i); view('compare') }}
              enter={() => advance()}
            />
          ))}
          <footer className="cs-b-pm-review">
            {back && <button type="button" onClick={back}><Codicon name="arrow-left" />Back</button>}
            {!round && at > 0 && <button aria-label="Back" onClick={() => set(at - 1)}><Codicon name="arrow-left" /><span>Back</span></button>}
            {!round && <Alternatives {...actions(at)} />}
            <span className="cs-grow" />
            <Primary disabled={!canSend} onClick={() => advance()}>{back ? 'Save pick' : round || (last && picks.every((value, i) => i === at || ready(value, i))) ? 'Send' : 'Next'}</Primary>
          </footer>
        </>
      )}
    </section>
  )
}
