import assert from 'node:assert/strict'
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { ALIASES, EXTERNAL, artDataUrl, importsOf, loaderImports } from '../../../tools/bundle/bundle.mjs'
import { CRITICAL_CSS, cssMinify, cssOnlyStub, minifyCssModule } from '../../../tools/bundle/css-minify.mjs'
import { MISSING_HINT, findModules } from '../../../tools/bundle/node-modules.mjs'
import { registerAliases } from '../aliases.mjs'

// --- bundle-css ---
await (async () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
  const modules = findModules(['esbuild', 'typescript'])
  if (!modules) throw new Error(`esbuild or typescript is missing. FIX: ${MISSING_HINT}`)
  const require = createRequire(path.join(modules, 'package.json'))
  const esbuild = require('esbuild')
  const ts = require('typescript')

  const minified = text => minifyCssModule(esbuild, ts, text, 'test.css.js')
  const evaluate = async code => import(`data:text/javascript,${encodeURIComponent(code)}`)
  const canonical = async css => (await esbuild.transform(css, { loader: 'css', minify: true, charset: 'utf8' })).code
  const sameCss = async source => {
    const [before, after] = await Promise.all([source, await minified(source)].map(evaluate))

    assert.equal(await canonical(after.CSS), await canonical(before.CSS))
  }
  const alias = Object.fromEntries(Object.entries(ALIASES).map(([name, target]) => [name, `./${target}`]))

  test('a template is minified and each interpolation kept, as a value, a name or a whole declaration', async () => {
    const source = [
      "const MONO = \"'JetBrains Mono', monospace\"",
      "const PAD = 'padding: 4px; margin: 0;'",
      'const H = 50',
      "const KIND = 'tag'",
      "const PROP = 'color'",
      'export const CSS = `',
      '.a { font: 700 12px ${MONO}; height: ${H}px; }',
      '.b-${KIND} > .c { ${PAD} border: 0; }',
      '.d { ${PROP}: red !important; -webkit-user-select: none; user-select: none; }',
      '.e { ${PAD} }',
      '`'
    ].join('\n')
    const out = await minified(source)

    assert.match(out, /`\.a\{font:700 12px \$\{MONO\};height:\$\{H\}px\}/)
    assert.match(out, /\.b-\$\{KIND\}>\.c\{\$\{PAD\}border:0\}/)
    assert.match(out, /\.d\{\$\{PROP\}:red!important;-webkit-user-select:none;user-select:none\}/)
    assert.match(out, /\.e\{\$\{PAD\}\}`/)
    assert.equal(await canonical((await evaluate(out)).CSS), await canonical((await evaluate(source)).CSS))
  })

  test('an interpolation in a quoted string or url keeps its quotes', async () => {
    await sameCss([
      'const IMAGE = "/art/cover image.png"',
      'const LABEL = \'Press "A"\'',
      'export const CSS = `.a { background-image: url("${IMAGE}"); } .b::before { content: \'${LABEL} or ${LABEL}\'; }`'
    ].join('\n'))
  })

  test('an interpolated declaration keeps the semicolon after it, and a comment before it changes nothing', async () => {
    await sameCss([
      "const BORDER = 'border: 0'",
      "const GLASS = 'background: red; opacity: .5;'",
      'export const CSS = `.a { ${BORDER} ; color: red; } .b { /* glass */ ${GLASS} border-radius: 2px; }`'
    ].join('\n'))
  })

  test('declaration interpolations side by side stay declarations', async () => {
    await sameCss([
      "const GLASS = 'background: red; opacity: .5;'",
      "const PAD = 'padding: 4px; margin: 0;'",
      'export const CSS = `.a { ${GLASS} ${PAD} } .b { ${GLASS}${PAD} color: red; }`'
    ].join('\n'))
  })

  test('interpolations side by side in a selector stay one name', async () => {
    await sameCss([
      "const PREFIX = 'cs-'",
      "const KIND = 'tile'",
      'export const CSS = `${PREFIX}${KIND} { color: red; } @media (min-width: 1px) { .${PREFIX}${KIND} .x { color: blue; } ${PREFIX}${KIND} { margin: 0; } }`'
    ].join('\n'))
  })

  test('a comment with an emoji before a declaration interpolation changes nothing', async () => {
    await sameCss("const GLASS = 'background: red; opacity: .5;'\nexport const CSS = `.c { /* \u{1f579} */ ${GLASS} }`")
  })

  test('an interpolation the minifier would lose fails instead of shipping', async () => {
    await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a { color: red; } ${X}`"), /CSS minifier warns/)
    await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a {} .b { color: x }/* ${X} */`"), /inside a CSS comment/)
    await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a::before { content: '__hrp0__'; } .b { color: ${X} }`"), /placeholder spelling/)
  })

  test('backslashes, backticks and dollar signs in the CSS stay as written', async () => {
    const source = "export const CSS = `.a::before { content: '\\\\2014 \\` $\\{x}'; }`"
    const out = await minified(source)

    assert.equal(await canonical((await evaluate(out)).CSS), await canonical((await evaluate(source)).CSS))
  })

  test('every CSS module the bundle loads means the same once minified', async () => {
    const loaded = await esbuild.build({ absWorkingDir: root, entryPoints: ['page/index.js'], bundle: true, format: 'esm', external: EXTERNAL, write: false, metafile: true, logLevel: 'silent', alias, plugins: [artDataUrl] })
    const files = Object.keys(loaded.metafile.inputs).filter(file => file.endsWith('.css.js'))
    const contents = files.map((file, index) => `export * as m${index} from './${file}'`).join('\n')
    const build = plugins =>
      esbuild.build({
        absWorkingDir: root,
        stdin: { contents, resolveDir: root, loader: 'js' },
        bundle: true,
        format: 'esm',
        write: false,
        logLevel: 'silent',
        alias,
        plugins: [artDataUrl, ...plugins]
      })
    const [before, after] = await Promise.all([build([]), build([cssMinify(ts)])])
    const [original, small] = await Promise.all([before, after].map(result => evaluate(result.outputFiles[0].text)))
    let strings = 0

    for (const [index, file] of files.entries()) {
      for (const [name, value] of Object.entries(original[`m${index}`]).filter(([, value]) => typeof value === 'string')) {
        strings += 1
        assert.equal(await canonical(small[`m${index}`][name]), await canonical(value), `${file} ${name}`)
        assert.ok(small[`m${index}`][name].length < value.length, `${file} ${name} is not smaller`)
      }
    }

    assert.ok(strings >= files.length)
  })

  test('the built bundle and deferred stylesheet carry minified CSS matching the unstubbed composed sources', async () => {
    registerAliases()
    const [{ PAGES }, { splitStyles }] = await Promise.all([import('#pages/index.js'), import('#app/style.js')])
    const expected = splitStyles(PAGES).deferred
    const bundle = readFileSync(path.join(root, 'desktop/plugin.js'), 'utf8')
    const deferred = readFileSync(path.join(root, 'art/page.css'), 'utf8')

    for (const file of CRITICAL_CSS) {
      assert.ok(readFileSync(path.join(root, file), 'utf8').length > 0, `CRITICAL_CSS entry exists: ${file}`)
    }
    assert.match(bundle, /\.cs-mono\{font-family:\$\{/)
    assert.doesNotMatch(bundle, /\.cs-mono \{ font-family: /)
    assert.doesNotMatch(bundle, /\.cs-fr \{ color:var\(--ui-text-primary\); /)
    assert.doesNotMatch(bundle, /\.cs-b-chat\{display:flex/)
    assert.match(bundle, /\.cs-b-new\{box-sizing:border-box/)
    assert.match(bundle.replaceAll('\\\n', ''), /\.cs-engines \.cs-engine-line\{display:flex/)
    assert.match(bundle, /\.cs-b-mp-pop\{/)
    assert.doesNotMatch(deferred, /\.cs-b-new\{box-sizing:border-box/)
    assert.match(deferred, /\.cs-b-chat\{display:flex/)
    assert.doesNotMatch(deferred, /\.cs-b-chat \{ display: flex; /)
    assert.doesNotMatch(deferred, /\bundefined\b/)
    assert.equal(await canonical(deferred), await canonical(expected))
  })

  test('cssOnlyStub fails if a CSS module imports a non-CSS module it would stub', async () => {
    await assert.rejects(
      esbuild.build({
        absWorkingDir: root,
        stdin: {
          contents: "import { ID } from '#core/ids.js'; export const BAD = `.x{content:'${ID}'}`",
          resolveDir: path.join(root, 'page/app'),
          sourcefile: path.join(root, 'page/app/bad.css.js'),
          loader: 'js'
        },
        bundle: true,
        format: 'esm',
        write: false,
        logLevel: 'silent',
        alias,
        plugins: [cssOnlyStub(root, ts)]
      }),
      /cssOnlyStub would stub/
    )
  })

  test('CSS minification does not insert inner line breaks before the outer bundle pass', async () => {
    const longRule = `.a { ${Array.from({ length: 12 }, (_, i) => `--prop-${i}: value-${i}`).join('; ')}; }`
    const out = await minified(`export const CSS = \`${longRule}\``)

    assert.ok(!out.includes('\n'), 'minified template stays on one line without inner lineLimit')
  })
})()

