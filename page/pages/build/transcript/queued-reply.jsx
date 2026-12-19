import { useUpdating } from '#areas/update/index.js'
import { AGENT } from '#core/ids.js'
import { dismissUnconfirmed } from '#pages/build/chat/queue.js'
import { canSendNow, sendQueued } from '#pages/build/chat/send-queued.js'
import { attachmentKey } from '#pages/build/chat/attachments.js'
import { AttachmentChip } from '#pages/build/composer/attachment-chip.js'

function label(chat, item) {
  if (item.uncertain && chat.delivering !== item) return 'Delivery unconfirmed'
  if (item.retry) return 'Waiting for retry'
  if (chat.lost?.length) return 'Waiting · sent when you continue'
  return `Queued · ${AGENT} reads this when it finishes`
}

export function QueuedReply({ chat, stored, item }) {
  const updating = useUpdating()
  const sending = chat.delivering === item
  const disabled = Boolean(updating || chat.delivering || !chat.runtime || chat.opening)
  return (
    <div className="cs-b-user queued">
      <div className="cs-b-qlabel">
        <span>{label(chat, item)}</span>
        {canSendNow(chat, item) && (
          <button type="button" disabled={disabled} onClick={() => void sendQueued(stored, item)}>
            {sending ? 'Sending…' : item.uncertain || item.retry ? 'Try again' : 'Send now'}
          </button>
        )}
        {item.uncertain && !sending && (
          <button type="button" disabled={disabled} onClick={() => dismissUnconfirmed(stored, item)}>Dismiss</button>
        )}
      </div>
      {item.attachments?.length > 0 && (
        <div className="cs-b-chips">
          {item.attachments.map(attachment => <AttachmentChip key={attachmentKey(attachment)} item={attachment} />)}
        </div>
      )}
      <span>{item.text}</span>
    </div>
  )
}
