import { jsx, jsxs } from '#sdk'
import { count, DASH } from '#pages/benchmark/numbers.js'
import { clockAt } from './timeline.js'

export function List({ label, rows }) {
  return jsxs('table', {
    className: 'cs-bm-list',
    children: [
      jsx('caption', { children: label }),
      jsx('tbody', { children: rows.map(([name, value]) => jsxs('tr', { children: [jsx('th', { scope: 'row', title: name, children: name }), jsx('td', { children: value })] }, name)) })
    ]
  })
}

const time = seconds => clockAt(seconds) || DASH
const label = name => name[0].toUpperCase() + name.slice(1)
const toolTime = seconds => typeof seconds === 'number' ? `${Number(seconds.toFixed(2))} s` : DASH

export function Measurements({ data }) {
  if (!data) {
    return null
  }

  const { first, components, edit_tokens: edits } = data
  const replies = Object.entries(data.response_tokens).map(([tool, sizes]) => [
    tool.replace(/^chromatic_/, ''),
    sizes.includes(null) ? null : sizes.reduce((sum, size) => sum + size, 0)
  ])

  return [
    jsx(List, {
      label: data.partial ? 'Milestones · partial' : 'Milestones',
      rows: [['First build', time(first.build)], ['Verified play', time(first.playable)], ['Review ready', time(first.review)]]
    }, 'first'),
    jsx(List, { label: 'Tool time', rows: Object.entries(data.tool_seconds).map(([area, seconds]) => [label(area), toolTime(seconds)]) }, 'time'),
    jsx(List, {
      label: 'Corrections and repeats',
      rows: [
        ['Build/test failures', count(data.failures)],
        [data.unresolved ? 'Recovery · open' : 'Recovery', time(data.recovery_seconds)],
        ['Repeated reads', count(data.repeated_reads)],
        ['Identical exchanges', count(data.repeated_operations)]
      ]
    }, 'repeats'),
    Object.values(components).some(Boolean) ? jsx(List, { label: 'Components', rows: Object.entries(components).map(([action, total]) => [label(action), count(total)]) }, 'components') : null,
    edits ? jsx(List, {
      label: data.partial ? 'Edit tokens · est. · partial' : 'Edit tokens · est.',
      rows: [
        ...Object.entries(edits.by_kind).map(([kind, total]) => [label(kind), count(total)]),
        ['Before first build', count(Object.values(edits.before_build).reduce((sum, size) => sum + size, 0))],
        ['Repeat writes (' + count(edits.rewrites) + ')', count(edits.rewrite_tokens)]
      ]
    }, 'edits') : null,
    jsx(List, { label: 'Reply text tokens · est.', rows: replies.sort((a, b) => b[1] - a[1]).map(([tool, total]) => [tool, count(total)]) }, 'replies')
  ]
}
