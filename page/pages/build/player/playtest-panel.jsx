import { Codicon, host, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { usePlaytest } from './use-playtest.js'
import { Pin } from './pin-editor.jsx'

const issue = { draftKey: null, text: 'Report issue' }
const blank = { text: '', image: '', pin: null }
const available = item => !['done', 'reported', 'noted'].includes(item.state)

function Thumbnail({ answer }) {
  return answer.image ? <span className="cs-pt-thumb"><img alt="Game frame" src={answer.image} /><Pin point={answer.pin} /></span> : null
}

function Review({ answers, edit, remove, send, back, enabled }) {
  return <>
    <div className="cs-pt-list">
      {answers.map(answer => <div className="cs-pt-row cs-pt-answer" key={answer.item?.draftKey ?? ''}>
        <Thumbnail answer={answer} />
        <div className="cs-grow"><b>{answer.question}</b><div>{answer.text}</div></div>
        <button type="button" className="cs-ip-btn" aria-label={'Edit ' + answer.question} onClick={() => edit(answer.item ?? issue)}>
          <Codicon name="edit" size={14} />
        </button>
        <button type="button" className="cs-ip-btn" aria-label={'Remove ' + answer.question} onClick={() => remove(answer)}>
          <Codicon name="trash" size={14} />
        </button>
      </div>)}
    </div>
    <div className="cs-pt-row">
      <button type="button" className="cs-ip-btn" onClick={back}><Codicon name="arrow-left" size={14} />Keep testing</button>
      <span className="cs-grow" />
      <button type="button" className="cs-b-pm-btn go" disabled={!enabled} onClick={send}><Codicon name="send" size={14} />Send feedback</button>
    </div>
  </>
}

function CheckList({ items, choose }) {
  return <div className="cs-pt-list">
    {['Try next', 'Tested by HermRetro', 'Sent'].map((title, i) => {
      const group = items.filter(item => (available(item) ? item.state === 'todo' ? 1 : 0 : 2) === i)
      return group.length ? <div key={title}>
        <span className="cs-b-pm-eyebrow">{title}</span>
        {group.map(item => <button type="button" className="cs-pt-check" key={item.draftKey} onClick={() => choose(item)}>
          {item.text}<Codicon name="chevron-right" size={14} />
        </button>)}
      </div> : null
    })}
  </div>
}

export function PlaytestPanel(props) {
  const { bridge, ready, build, onPin, open, setOpen, frameRef, enabled } = props
  const { answers, drafts, items, pending, update, send, sending } = usePlaytest(props)
  const [page, setPage] = useState('question')
  const [chosen, setChosen] = useState(null)
  const [editing, setEditing] = useState(false)
  const originalIssue = useRef(null)
  const [capturing, setCapturing] = useState(false)
  const input = useRef(null)
  const unanswered = pending.filter(entry => !drafts.get(entry.draftKey)?.text.trim())
  const item = chosen ?? unanswered[0] ?? pending[0] ?? issue
  const general = item === issue
  const draft = drafts.get(item.draftKey) ?? blank
  const prompt = general ? { text: issue.text, replies: [] } : item.prompt
  const review = page === 'review' && answers.length > 0
  const list = page === 'list' || (!review && !chosen && !pending.length && items.length > 0)
  const pinned = props.guided && open && general && !review && !list && draft.pin
  useLayoutEffect(() => {
    if (!pinned) return undefined
    props.onPinned({ image: draft.image, pin: pinned })
    return () => props.onPinned(null)
  }, [pinned, draft.image, props.onPinned])
  const index = pending.findIndex(entry => entry.draftKey === item.draftKey)
  const following = !editing && !general && pending.slice(index + 1).find(entry => !drafts.get(entry.draftKey)?.text.trim())
  const count = answers.length
  const busy = sending || capturing

  // Snapshot the committed draft when the editor opens, including fallback and post-removal
  // renders. Edits within the same visit must not replace the value Cancel will restore.
  const issueOpen = open && general && !list && !review
  useLayoutEffect(() => {
    if (issueOpen) originalIssue.current = drafts.get(null)
  }, [issueOpen])

  const select = (entry, edit = false) => {
    setChosen(entry)
    setEditing(edit)
    setPage('question')
    setOpen(true)
  }
  const showReview = () => {
    setPage('review')
    setOpen(true)
  }
  const change = patch => {
    setChosen(item)
    const answer = { item: general ? null : item, question: prompt.text, ...draft, ...patch }
    const choice = answer.choice === 'Other' ? '' : answer.choice
    answer.text = [choice, answer.note?.trim()].filter(Boolean).join(' · ')
    update(item.draftKey, answer)
  }
  const next = () => {
    if (following) select(following)
    else if (count) showReview()
    else {
      setChosen(null)
      setOpen(false)
    }
  }
  const capture = async (pinpoint, entry = item) => {
    const frame = frameRef.current
    const existing = drafts.get(entry.draftKey)
    setCapturing(true)
    try {
      const image = pinpoint && existing?.image || await bridge.snap()
      if (!frame || frameRef.current !== frame) return
      if (!image) {
        host.notify({ kind: 'warning', message: 'The game frame could not be captured.' })
        return
      }
      const apply = pin => update(entry.draftKey, {
        ...blank, item: entry === issue ? null : entry, question: entry === issue ? issue.text : prompt.text,
        ...existing, image, pin
      })
      setChosen(entry)
      if (pinpoint) onPin({ image, pin: existing?.pin, apply })
      else apply(null)
    } finally {
      setCapturing(false)
    }
  }
  const reportIssue = () => {
    select(issue)
    if (ready && (props.guided || !drafts.get(null)?.image)) void capture(Boolean(props.guided), issue)
  }
  const cancelIssue = () => {
    update(null, originalIssue.current)
    setChosen(null)
    if (editing) showReview()
    else setOpen(false)
  }
  const submit = async () => {
    if (await send()) {
      setChosen(null)
      setPage('question')
      setOpen(false)
    }
  }

  useLayoutEffect(() => {
    if (open === 'issue') reportIssue()
    if (open === 'checks') {
      setPage('list')
      setOpen(true)
    }
  }, [open])

  const showingInput = general || draft.choice === 'Other' || draft.addNote || draft.image || editing
  useEffect(() => {
    if (open && showingInput && !busy && !review && !list) input.current?.focus()
  }, [open, showingInput, busy, review, list, item.draftKey])

  const reviewButton = count ? <button type="button" className="cs-b-link" onClick={showReview}>
    <Codicon name="note" size={14} /> Review ({count})
  </button> : null

  if (!open) return reviewButton

  const back = () => {
    if (unanswered.length) select(unanswered[0])
    else if (items.length) setPage('list')
    else setOpen(false)
  }
  const remove = answer => {
    update(answer.item?.draftKey ?? null, null)
    if (count === 1) select(answer.item ?? issue)
  }

  return <fieldset className="cs-pt-panel" disabled={busy} aria-label="Playtest">
    <div className="cs-pc-heading">
      <b>{review ? 'Review feedback' : list ? 'All checks' : pinned ? 'Pinned feedback' : general ? 'Report issue' : 'Questions'}</b>
      {(review || pinned) && build ? <span className="cs-b-bn">Build #{build}</span> : null}
      <span className="cs-grow" />
      {!list && !review && index >= 0 ? <span className="cs-pt-progress">{index + 1} / {pending.length}</span> : null}
      <button type="button" className="cs-ip-btn" aria-label="Back to free play" onClick={() => setOpen(false)}><Codicon name="chevron-right" size={14} /></button>
    </div>
    {review ? <Review answers={answers} edit={entry => select(entry, true)} remove={remove} send={submit} enabled={enabled} back={back} />
      : list ? <CheckList items={items} choose={entry => select(entry)} />
      : <>
        {!general ? <>
          {index >= 0 ? <div className="cs-pt-meter" aria-hidden="true">
            {pending.map((entry, i) => <i className={i === index || drafts.get(entry.draftKey)?.text ? 'on' : ''} key={entry.draftKey} />)}
          </div> : null}
          <div className="cs-pt-question">{prompt.text}</div>
          <div className="cs-pt-options">
            {[...prompt.replies, 'Other'].map((label, i) =>
              <button key={label} type="button" className="cs-b-sugg-chip" aria-pressed={draft.choice === label}
                onClick={() => change({ choice: label, outcome: label === 'Other' ? null : i === 0 ? 'works' : 'issue' })}>
                {label}
              </button>
            )}
          </div>
        </> : null}
        {pinned && <div className="cs-pt-pinned"><Thumbnail answer={draft}/></div>}
        {!pinned && <div className="cs-pt-row">
          <button type="button" className="cs-ip-btn" disabled={!ready} onClick={() => void capture(true)}>
            <Codicon name="location" size={14} />{draft.pin ? 'Edit pin' : 'Pinpoint'}
          </button>
          {!draft.image ? <button type="button" className="cs-ip-btn" disabled={!ready} aria-label="Attach frame" onClick={() => void capture(false)}>
            <Codicon name="device-camera" size={14} />Attach frame
          </button> : null}
          {!showingInput && draft.choice ? <button type="button" className="cs-ip-btn" onClick={() => change({ addNote: true })}>
            <Codicon name="note" size={14} />Add note
          </button> : null}
        </div>}
        {showingInput ? <div className="cs-pt-entry">
          {!pinned && <Thumbnail answer={draft} />}
          <textarea ref={input} aria-label="Playtest feedback" maxLength={1000} placeholder="What happened?" rows={pinned ? 4 : 2}
            value={draft.note ?? ''} onChange={event => change({ note: event.target.value, addNote: true })} />
          {draft.image && !pinned ? <button type="button" className="cs-ip-btn" aria-label="Remove frame" onClick={() => change({ image: '', pin: null })}>
            <Codicon name="close" size={14} />
          </button> : null}
        </div> : null}
        <div className="cs-pt-row">
          {pinned && <button type="button" className="cs-ip-btn" disabled={!ready} onClick={() => void capture(true)}>
            <Codicon name="location" size={14} />Edit pin
          </button>}
          {general ? <button type="button" className="cs-ip-btn" onClick={cancelIssue}>Cancel</button>
            : draft.text ? <button type="button" className="cs-ip-btn" onClick={() => update(item.draftKey, null)}>Clear</button>
              : <button type="button" className="cs-ip-btn" onClick={next}>Skip</button>}
          <span className="cs-grow" />
          {pinned && drafts.size === 1 && !editing ? (
            <button type="button" className="cs-b-pm-btn go" disabled={!enabled || !draft.text.trim()} onClick={submit}>
              Send feedback<Codicon name="send" size={14} />
            </button>
          ) : !general || draft.text.trim() ? <button type="button" className="cs-b-pm-btn go" disabled={!draft.text.trim()} onClick={next}>
            {following || !draft.text.trim() ? 'Next' : 'Review'}<Codicon name="arrow-right" size={14} />
          </button> : null}
        </div>
      </>}
    {!review && (!general || list) ? <div className="cs-pt-row cs-pt-bottom">
      {!list ? <button type="button" className="cs-b-link" onClick={() => setPage('list')}>All checks ({items.length})</button> : null}
      {reviewButton}
      <span className="cs-grow" />
      <button type="button" className="cs-ip-btn cs-pt-issue" onClick={reportIssue}>
        <Codicon name="flag" size={14} />Report issue
      </button>
    </div> : null}
  </fieldset>
}
