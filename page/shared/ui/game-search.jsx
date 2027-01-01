import { Codicon } from '#sdk'

export function GameSearch({ inputRef, value, onChange }) {
  function clear(event) {
    if (event.key !== 'Escape' || event.nativeEvent.isComposing || !value) return
    event.preventDefault()
    event.stopPropagation()
    onChange('')
  }

  return <label className="cs-game-search">
    <Codicon name="search" size={15} />
    <input ref={inputRef} type="search" aria-label="Search games" placeholder="Search games" value={value}
      onChange={event => onChange(event.target.value)} onKeyDown={clear} />
  </label>
}
