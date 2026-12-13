export function Lede({ children }) {
  return <p className="cs-lede">{children}</p>
}

// Only the warning tone changes the colour. Unknown tones still show the message.
export function Small({ children, tone }) {
  return <p className={tone === 'warn' ? 'cs-small cs-warn' : 'cs-small'}>{children}</p>
}
