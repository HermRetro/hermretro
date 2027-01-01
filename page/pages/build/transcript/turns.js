import { visibleWords } from '#pages/build/chat/tool-markup.js'
import { mergeUnfinished } from '#pages/build/chat/report.js'
import { isApproval } from '#pages/build/plan/plan-view.js'
import { replyAssets } from './reply.js'
import { assetKind, capturedFrames, BUILD_STEPS, shortTool, stepFilter, stepImages, stepWords } from './step-words.js'

// Weak keys keep the cache scoped to the transcript's lifetime. A settled turn can
// still receive an answer or a refreshed step, so verify each immutable source row.
const closedTurns = new WeakMap()
const closedBuilds = new WeakMap()

/** The flat transcript as turns, keeping mid-turn user corrections with the work they redirected. A turn is keyed
 *  by its place among the turns, which stays its own when thoughts or steps before it come or go. A turn at work
 *  that has nothing to show yet (`busy`, with no turn or after the last one's end) is a turn of its own. */
export function deriveTurns(items, busy = false) {
  const turns = []
  let start = 0
  while (start < items.length) {
    let end = start + 1
    while (end < items.length) {
      const item = items[end]
      if ((item.kind === 'user' && !item.followup) || (items[end - 1].kind === 'end' && item.kind !== 'end')) break
      end++
    }
    const key = `t${turns.length}`
    const user = items[start].kind === 'user' ? items[start] : null
    const from = start + (user ? 1 : 0)
    const last = items[end - 1]
    const ended = last.kind === 'end'
    const known = ended && closedTurns.get(last)
    if (known && known.key === key && known.user === user && known.items.length === end - from &&
        known.items.every((row, i) => row === items[from + i])) {
      turns.push(known)
    } else {
      const turn = { key, user, items: items.slice(from, end), ended }
      turns.push(turn)
      if (ended) closedTurns.set(last, turn)
    }
    start = end
  }

  if (busy && (!turns.length || turns.at(-1).ended)) {
    turns.push({ key: `t${turns.length}`, user: null, items: [], ended: false })
  }

  return turns
}

