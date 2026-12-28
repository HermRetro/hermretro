import { Codicon, useEffect, useState } from '#sdk'
import { sendBuildChat } from '#pages/build/chat/actions.js'
import { buildChatIdle } from '#pages/build/chat/store.js'
import { missingCard } from '#pages/build/chat/tool-markup.js'

const attempted = new WeakSet()

export function recoveryFor(chat) {
  if (!buildChatIdle(chat) || chat.unsettled || chat.waiting || chat.outbox?.rows.length) return null
  return missingCard(chat.items)
}

export function GuidedRecovery({ stored, plan, failure }) {
  const { kind, automatic, end } = failure
  const stage = plan.live || (plan.continuous && plan.approved.includes('brief')) ? 'decision' : plan.all.find(key => !plan.approved.includes(key) && !plan.delegated.includes(key))
  const [manual, setManual] = useState(!automatic || attempted.has(end))
  function retry() {
    const text = `Retry Guided ${kind} (${stage}, revision ${plan.review}).`
    return sendBuildChat(stored, text, text, [], { afterTurn: end, mustLand: true }).catch(() => false)
  }
  useEffect(() => {
    if (!automatic || attempted.has(end)) return
    attempted.add(end)
    void retry().then(sent => { if (!sent) setManual(true) })
  }, [end])

  if (failure.stage && (stage !== failure.stage || plan.review !== failure.revision)) return null
  return manual ? (
    <div className="cs-gd-retry">
      <button onClick={() => void retry()}>
        <Codicon name="refresh" size={14} />
        Try again
      </button>
    </div>
  ) : null
}
