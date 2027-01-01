// Host services for Hermes's runtime-loader.ts. The loader and its plugin store run unchanged.
// Feed the module the loader rewrites to Node via a file beside the SDK stand-in (Node can't
// import a browser blob URL). The harness owns this directory and removes it after the scenario.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

let context
let moduleFile
export function connect(app, work, ctx) {
  context = ctx
  moduleFile = path.join(work, 'installed.mjs')
  // Electron's preload returns IPC promises. The loader can attach .catch() before awaiting them.
  const read = async file => ({ text: readFileSync(file, 'utf8') })
  window.hermesDesktop = {
    desktopPluginsRoot: async () => app,
    readDir: async dir => ({
      entries: readdirSync(dir, { withFileTypes: true }).map(entry => ({
        name: entry.name, path: path.join(dir, entry.name), isDirectory: entry.isDirectory()
      }))
    }),
    readFileText: read,
    readPluginSource: read,
    watchPreviewFile: async () => ({ id: 'test' })
  }
}

export class Blob {
  constructor(parts) { this.source = parts.join('') }
}

export const URL = {
  createObjectURL(blob) {
    writeFileSync(moduleFile, blob.source)
    return pathToFileURL(moduleFile).href
  },
  revokeObjectURL() {}
}

export const createPluginContext = () => context
export const declaredCapabilities = plugin => plugin.capabilities ?? []
export const trackGatewayEventDisposers = (_, register) => register()
export const sdkImportMap = () => ({
  '@hermes/plugin-sdk': './sdk-stub.mjs',
  react: 'react', 'react/jsx-runtime': 'react/jsx-runtime', 'react/jsx-dev-runtime': 'react/jsx-dev-runtime'
})
export const isReadFileErrorResult = result => Boolean(result.error)
export const notifyError = error => console.error(error.message)
export function installPluginSdk() {}
export function forgetPluginPreviewAccess() {}
