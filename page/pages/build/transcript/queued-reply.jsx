import { Codicon, useEffect, useState } from '#sdk'
import { useUpdating } from '#areas/update/index.js'
import { AGENT } from '#core/ids.js'
import { changeReply, dismissUnconfirmed, editable, leaveEditor } from '#pages/build/chat/queue.js'
import { canSendNow, sendQueued } from '#pages/build/chat/send-queued.js'
import { patchChat } from '#pages/build/chat/store.js'
import { resumeQueue } from '#pages/build/chat/stop.js'
import { attachmentKey } from '#pages/build/chat/attachments.js'
import { AttachmentChip } from '#pages/build/composer/attachment-chip.js'

function label(chat, item) {
  if (item.uncertain && chat.delivering !== item) return 'Delivery unconfirmed'
  if (item.retry) return 'Waiting for retry'
  if (chat.editing === item.submission && item.submission) return 'Editing'
  if (chat.queueHeld || item.paused) return 'Paused'
  if (chat.lost?.length) return 'Waiting · sent when you continue'
  return <>Queued<span className="cs-b-queue-detail"> · {AGENT} reads this when it finishes</span></>
}

export function QueuedReply({ chat, stored, item }) {
  const updating = useUpdating()
  const sending = chat.delivering === item
  const local = chat.outbox?.rows ?? []
  const index = local.indexOf(item)
  const [text, setText] = useState(item.text)
  const editing = chat.editing === item.submission && index >= 0
  const disabled = Boolean(updating || chat.delivering || chat.stopping || chat.resuming || !chat.runtime || chat.opening)
  const cancel = () => patchChat(stored, state => item.submission && state.editing === item.submission ? { ...state, editing: null } : state)
  useEffect(() => () => leaveEditor(stored, item.submission), [stored, item.submission])

  function control(title, icon, action) {
    return <button type="button" aria-label={title} title={title} disabled={disabled} onClick={action}><Codicon name={icon} size={14} /></button>
  }

  return (
    <div className="cs-b-user queued">
      <div className="cs-b-qlabel">
        <span>{label(chat, item)}</span>
        <span className="cs-b-qactions">
          {canSendNow(chat, item) && (
            <button type="button" disabled={disabled} onClick={() => void sendQueued(stored, item)}>
              {sending ? 'Sending…' : item.uncertain || item.retry ? 'Try again' : 'Send now'}
            </button>
          )}
          {item.uncertain && !sending && (
            <button type="button" disabled={disabled} onClick={() => dismissUnconfirmed(stored, item)}>Dismiss</button>
          )}
          {index >= 0 && editable(item) && !chat.editing && <>
            {editable(local[index - 1]) && control('Move up', 'arrow-up', () => changeReply(stored, item, 'up'))}
            {editable(local[index + 1]) && control('Move down', 'arrow-down', () => changeReply(stored, item, 'down'))}
            {control('Edit queued message', 'edit', () => {
              setText(item.text)
              patchChat(stored, state => ({ ...state, editing: item.submission }))
            })}
            {control('Remove queued message', 'close', () => changeReply(stored, item, 'remove'))}
          </>}
        </span>
      </div>
      {item.attachments?.length > 0 && (
        <div className="cs-b-chips">
          {item.attachments.map(attachment => <AttachmentChip key={attachmentKey(attachment)} item={attachment} />)}
        </div>
      )}
      {editing ? <form onSubmit={event => {
        event.preventDefault()
        if (!disabled) changeReply(stored, item, 'edit', text)
      }}>
        <textarea autoFocus aria-label="Edit queued message" value={text} onChange={event => setText(event.target.value)}
          onKeyDown={event => { if (event.key === 'Escape') cancel() }} />
        <div className="cs-b-qlabel">
          <button type="button" onClick={cancel}>Cancel</button>
          <button disabled={disabled || (!text.trim() && !item.attachments.length)}>Save</button>
        </div>
      </form> : <span>{item.text}</span>}
    </div>
  )
}

export function ResumeQueue({ chat, stored }) {
  const updating = useUpdating()
  if (!chat || chat.busy || chat.lost?.length || !(chat.queueHeld || chat.outbox?.rows.some(row => row.paused))) return null
  return <div className="cs-b-qlabel">
    <button type="button" disabled={Boolean(updating || chat.editing || chat.resuming || !chat.runtime || chat.opening)}
      onClick={() => void resumeQueue(stored)}>Resume queue</button>
  </div>
}
