import { targetKind, targetLabel } from '#shared/player/targets.js'

// A question belongs to a test-plan ID or the exact untested line. Old build cards still work.
export function questionFor(item, report) {
  return report?.questions?.find(entry => {
    const name = entry.check.toLowerCase()
    return item.key === name || item.key === '#' + name
  })
}

export function promptFor(item, report) {
  const question = questionFor(item, report)
  return {
    text: question?.question ?? item.text,
    replies: question ? [question.works, ...question.issues] : ['Works', 'Something’s wrong']
  }
}

// Answers retain their own pins and notes even when the frame is identical.
export function feedbackFrames(answers) {
  const groups = new Map()
  answers.forEach(({ image }, index) => {
    if (!image) return
    if (!groups.has(image)) groups.set(image, { image, items: [] })
    groups.get(image).items.push(index + 1)
  })
  return groups.values()
}

export function messageFor(game, build, answers, includeIds = false) {
  const title = [game.displayTitle || game.title, build && 'Build #' + build].filter(Boolean).join(' · ')
  const lines = answers.map(({ question, text, pin, item }, i) => {
    const check = includeIds && item?.planId && question !== item.text ? ' [' + item.planId + ']' : ''
    const point = pin ? ' (pin at x=' + pin.x + ', y=' + pin.y + ' on the 160×144 screen)' : ''

    return (i + 1) + '. ' + question + check + point + '\n' + text.trim()
  })

  return ['Playtest feedback · ' + title, ...lines].join('\n\n')
}

function markDetail(mark) {
  const changed = (mark.colors ?? []).some((color, index) => color !== mark.original?.[index])
  const parts = [
    `Mark ${mark.n}: ${mark.name} (${targetKind(mark.role)}).`,
    mark.metadata?.Hardware ? `Hardware: ${mark.metadata.Hardware}.` : null,
    changed ? `Previewed colours: ${mark.original.join(' ')} \u2192 ${mark.colors.join(' ')}.` : null
  ]

  return parts.filter(Boolean).join(' ')
}

export function markAttachments(marks, path, build) {
  // The saved frame's path is unique per take; without one, the time is.
  const take = path || String(Date.now())
  return marks.map(mark => ({
    key: `mark:${take}:${mark.n}`,
    path: path ?? '',
    name: `${mark.n} \u00b7 ${targetLabel(mark.name, mark.role)}`,
    image: mark.image,
    frameDetail: [build && 'Build #' + build, mark.metadata?.Build, path].filter(Boolean).join(' · '),
    detail: markDetail(mark)
  }))
}
