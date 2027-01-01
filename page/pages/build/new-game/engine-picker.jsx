// Keep the whole release in the draft. An upgrade must never redirect an idea to a different worker.
export function EnginePicker({ choices, release, missing, disabled, choose }) {
  if (choices.length < 2 && !release) return null

  const change = event => {
    const choice = choices.find(item => (item.pin?.sha256 ?? '') === event.target.value)
    if (choice) choose(choice.pin)
  }
  return <label className="cs-b-engine">
    Engine
    <select value={release?.sha256 ?? ''} onChange={change} disabled={disabled}>
      {missing && <option disabled value={release.sha256}>Unavailable</option>}
      {choices.map(({ name, pin }) =>
        <option key={pin?.sha256 ?? 'default'} value={pin?.sha256 ?? ''}>{pin ? `${name} ${pin.version}` : name}</option>
      )}
    </select>
  </label>
}
