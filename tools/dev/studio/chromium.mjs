// The SDK smoke test and the studio use the same local browser installation.
import { existsSync, readdirSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

export function chromiumPath(chromium, desktop) {
  const own = chromium.executablePath()
  if (existsSync(own)) return own
  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH || (process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright') : path.join(os.homedir(), '.cache', 'ms-playwright'))
  const inside = process.platform === 'darwin'
    ? ['chrome-mac-arm64', 'chrome-mac'].flatMap(folder => [`${folder}/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`, `${folder}/Chromium.app/Contents/MacOS/Chromium`])
    : ['chrome-linux64/chrome', 'chrome-linux/chrome']
  const folders = existsSync(cache) ? readdirSync(cache).filter(name => /^chromium-\d+$/.test(name)).sort((a, b) => Number(b.slice(9)) - Number(a.slice(9))) : []
  for (const folder of folders) for (const file of inside) if (existsSync(path.join(cache, folder, file))) return path.join(cache, folder, file)
  throw new Error(`no Chromium for Playwright\nFIX: cd ${desktop} && npx playwright install chromium`)
}