// --- bundle-imports ---
await (async () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
  const modules = findModules(['typescript'])
  if (!modules) throw new Error(`typescript is missing. FIX: ${MISSING_HINT}`)
  const ts = createRequire(path.join(modules, 'package.json'))('typescript')

  // The loader's own specifier pattern (importSpecifierRe), kept here to hold the check to it.
  const DESKTOP = /(from\s*|import\s*\(\s*|import\s+)(['"])([^'"]+)\2/g
  const desktopMaps = (text, at) => [...text.matchAll(DESKTOP)].some(match => match.index + match[1].length === at)

  test('import-shaped text in a string, a template or a comment is not an import', () => {
    const text = [
      'import{jsx}from"react/jsx-runtime";',
      "var a=';import{jsx}from\"react/jsx-runtime\";';",
      "var b='import\"react\";';",
      'var c=`;import{x}from"@hermes/plugin-sdk";`;',
      '/* import"react"; */',
      'export default a+b+c;'
    ].join('')

    assert.deepEqual(
      importsOf(ts, text).map(declaration => declaration.specifier),
      ['react/jsx-runtime']
    )
  })

  test('every form the loader rewrites is accepted, and only those', () => {
    const forms = {
      'import{a}from"react";': true,
      'import a from"react";': true,
      'import*as a from"react";': true,
      "import{a}from 'react';": true,
      'import "react";': true,
      'export*from"react";': true,
      'export{a}from"react";': true,
      'import"react";': false,
      "import'react';": false
    }

    for (const [text, rewritten] of Object.entries(forms)) {
      const [declaration] = importsOf(ts, text)

      assert.equal(declaration.specifier, 'react', text)
      assert.equal(declaration.rewritten, rewritten, text)
      assert.equal(desktopMaps(text, declaration.at), rewritten, `${text}: the loader's pattern disagrees`)
    }
  })

  test('the bundle puts back the space a side-effect import needs and leaves the rest alone', () => {
    const text = 'import{a}from"react";import"react/jsx-runtime";import\'@hermes/plugin-sdk\';var s=";import\\"react\\";";'
    const spaced = loaderImports(ts, text)

    assert.equal(spaced, 'import{a}from"react";import "react/jsx-runtime";import \'@hermes/plugin-sdk\';var s=";import\\"react\\";";')
    assert.ok(importsOf(ts, spaced).every(declaration => declaration.rewritten && desktopMaps(spaced, declaration.at)))
  })

  test('the committed bundle imports exactly the three packages, each in a form the loader rewrites', () => {
    const text = readFileSync(path.join(root, 'desktop', 'plugin.js'), 'utf8')
    const declarations = importsOf(ts, text)

    assert.deepEqual(declarations.map(declaration => declaration.specifier).sort(), [...EXTERNAL].sort())
    assert.ok(declarations.every(declaration => declaration.rewritten && desktopMaps(text, declaration.at)))
  })
})()

// --- bundle-sources ---
await (async () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
  const COPIED = ['page', 'tools/bundle', 'desktop/plugin.js', 'art/page.css', 'player/frame-shim.js']

  test('source edits mark stale the outputs whose source hashes cover them', async t => {
    const work = mkdtempSync(path.join(os.tmpdir(), 'hermretro-bundle-'))
    t.after(() => rmSync(work, { recursive: true, force: true }))
    for (const item of COPIED) cpSync(path.join(root, item), path.join(work, item), { recursive: true })
    const { staleReasons } = await import(pathToFileURL(path.join(work, 'tools/bundle/bundle.mjs')).href)
    const staleAfterEditing = file => {
      const original = readFileSync(path.join(work, file))
      appendFileSync(path.join(work, file), '\n')
      const stale = staleReasons().map(reason => reason.split(' ')[0])
      writeFileSync(path.join(work, file), original)
      return stale
    }

    assert.deepEqual(staleReasons(), [])
    for (const file of ['page/frame/index.js', 'page/shared/player/protocol.js', 'page/shared/player/targets.js']) {
      assert.deepEqual(staleAfterEditing(file), ['desktop/plugin.js', 'art/page.css', 'player/frame-shim.js'], file)
    }
    for (const file of ['page/shared/ui/text.jsx', 'page/app/style.js', 'page/core/tool-words.js']) {
      assert.deepEqual(staleAfterEditing(file), ['desktop/plugin.js', 'art/page.css'], file)
    }
  })
})()
