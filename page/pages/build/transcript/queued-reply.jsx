import { Codicon, useValue } from '#sdk'
import { useUpdating } from '#areas/update/index.js'
import { AGENT } from '#core/ids.js'
import { beginEdit, changeReply, dismissReply, editable, updateEdit } from '#pages/build/chat/queue.js'
import { canSendNow, sendQueued } from '#pages/build/chat/send-queued.js'
import { nextReply } from '#pages/build/chat/store.js'
import { resumeQueue } from '#pages/build/chat/stop.js'
import { attachmentKey } from '#pages/build/chat/attachments.js'
import { AttachmentChip } from '#pages/build/composer/attachment-chip.js'

function label(chat, item) {
  if (item.uncertain && chat.delivering !== item) return 'Delivery unconfirmed'
  if (item.retry) return 'Waiting for retry'
  if (item.submission && chat.editing?.submission === item.submission) return 'Editing'
  if (chat.queueHeld || item.paused) return 'Paused'
  if (chat.lost?.length) return 'Waiting · sent when you continue'
  if ((chat.outbox?.rows.length ?? 0) + (chat.queued?.length ?? 0) > 1) return 'Queued'
  return <>Queued<span className="cs-b-queue-detail"> · {AGENT} reads this when it finishes</span></>
}

function QueueEditor({ stored, item, editing, disabled }) {
  const text = useValue(editing.text)
  const save = () => !disabled && changeReply(stored, item, 'edit')
  const cancel = () => !disabled && changeReply(stored, item, 'cancel')
  function onKeyDown(event) {
    if (event.nativeEvent?.isComposing) return
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      cancel()
    } else if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      save()
    }
  }

  return <form onSubmit={event => { event.preventDefault(); save() }}>
    <textarea autoFocus aria-label="Edit queued message" value={text} onKeyDown={onKeyDown}
      onChange={event => updateEdit(stored, editing, event.target.value)} />
    <div className="cs-b-qlabel">
      <button type="button" disabled={disabled} onClick={cancel}>Cancel</button>
      <button type="submit" disabled={disabled || (!text.trim() && !item.attachments.length)}>Save</button>
    </div>
  </form>
}

export function QueuedReply({ chat, stored, item }) {
  const updating = useUpdating()
  const sending = chat.delivering === item
  const local = chat.outbox?.rows ?? []
  const index = local.indexOf(item)
  const editing = index >= 0 && chat.editing?.submission === item.submission
  const disabled = Boolean(updating || (chat.editing && !editing) || chat.delivering || chat.stopping || chat.resuming || !chat.runtime || chat.opening)

  function control(title, icon, action) {
    return <button type="button" aria-label={title} title={title} disabled={disabled} onClick={action}><Codicon name={icon} size={14} /></button>
  }

  return (
    <div className="cs-b-user queued">
      <div className="cs-b-qlabel">
        <span>{label(chat, item)}</span>
        <span className="cs-b-qactions">
          {!editing && canSendNow(chat, item) && (
            <button type="button" disabled={disabled} onClick={() => void sendQueued(stored, item)}>
              {sending ? 'Sending…' : item.uncertain || item.retry ? 'Try again' : 'Send now'}
            </button>
          )}
          {(item.uncertain || item.retry) && !sending && (
            <button type="button" disabled={disabled} onClick={() => dismissReply(stored, item)}>Dismiss</button>
          )}
          {index >= 0 && editable(item) && !editing && <>
            {editable(local[index - 1]) && control('Move up', 'arrow-up', () => changeReply(stored, item, 'up'))}
            {editable(local[index + 1]) && control('Move down', 'arrow-down', () => changeReply(stored, item, 'down'))}
            {control('Edit queued message', 'edit', () => beginEdit(stored, item))}
            {control('Remove queued message', 'close', () => changeReply(stored, item, 'remove'))}
          </>}
        </span>
      </div>
      {item.attachments?.length > 0 && (
        <div className="cs-b-chips">
          {item.attachments.map(attachment => <AttachmentChip key={attachmentKey(attachment)} item={attachment} />)}
        </div>
      )}
      {editing ? <QueueEditor stored={stored} item={item} editing={chat.editing} disabled={disabled} /> : <span>{item.text}</span>}
    </div>
  )
}

export function ResumeQueue({ chat, stored }) {
  const updating = useUpdating()
  if (!chat || chat.busy || chat.lost?.length || (!chat.queueHeld && !nextReply(chat)?.paused)) return null
  return <div className="cs-b-qlabel cs-b-resume">
    <button type="button" disabled={Boolean(updating || chat.editing || chat.resuming || !chat.runtime || chat.opening)}
      onClick={() => void resumeQueue(stored)}>{chat.resuming ? 'Resuming…' : 'Resume queue'}</button>
  </div>
}