export function turnParts(turn, root) {
  const tokens = []
  const prompts = []
  const errors = []
  let end = null
  let report = null
  let reportAt = null
  let firstReport = null
  let replyStart = 0
  const builds = []
  const showStep = stepFilter(turn.items.some(item => item.kind === 'clarify'))

  for (const item of visibleWords(turn.items)) {
    if ((item.kind === 'assistant' || item.kind === 'thought') && !item.held && item.text.trim()) {
      tokens.push({ type: item.kind === 'thought' ? 'thought' : 'text', item })
    } else if (item.kind === 'tools') {
      for (const tool of item.tools) {
        const short = shortTool(tool.name)

        // The build card's words: the last report the turn made.
        if (short === 'build_report') firstReport ??= tokens.length
        const reported = toolReport(tool)

        if (reported) {
          replyStart = tokens.length
          report = reported
          reportAt = tool.info?.reportedAt ?? tool.finishedAt ?? tool.startedAt ?? null
        }

        if (BUILD_STEPS.has(short)) {
          builds.push(tool)
        }

        if (showStep(tool)) {
          tokens.push({ type: 'step', tool })
        }
      }
    } else if (item.kind === 'clarify' || item.kind === 'approval') {
      if (item.answered) {
        tokens.push({ type: 'asked', item })
      } else {
        prompts.push(item)
      }
    } else if (item.kind === 'error') {
      errors.push(item)
    } else if (item.kind === 'end') {
      end = item
    }
  }

  // A turn that ended on thoughts still closes with the words before them: those thoughts end the trace.
  let placed = tokens.length

  while (end && placed > 0 && tokens[placed - 1].type === 'thought') {
    placed--
  }

  // The trace runs from the first step, answer or thought to the last: words alone are a plain reply.
  const started = tokens.findIndex(token => token.type !== 'text')
  // Hidden report attempts bracket retry notes, even if no other step is visible.
  const delivered = report && tokens.slice(replyStart, placed).some(token => token.type === 'text')
  const first = Math.min(started === -1 ? placed : started, delivered ? firstReport : placed)
  const closing = Math.max(delivered ? replyStart : first, tokens.slice(0, placed).findLastIndex(token => token.type !== 'text') + 1)
  const intro = tokens.slice(0, first)
  const outro = tokens.slice(closing, placed)
  const entries = [...tokens.slice(first, closing), ...tokens.slice(placed)].map(token => (token.type === 'text' ? { type: 'note', item: token.item } : token))
  const steps = entries.filter(entry => entry.type === 'step').map(entry => entry.tool)
  const assets = []
  const frames = []

  for (const tool of steps) {
    const samples = capturedFrames(tool, root)
    const byPath = new Map()
    for (const path of stepImages(tool, root)) {
      const known = assets.findIndex(asset => asset.path === path)
      // Only looked at (never written) by every step of the turn that touched it.
      const looked = LOOK_STEPS.test(shortTool(tool.name)) && (known === -1 || assets[known].looked)

      if (known !== -1) {
        assets.splice(known, 1)
      }

      const asset = { path, version: tool.id, kind: assetKind(path), step: stepWords(tool)[1], at: tool.startedAt ?? null, looked }

      assets.push(asset)
      byPath.set(path, asset)
      if (!samples.length && !looked && asset.kind === 'Playtest frame') {
        frames.push(asset)
      }
    }
    for (const path of samples) {
      frames.push(byPath.get(path))
    }
  }

  const lastBuild = builds[builds.length - 1] ?? null
  const presented = [...steps].reverse().find(tool => shortTool(tool.name) === 'present_game' && tool.state === 'done') ?? null

  return {
    intro: intro.map(token => token.item),
    outro: outro.map(token => token.item),
    replies: tokens.filter(token => token.type === 'text').map(token => token.item),
    entries,
    steps,
    prompts,
    errors,
    end,
    assets,
    frames,
    built: builds.some(tool => tool.state === 'done'),
    buildFailed: lastBuild?.state === 'failed' ? (lastBuild.info?.error ?? 'The build failed.') : null,
    buildState: compileState(lastCompile(turn)),
    report,
    reportAt,
    note: presented?.info?.note ?? null,
    // Older requested previews that passed all checks only carry the request in the arguments.
    delivery: presented?.args?.unfinished ? null : presented?.info?.delivery ?? null,
    unfinished: mergeUnfinished(report?.unfinished, presented?.info?.unfinished),
    running: steps.find(tool => tool.state === 'running') ?? null
  }
}

// The steps that make a numbered build (a present or a player refresh alone does not).
const COMPILE_STEPS = new Set(['rom_build', 'web_build'])

function lastCompile(turn) {
  let game = null
  let latest = null

  for (const item of turn.items) {
    if (item.kind === 'tools') {
      for (const tool of item.tools) {
        if (!COMPILE_STEPS.has(shortTool(tool.name)) || !['done', 'failed', 'unknown', 'stopped'].includes(tool.state)) continue
        latest = tool
        // A source build needs the broker or a matching snapshot to identify it as the game.
        if (tool.info?.gameBuild ?? !tool.args?.sourcePath) game = tool
      }
    }
  }

  return game ?? latest
}

function compileState(compile) {
  if (!compile) return null
  if (compile.state === 'stopped') return 'unknown'
  return compile.state === 'done' ? 'built' : compile.state
}

function canMatchSnapshot(tool) {
  // A first sourcePath can create the game. Compact rows need an exact snapshot match to tell.
  return shortTool(tool.name) === 'rom_build' && tool.state !== 'failed' && tool.info?.gameBuild !== false
}

