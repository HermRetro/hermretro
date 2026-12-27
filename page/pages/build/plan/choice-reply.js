// Pending cards saved by an older gateway can still include freeform-only questions.
export const illustratedQuestions = plan => plan.continuous && plan.questions.every((_, i) => {
  const group = plan.choices?.[i]
  return group?.length >= 2 && group.length <= 3 && group.every(item => item.note && item.name)
})

// All the question text and examples already live in the originating tool call.
export const picksReply = labels => 'My picks\n' + labels.map((label, i) => (i + 1) + '. ' + (label.trim() || 'You decide.')).join('\n')
