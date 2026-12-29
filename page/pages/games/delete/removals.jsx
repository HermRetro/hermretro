import { Codicon } from '#sdk'

function List({ title, items, icon, files = false }) {
  if (!items.length) return null
  return <section className={files ? 'cs-dl-filelist' : undefined}>
    <h4><Codicon name={icon} size={14}/>{title}</h4>
    <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
  </section>
}

const MOVED = { game: 'ROM and build files', source: 'Project files', everything: 'Game folder' }

export function Removals({ plan, part = 'everything', changes }) {
  const records = []
  const moved = [MOVED[part]]
  if (plan.previous) moved.push('Previous version')
  if (part === 'everything' && plan.saves) records.push('Saved progress and backups')
  if (part !== 'game') {
    if (plan.source) records.push('Build history', 'Image versions')
    // A missing conversation has no rows to delete. Shared chats are in plan.kept.
    const chats = plan.chats?.filter(chat => chat.targets?.length !== 0).length ?? 0
    if (chats) records.push(chats === 1 ? '1 chat' : `${chats} chats`)
  }

  return <div className="cs-dl-changes" aria-live="polite">
    <List icon="trash" title="Permanently deleted" items={records}/>
    <List icon="folder" title="Moved to Trash" items={moved}/>
    {changes && <>
      <List files icon="remove" title="Removed files" items={changes.deleted}/>
      <List files icon="diff-modified" title="Replaced files" items={changes.replaced}/>
      <List files icon="add" title="Added files" items={changes.added}/>
    </>}
  </div>
}