export function buildHistory(turns) {
  const builds = []

  turns.forEach((turn, index) => {
    const cached = turn.ended ? closedBuilds.get(turn) : undefined
    if (cached === null) return
    if (cached && cached.index === index && cached.n === builds.length + 1) {
      builds.push(cached)
      return
    }
    const compile = lastCompile(turn)
    const state = compileState(compile)

    if (!state) {
      if (turn.ended) closedBuilds.set(turn, null)
      return
    }

    let report = null
    let shown = null
    let endAt = null
    let thumb = null

    for (const item of turn.items) {
      if (item.kind === 'end') {
        endAt = item.at ?? endAt
      } else if (item.kind === 'tools') {
        for (const tool of item.tools) {
          report = toolReport(tool) ?? report
          if (shortTool(tool.name) === 'present_game' && tool.state === 'done') {
            shown = tool.info?.unfinished ?? null
          }

          for (const path of tool.state === 'failed' ? [] : (tool.info?.images ?? [])) {
            if (assetKind(path) === 'Playtest frame') {
              thumb = { path, version: tool.id, kind: 'Playtest frame' }
            }
          }
        }
      }
    }

    const said = String(turn.user?.text ?? '').trim()
    const asked = isApproval(said) ? '' : said.split('\n')[0]

    builds.push({
      n: builds.length + 1,
      key: turn.key,
      index,
      state,
      title: report?.title ?? (asked ? (asked.length > 48 ? `${asked.slice(0, 47)}…` : asked) : `Build ${builds.length + 1}`),
      endAt,
      unfinished: Boolean(mergeUnfinished(report?.unfinished, shown)),
      ...(canMatchSnapshot(compile) && compile.info?.romSha256 ? { romSha256: compile.info.romSha256 } : {}),
      buildRef: canMatchSnapshot(compile) ? compile.info?.buildRef ?? null : null,
      resultCall: canMatchSnapshot(compile) ? compile.resultCall ?? null : null,
      thumb
    })
    if (turn.ended) closedBuilds.set(turn, builds.at(-1))
  })

  return builds
}

function toolReport(tool) {
  return shortTool(tool.name) === 'build_report' && tool.state !== 'failed' ? (tool.info?.report ?? tool.report) : null
}

// Presentation and status turns can move the launcher without recompiling.
// Keep its draft tied to the build and use the newest report since that compile.
export function playtestFor(turns, builds, latest) {
  if (latest < 0) return null
  const build = [...builds.values()].findLast(entry => entry.index <= latest && entry.state === 'built')
  for (let i = turns.length - 1; i >= (build?.index ?? 0); --i) {
    if (builds.has(i) && builds.get(i) !== build) continue
    const items = turns[i].items
    for (let j = items.length - 1; j >= 0; --j) {
      if (items[j].kind !== 'tools') continue
      const tool = items[j].tools.findLast(entry => entry.state === 'done' && toolReport(entry))
      if (tool) return { build, report: toolReport(tool) }
    }
  }
  return { build, report: null }
}

/** Whether a turn built the game (cheap: the transcript asks it of every turn): a build step finished, and its
 *  last compile did not fail (a retry that stopped leaves the earlier turn's build the one that plays). */
export function turnBuilt(turn) {
  const compile = lastCompile(turn)
  const state = compileState(compile)
  // A presentation can confirm a playable game even if the compiler only
  // returned a summary. Keep the player with its note, without claiming a build.
  if (state === 'unknown') {
    let after = false
    for (const item of turn.items) {
      if (item.kind !== 'tools') continue
      for (const tool of item.tools) {
        if (tool === compile) after = true
        else if (after && tool.state === 'done' && tool.info?.delivery) return true
      }
    }
    return false
  }

  return (
    (state === null || state === 'built') &&
    turn.items.some(item => item.kind === 'tools' && item.tools.some(tool => tool.state === 'done' && BUILD_STEPS.has(shortTool(tool.name))))
  )
}

// Steps that only look at a picture (it is shown under the step, but the turn did not make it).
const LOOK_STEPS = /^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/

export function madeAssets(parts, root) {
  const made = parts.assets.filter(asset => !asset.looked && asset.kind !== 'Playtest frame')

  for (const asset of replyAssets(parts.replies, root)) {
    if (asset.kind !== 'Playtest frame' && !made.some(entry => entry.path === asset.path)) {
      made.push(asset)
    }
  }

  return made
}
