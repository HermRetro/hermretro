import { Codicon } from '#sdk'

export function Card({ label, title, children, actions, hidden = false }) {
  return (
    <section hidden={hidden} className="cs-gd-review">
      <header>
        <div className="cs-gd-meta">{label}</div>
        <h2>{title}</h2>
      </header>
      {children}
      {actions && <footer className="cs-b-pm-review">{actions}</footer>}
    </section>
  )
}

export function Primary({ disabled, onClick, children }) {
  return (
    <button type="button" className="go" disabled={disabled} onClick={onClick}>
      {children}
      <Codicon name="triangle-right" size={15} />
    </button>
  )
}

export function Tabs({ items, current, onPick }) {
  return (
    <div className="cs-gd-tabs">
      {Object.entries(items).map(([key, label]) => (
        <button type="button" key={key} aria-pressed={key === current} onClick={() => onPick(key)}>
          {label}
        </button>
      ))}
    </div>
  )
}
