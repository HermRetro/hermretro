import { Codicon, jsx, jsxs } from '#sdk'
import { canPlayInBuild, PlayCard } from '#pages/build/player/play-card.js'
import { stepWords } from '#pages/build/transcript/step-words.js'

const WORDS = { done: 'Done', now: 'Building', next: 'Next' }

export function doing(chat) {
  const tools = (chat?.items ?? []).flatMap(item => (item.kind === 'tools' ? item.tools : []))
  const running = tools.findLast(tool => tool.state === 'running')

  return running ? stepWords(running)[0] : chat?.activity === 'writing' ? 'Writing' : 'Thinking'
}

export function BuildProgress({ plan, chat, busy, ctx, game, hardwareOn }) {
  const tasks = plan.tasks
  const done = tasks.filter(task => task.state === 'done').length

  if (!busy && game && tasks.length && done === tasks.length) {
    return canPlayInBuild(game) ? null : jsx(PlayCard, { ctx, game, hardwareOn })
  }

  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsxs('div', {
        className: 'cs-b-pm-row',
        children: [
          jsx('h3', { children: `Building ${game?.title ?? 'the game'}` }),
          jsx('span', { className: 'cs-grow' }),
          tasks.length ? jsx('span', { className: 'cs-b-pm-eyebrow', children: `${done} of ${tasks.length}` }) : null
        ]
      }),
      jsx('div', { className: 'cs-b-pm-bar', children: jsx('i', { className: busy ? 'on' : '', style: { width: `${tasks.length ? Math.max(6, Math.round((100 * (done + 0.5)) / tasks.length)) : 6}%` } }) }),
      jsx('ul', {
        className: 'cs-b-pm-jobs',
        children: tasks.map((task, index) =>
          jsxs('li', {
            className: task.state,
            children: [
              jsxs('div', { children: [jsx('span', { children: task.name }), task.state === 'now' && busy ? jsx('small', { children: doing(chat) }) : null] }),
              task.state === 'now' && busy ? jsx('i', { className: 'cs-b-pm-spin' }) : task.state === 'done' ? jsx(Codicon, { name: 'check', size: 12 }) : null,
              jsx('em', { children: WORDS[task.state] })
            ]
          }, index)
        )
      })
    ]
  })
}
