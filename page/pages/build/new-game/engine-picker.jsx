// Match the same complete identity the broker requires. A remembered digest alone can be stale.
export function selectedEngine(choices, draft) {
  const saved = draft.engineRelease
  const current = choices.find(({ pin }) => pin && saved &&
    ['api', 'id', 'version', 'sha256', 'contract'].every(key => pin[key] === saved[key]))
  if (current) return { choice: current, release: current.pin, missing: false }
  if (saved && draft.idea) return { release: saved, missing: true }
  return { choice: choices[0], release: choices[0]?.pin ?? null, missing: false }
}

export function EnginePicker({ choices, release, missing, disabled, choose }) {
  if (choices.length < 2 && !missing) return null

  const change = event => {
    const choice = choices.find(item => (item.pin?.sha256 ?? '') === event.target.value)
    if (choice) choose(choice.pin)
  }
  return <label className="cs-b-engine">
    Engine
    <select value={missing ? 'unavailable' : release?.sha256 ?? ''} onChange={change} disabled={disabled}>
      {missing && <option disabled value="unavailable">Unavailable</option>}
      {choices.map(({ name, pin }) =>
        <option key={pin?.sha256 ?? 'default'} value={pin?.sha256 ?? ''}>{pin ? `${name} ${pin.version}` : name}</option>
      )}
    </select>
  </label>
}
