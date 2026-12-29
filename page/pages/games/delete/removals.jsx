function List({ title, items }) {
  if (!items.length) return null
  return <section>
    <h4>{title}</h4>
    <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
  </section>
}

export function Removals({ plan, changes }) {
  // A binding whose conversation is already gone has no rows to delete. Shared chats are in plan.kept.
  const chats = plan.chats?.filter(chat => chat.targets?.length !== 0).length ?? 0
  const records = plan.source ? ['Build history', 'Image versions'] : []
  if (chats) records.push(chats === 1 ? '1 chat' : `${chats} chats`)
  const saves = plan.saves ? ['Saved progress and backups'] : []
  const previous = plan.previous ? ['Previous version'] : []

  if (!changes && plan.choices.length > 1) {
    return <div className="cs-dl-changes">
      <List title="Game or Both" items={['ROM and build files']}/>
      <List title="Source or Both" items={['Project files', ...records]}/>
      <List title="Both only" items={['Entire game folder', ...saves]}/>
      <List title="Any choice" items={previous}/>
    </div>
  }

  return <div className="cs-dl-changes">
    <List title="Deleted" items={[...saves, ...records]}/>
    <List title="Moved to Trash" items={['Game folder', ...previous]}/>
    {changes && <>
      <List title="Removed files" items={changes.deleted}/>
      <List title="Replaced files" items={changes.replaced}/>
      <List title="Added files" items={changes.added}/>
    </>}
  </div>
}
