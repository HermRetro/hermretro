// What the backend's page_art answers: the pictures and deferred CSS in art/.
import { readdirSync, readFileSync } from 'node:fs'

const ART = new URL('../../art/', import.meta.url)
const BANNER = /^\/\*\*\n(?: \*[^\n]*\n)*? \*\/\n/

export const artFile = name => readFileSync(new URL(name, ART))

export const artUrl = name => `data:${name.endsWith('.svg') ? 'image/svg+xml' : 'image/png'};base64,${artFile(name).toString('base64')}`

export const artCss = () => readFileSync(new URL('page.css', ART), 'utf8').replace(BANNER, '')

export const pageArt = () => ({
  ok: true,
  cart: artUrl('cart-hermretro.png'),
  hermes: artUrl('hermes.png'),
  css: artCss(),
  logos: Object.fromEntries(readdirSync(new URL('providers/', ART)).map(name => [name, artUrl(`providers/${name}`)]))
})
