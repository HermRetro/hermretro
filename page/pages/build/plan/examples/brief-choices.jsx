import { Codicon, useState } from '#sdk'
import { identityTopic, topicLabel } from '#pages/build/plan/choice-reply.js'
import { Illustration } from './illustration.jsx'

export function BriefTitle({ cover, title }) {
  const [broken, mark] = useState(false)
  if (broken || !cover) return title
  return (
    <span className="cs-gd-brief-title">
      <Illustration option={cover} name={title} cartridge failed={() => mark(true)} />
      {title}
    </span>
  )
}

export function BriefChoices({ plan, onRevisit }) {
  const rows = plan.decisions.map((row, index) => ({ ...row, index })).filter(row => row.kind === 'question' && row.subject)
  return (
    <div className="cs-gd-brief-picks">
      {['Game design', 'Name & art'].map((title, section) => {
        const group = rows.filter(row => identityTopic(row.subject) === Boolean(section))
        if (!group.length) return null
        return (
          <div key={title}>
            <div className="cs-gd-meta">{title}</div>
            {group.map(({ index, subject, topic, value, by }) => (
              <button key={index} type="button" title={topic} onClick={() => onRevisit('question', index)}>
                <span>{topicLabel(subject)}</span>
                <strong dir="auto">{by === 'agent' ? 'HermRetro' : value}</strong>
                <Codicon name="edit" size={13} />
              </button>
            ))}
          </div>
        )
      })}
    </div>
  )
}
