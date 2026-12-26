// Only check.py's whole-tree runs use this cache. A page's import checks can depend on another file's exports.
import { createHash, randomUUID } from 'node:crypto'
import { lstatSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const TARGETS = {
  page: {
    sources: { page: /\.jsx?$/, 'tests/page': /\.mjs$/, 'tests/engine': /\.mjs$/ },
    rules: ['tools/bundle/lint-page.mjs', 'tools/bundle/lint-rules.mjs', 'tools/bundle/lint-dom-assertions.mjs'],
    plugin: 'eslint-plugin-react-hooks'
  },
  engine: {
    sources: { 'engine/src': /\.js$/, 'engine/scripts': /\.mjs$/ },
    rules: ['tools/engine/lint.mjs', 'tools/engine/prettier.json'],
    plugin: 'prettier'
  }
}

function sources(root, dir, pattern, files) {
  const folder = path.join(root, dir)
  if (!lstatSync(folder).isDirectory()) throw new Error('expected a source directory')
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const name = path.join(dir, entry.name)
    if (entry.isDirectory()) sources(root, name, pattern, files)
    else if (!entry.isFile()) throw new Error('cannot fingerprint a link or special file')
    else if (pattern.test(name)) files.push(name)
  }
}

function fingerprint(root, target, env) {
  if ('CI' in env || 'GITHUB_ACTIONS' in env || env.ESLINT_FLAGS || env.NODE_OPTIONS || env.NODE_PATH ||
      env.HERMES_DESKTOP_DIR || env.HERMES_DESKTOP_NODE_MODULES) return null

  try {
    const { sources: inputs, rules, plugin } = TARGETS[target]
    const files = [
      'tools/check/lint-cache.mjs', 'tools/check/lint-runner.mjs',
      'tools/bundle/eslint-run.mjs', 'tools/bundle/node-modules.mjs',
      'tools/npm/package.json', 'tools/npm/package-lock.json', 'tools/npm/node_modules/.package-lock.json',
      ...rules
    ]
    const modules = path.join(root, 'tools/npm/node_modules')
    const require = createRequire(path.join(modules, 'package.json'))
    for (const name of ['eslint', 'globals', plugin]) {
      const entry = require.resolve(name)
      if (!entry.startsWith(path.join(modules, name) + path.sep)) return null
      files.push(path.relative(root, entry), path.join('tools/npm/node_modules', name, 'package.json'))
    }
    for (const [dir, pattern] of Object.entries(inputs)) sources(root, dir, pattern, files)

    const hash = createHash('sha256')
    hash.update(JSON.stringify([target, process.version, env.NODE_ENV]))
    for (const name of files.sort()) {
      const file = path.join(root, name)
      if (!lstatSync(file).isFile()) return null
      const bytes = readFileSync(file)
      hash.update(JSON.stringify([name, bytes.length]))
      hash.update(bytes)
    }
    return hash.digest('hex')
  } catch {
    return null
  }
}

function cached(file, key) {
  try {
    const info = lstatSync(file)
    if (!info.isFile() || info.size > 65536) return null
    const record = JSON.parse(readFileSync(file, 'utf8'))
    if (record.key === key && Number.isSafeInteger(record.files) && record.files > 0 &&
        Array.isArray(record.allowed) && record.allowed.every(line => typeof line === 'string')) {
      return { files: record.files, allowed: record.allowed, errors: [], warnings: [] }
    }
  } catch {
    // Missing or incomplete cache.
  }
  return null
}

function save(file, key, { files, allowed }) {
  const temp = file + '.' + randomUUID()
  try {
    mkdirSync(path.dirname(file), { recursive: true })
    writeFileSync(temp, JSON.stringify({ key, files, allowed }), { flag: 'wx' })
    renameSync(temp, file)
  } catch {
    // A read-only checkout must still be lintable.
    try { rmSync(temp, { force: true }) } catch {}
  }
}

export async function cachedLint(root, target, lint, env = process.env) {
  const key = fingerprint(root, target, env)
  if (!key) return lint()
  const file = path.join(root, '.dev', 'lint-' + target + '.json')
  const hit = cached(file, key)
  if (hit) return hit

  const report = await lint()
  // ESLint fixes before applying page exceptions. A suppressed diagnostic can still have a fix.
  // The engine's only automatic change is formatting, checked independently of its exceptions.
  if (!report.missing && !report.errors.length && !report.warnings.length &&
      (target !== 'page' || !report.allowed.length) && key === fingerprint(root, target, env)) {
    save(file, key, report)
  }
  return report
}
