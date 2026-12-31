// What the sandboxed frame lacks and the player expects: Web Storage, same-origin fetches and a way
// to report its errors. The frame's origin is opaque (sandbox allow-scripts), so storage lives in
// memory for this session, but for a library game's battery save, which the player server keeps
// (saves.js), and same-origin requests go out as CORS requests to the player server, which answers
// them with Access-Control-Allow-Origin.
import { FROM_FRAME } from '#shared/player/protocol.js'
import { post, withoutToken } from './post.js'
import { SAVE_KEY } from './saves.js'

const describe = value => {
  if (value instanceof Error) {
    return value.stack || value.message
  }

  if (typeof value === 'object') {
    try {
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }

  return String(value)
}

export function forwardLogs() {
  const send = (level, values) => post({ cs: FROM_FRAME.LOG, level, text: withoutToken(values.map(describe).join(' ')).slice(0, 2000) })

  for (const level of ['warn', 'error']) {
    const original = console[level].bind(console)

    console[level] = (...values) => {
      send(level, values)
      original(...values)
    }
  }

  addEventListener('error', event => send('error', [`${event.message} @${event.lineno}`]))
  addEventListener('unhandledrejection', event => send('error', ['unhandled: ', event.reason]))
}

const MAX_SAVE_BYTES = 128 * 1024

// Older players store a JSON array of octets. Reject malformed RAM before
// replacing the last good copy or allowing integer conversion to truncate it.
function legacyRam(text) {
  if (text.length > MAX_SAVE_BYTES * 4 + 1) throw new RangeError('Cartridge RAM is too large.')
  const data = JSON.parse(text)
  if (!Array.isArray(data) || data.length > MAX_SAVE_BYTES ||
      !data.every(byte => Number.isInteger(byte) && byte >= 0 && byte <= 255)) {
    throw new TypeError('Invalid cartridge RAM.')
  }
  return new Uint8Array(data)
}

function memoryStorage(seed = {}, saves) {
  const items = new Map(Object.entries(seed))

  const storage = {
    getItem: key => {
      const value = items.get(String(key))
      return value instanceof Uint8Array ? JSON.stringify(Array.from(value)) : value ?? null
    },
    setItem: (key, value) => {
      const name = String(key)
      const text = String(value)
      const ram = saves && name === SAVE_KEY ? legacyRam(text) : null
      items.set(name, text)
      if (ram) saves.write(ram)
    },
    removeItem: key => {
      items.delete(String(key))
    },
    clear: () => items.clear(),
    key: index => [...items.keys()][index] ?? null,
    get length() {
      return items.size
    }
  }

  if (saves) {
    // The bundled player can hand over bytes directly. Keep the JSON interface
    // for existing web builds, and never let a caller mutate an in-flight save.
    if (saves.seed) items.set(SAVE_KEY, saves.seed)
    storage.getExtRam = () => {
      const value = items.get(SAVE_KEY)
      if (value === undefined) return new Uint8Array()
      return value instanceof Uint8Array ? value.slice() : legacyRam(value)
    }
    storage.setExtRam = bytes => {
      if (!(bytes instanceof Uint8Array) || bytes.length > MAX_SAVE_BYTES) throw new TypeError('Invalid cartridge RAM.')
      const snapshot = new Uint8Array(bytes)
      items.set(SAVE_KEY, snapshot)
      saves.write(snapshot)
    }
  }

  return storage
}

/** `saves`: a library game's battery save (saves.js `batterySave`), null for any other frame. */
export function installStorage(params, defaultColor, colorKey, saves) {
  const asked = params.get('color') || ''
  const color = /^[a-z0-9-]{1,40}$/.test(asked) ? asked : defaultColor
  const local = memoryStorage({ [colorKey]: color }, saves)

  Object.defineProperty(window, 'localStorage', { value: local, configurable: true })
  Object.defineProperty(window, 'sessionStorage', { value: memoryStorage(), configurable: true })
}

/** Same-origin requests can never succeed from an opaque origin: send them as CORS requests. */
export function installFetch() {
  const realFetch = window.fetch.bind(window)

  window.fetch = (input, init) => {
    if (init && init.mode === 'same-origin') {
      init = { ...init, mode: 'cors', credentials: 'omit' }
    }

    if (input instanceof Request && input.mode === 'same-origin') {
      input = new Request(input, { mode: 'cors', credentials: 'omit' })
    }

    const response = realFetch(input, init)
    const method = init?.method ?? input?.method
    if (method !== 'POST' || !/(?:^|\/)codex-captures(?:[?#]|$)/.test(input?.url ?? String(input))) return response
    return response.then(result => {
      if (result.ok) post({ cs: FROM_FRAME.CAPTURED })
      return result
    })
  }
}
