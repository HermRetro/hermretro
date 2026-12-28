import { Codicon, useState } from '#sdk'

// The brief is still a draft until its own approval. No request per toggle or keystroke.
export function useBriefTopics(plan, card) {
  const proposed = card.topics ?? []
  const [selected, select] = useState(() => card.draftTopics ?? proposed.filter(topic => !plan.delegatedTopics?.includes(topic)))
  const [draft, edit] = useState('')
  if (!plan.continuous || plan.shown !== 'brief' || !card.topics) return {}
  const added = selected.filter(topic => !proposed.includes(topic))
  const names = [...proposed, ...added]
  const trimmed = draft.trim().replace(/\s+/g, ' ')
  const match = names.find(topic => topic.toLowerCase() === trimmed.toLowerCase())
  const candidate = match ?? trimmed
  // Keep a last typed topic even if the player clicks Approve before pressing Enter.
  const topics = candidate && !selected.includes(candidate) ? [...selected, candidate] : selected
  function add() {
    select(topics)
    edit('')
  }
  const editor = (
    <div className="cs-gd-topics" role="group" aria-label="Ask me about">
      <div className="cs-gd-meta">Ask me about</div>
      {names.map(topic => {
        const on = selected.includes(topic)
        const toggle = () => select(on ? selected.filter(name => name !== topic) : [...selected, topic])
        return (
          <button type="button" key={topic} aria-pressed={on} onClick={toggle}>
            <Codicon name={on ? 'check' : 'add'} size={15} />
            {topic}
            {added.includes(topic) && <Codicon name="close" size={13} />}
          </button>
        )
      })}
      {names.length < 6 && (
        <div className="cs-gd-add-topic">
          <input
            aria-label="New topic" placeholder="Add topic" value={draft} maxLength={48}
            onChange={e => edit(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                e.preventDefault()
                e.stopPropagation()
                add()
              }
            }}
          />
          <button type="button" aria-label="Add topic" disabled={!candidate} onClick={add}>
            <Codicon name="add" size={16} />
          </button>
        </div>
      )}
    </div>
  )
  return { topics, editor }
}

export function OpenTopics({ plan, send }) {
  const [sending, setSending] = useState('')
  if (!plan.openTopics?.length) return null
  async function ask(topic) {
    if (sending) return
    const message = 'Ask me about ' + topic + ' now with examples from my game.'
    setSending(topic)
    try {
      await send(message, [], message, { now: true })
    } finally {
      setSending('')
    }
  }
  return (
    <div className="cs-gd-topics" role="group" aria-label="Ask now">
      <div className="cs-gd-meta">Ask now</div>
      {plan.openTopics.map(topic => (
        <button type="button" key={topic} disabled={Boolean(sending)} onClick={() => ask(topic)}>
          <Codicon name={sending === topic ? 'loading' : 'comment-discussion'} size={15} />
          {topic}
        </button>
      ))}
    </div>
  )
}

// Explicit player requests survive task changes. No message or model call for a preference.
export function LiveTopics({ plan, save }) {
  const [draft, edit] = useState('')
  const [busy, setBusy] = useState(false)
  const open = plan.openTopics ?? []
  const topic = draft.trim().replace(/\s+/g, ' ')
  const add = topic && open.length < 6 && !open.some(s => s.toLowerCase() === topic.toLowerCase())
  const update = async (topics, finish) => {
    if (busy) return
    setBusy(true)
    try {
      await save(topics, finish)
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="cs-gd-topics cs-gd-steer" aria-label="Ask me about">
      <b>Ask me about</b>
      {!plan.finish && open.map(item => (
        <button key={item} type="button" aria-label={'Delegate ' + item} disabled={busy}
          onClick={() => update(open.filter(s => s !== item), false)}>
          {item} <Codicon name="close" size={13} />
        </button>
      ))}
      {!plan.finish && open.length < 6 && (
        <div className="cs-gd-add-topic">
          <input aria-label="New topic" placeholder="Add topic" value={draft} maxLength={48}
            onChange={e => edit(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                e.preventDefault()
                e.stopPropagation()
                if (add) void update([...open, topic], false)
              }
            }} />
          <button type="button" aria-label="Add topic" disabled={!add || busy} onClick={() => update([...open, topic], false)}>
            <Codicon name="add" size={16} />
          </button>
        </div>
      )}
      {!plan.delivered && <button type="button" disabled={busy} onClick={() => update(undefined, !plan.finish)}>
        {plan.finish ? 'Resume choices' : 'Finish for me'}
      </button>}
    </section>
  )
}
