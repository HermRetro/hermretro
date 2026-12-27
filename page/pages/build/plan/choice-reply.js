// Pending cards saved by an older gateway can still include freeform-only questions.
export const illustratedQuestions = plan => plan.continuous && plan.questions.every((_, i) => {
  const group = plan.choices?.[i]
  if (group?.length === 1 && group[0].given) return true
  return group?.length >= 2 && group.length <= 3 && group.every(item => item.note && item.name)
})

// All the question text and examples already live in the originating tool call.
export const picksReply = labels => 'My picks\n' + labels.map((label, i) => (i + 1) + '. ' + (label.trim() || 'You decide.')).join('\n')

const topics = { play: 'Gameplay', look: 'Art direction', name: 'Game name', cover: 'Cover art', start: 'Start screen' }
export const topicLabel = topic => Object.hasOwn(topics, topic) ? topics[topic] : topic
export const identityTopic = topic => ['name', 'cover', 'start'].includes(topic)
