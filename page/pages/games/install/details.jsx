import { Codicon, useState } from '#sdk'
import { CartridgeButton } from '#app/games/cartridge.js'
import { usePageArt } from '#app/art.js'
import { useGameImage } from '#app/game-image.js'

export const SOURCE = 'game+source'
const version = game => game.version && 'v' + game.version
const tools = game => ({ gbdk: 'C / GBDK', gbstudio: 'GB Studio' })[game.kind]
const system = game => game.rom?.path ? (game.rom.path.endsWith('.gbc') ? 'Game Boy Color' : 'Game Boy') : null
const join = fields => fields.filter(Boolean).join(' · ')
const size = bytes => bytes < 1024 ? bytes + ' B' : bytes < 1048576 ? Math.ceil(bytes / 1024) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB'

function Cart({ game, library }) {
  const art = usePageArt()
  const image = useGameImage(library, Boolean(library))
  return <div aria-hidden="true" style={{ '--cs-cart': art ? 'url("' + art.cart + '")' : undefined }}>
    <CartridgeButton disabled title={game.title} image={game.cover && typeof game.cover === 'string' ? { thumb: game.cover, cover: true } : image}/>
  </div>
}

function Row({ name, children }) {
  return <div className="cs-share-row"><span>{name}</span>{children}</div>
}

function Hero({ game, library }) {
  return <div className="cs-share-game">
    <Cart game={game} library={library}/>
    <div className="cs-share-title">
      <h3>{game.title}</h3>
      <code>{join([game.author, version(game)])}</code>
      {game.description ? <p>{game.description}</p> : null}
      <div className="meta">{join([system(game), tools(game), game.licence])}</div>
    </div>
  </div>
}

function Files({ report }) {
  const [expanded, setExpanded] = useState(false)
  if (!report?.ok) return null
  const files = report.files ?? []
  return <>
    <div className="cs-share-review">
      <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        <Codicon name={expanded ? 'chevron-down' : 'chevron-right'} size={14}/>Package files ({files.length})
      </button>
      <code>{size(report.size)}</code>
    </div>
    {expanded ? <div className="dl-files">{files.map(file => <div className="dl-fs" key={file.path}>
      <Codicon name="file" size={14}/><span>{file.path}</span><code>{size(file.size)}</code>
    </div>)}</div> : null}
  </>
}

export function PackageDetails({ answer, mode, setMode, edit, account, busy }) {
  const { source, modes, rom, local } = answer
  const report = modes[mode]
  const options = ['game', SOURCE].filter(key => modes[key]?.ok)
  const notices = [...(answer.warnings ?? []), ...Object.values(modes).flatMap(item => item?.problems ?? []).filter(item => !(item.code === 'NO_ROM' && modes[SOURCE]?.ok && !rom))]
  const messages = [...new Set(notices.map(item => item.message))]
  const github = source.url.startsWith('https://github.com/')
  return <>
    <div className="dl-origin">
      <Codicon name={local ? 'file-zip' : github ? 'github' : 'link'} size={17}/>
      <span>{local ? source.ref : source.url.replace(/^https:\/\//, '') + (source.subdir ? '/' + source.subdir : '')}</span>
      {!local ? <code>{source.ref} · {answer.commit.slice(0, 7)}</code> : null}
      <button onClick={edit} disabled={busy}>{local ? 'Change' : 'Edit'}</button>
    </div>
    <Hero game={answer}/>
    {options.length ? <Row name="Contents">
      {options.length === 1 ? <div className="dl-label">{options[0] === 'game' ? 'Game only' : 'Source'}</div> :
        <div className="cs-share-options" role="group" aria-label="Contents">
          {options.map(key => <button key={key} disabled={busy} aria-pressed={mode === key} onClick={() => setMode(key)}>
            {key === 'game' ? 'Game only' : 'Source'}
          </button>)}
        </div>}
    </Row> : null}
    <Row name="ROM">{rom ? <div className="dl-label"><Codicon name="check" size={15}/>{rom.path} · {size(rom.sizeBytes)}</div> : <code>Not built</code>}</Row>
    {mode === SOURCE && answer.project ? <Row name="Project"><code>{answer.project}</code></Row> : null}
    {!local ? <Row name={github ? 'GitHub account access' : 'Connection'}>
      <div className="dl-yes"><Codicon name="shield" size={15}/>{github ? (account ? '@' + answer.account : 'None') : 'SSH'}</div>
    </Row> : null}
    {answer.containsCode && mode === SOURCE ? <div className="dl-warn" title={answer.plugins?.join('\n')}>Contains code</div> : null}
    <Files report={report}/>
    {messages.length ? <ul className="cs-dl-findings">{messages.map(message => <li key={message}>{message}</li>)}</ul> : null}
  </>
}

export function Ready({ answer, mode, result }) {
  const included = mode === SOURCE
  return <div className="dl-hero">
    <Cart game={answer}/>
    <h3>{result.title || answer.title}</h3>
    <code>{join([version(answer), included ? tools(answer) : system(answer), size(answer.modes[mode].size)])}</code>
    <div className="dl-status"><Codicon name="check" size={16}/>{result.playable ? (included ? 'Ready to play · Source included' : 'Ready to play') : 'Source only · No ROM'}</div>
  </div>
}

export function BuildDetails({ game, approval }) {
  return <>
    <Hero game={{ ...game, ...approval }} library={game}/>
    <Row name="Imported from"><code>{approval.origin}</code></Row>
    <Row name="Revision"><code>{approval.commit.slice(0, 12)}</code></Row>
    <Row name="Build tools"><div className="dl-label">{tools(approval)}</div></Row>
    <div className="dl-warn"><Codicon name="warning" size={20}/><span>Only build this version if you trust the source of these files.</span></div>
  </>
}
