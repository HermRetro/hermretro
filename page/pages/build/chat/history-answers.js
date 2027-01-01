// Asked together so the transcript is drawn once, as it will stay.
import { ROM_BUILD_TOOL } from '#core/tools.js'
import { requestBuildSnapshots, snapshotLookup } from '#pages/build/header/build-snapshots.js'
import { BUILD_CHATS, chatRequest, patchChat } from './store.js'
import { settledThoughts } from './thoughts.js'

const ANSWERS_WAIT_MS = 400

/** The flag Hermes streams this session's reasoning by (its `/reasoning show|hide`, else the launch's Reasoning
 *  Blocks setting): true, false, or null while it is not known. */
async function thoughtsShown(runtime) {
  const shown = (await chatRequest('config.get', { key: 'show_reasoning', session_id: runtime }, 10_000).catch(() => null))?.value

  return shown === '1' ? true : shown === '0' ? false : null
}

/** Compact history leaves ROM results unknown until a kept snapshot corroborates the exact row. */
async function confirmedBuilds(stored, game, items) {
  const unresolved = items.flatMap(item => item.kind === 'tools' ? item.tools : [])
    .filter(tool => tool.name === ROM_BUILD_TOOL && tool.state === 'unknown' && tool.resultCall)
  if (!game || !unresolved.length) {
    return new Map()
  }

  const snapshots = await requestBuildSnapshots(game, stored).catch(() => false)

  const lookup = snapshotLookup(snapshots)
  const confirmed = new Map()
  for (const tool of unresolved) {
    const match = lookup(tool)
    if (match) confirmed.set(tool, match.buildRef)
  }
  return confirmed
}

export function historyAnswers(stored, game, runtime, items) {
  return [
    items.some(item => item.held) ? thoughtsShown(runtime).then(shown => ({ shown, confirmed: new Map() })) : null,
    confirmedBuilds(stored, game, items).then(confirmed => ({ shown: null, confirmed }))
  ].filter(Boolean)
}

export function answersSoon(stored, answers) {
  return new Promise(resolve => {
    const done = () => {
      stop()
      clearTimeout(timer)
      resolve()
    }
    const stop = BUILD_CHATS.listen(chats => chats[stored]?.busy && done())
    const timer = setTimeout(done, ANSWERS_WAIT_MS)

    void Promise.all(answers).then(done)
  })
}

/** The confirmed tools are the resume's own objects, so this also settles a transcript that live events have added to. */
export function answered(items, { shown, confirmed }) {
  const markBuild = tool => confirmed.has(tool) ? { ...tool, state: 'done', info: { ...tool.info, gameBuild: true, buildRef: confirmed.get(tool) } } : tool
  const built = confirmed.size
    ? items.map(item => item.kind === 'tools' && item.tools.some(tool => confirmed.has(tool))
        ? { ...item, tools: item.tools.map(markBuild) }
        : item)
    : items

  return shown === null ? built : settledThoughts(built, shown)
}

/** They stay held while Hermes's flag is not known: the page asks again each time the conversation comes on screen. */
export async function settleThoughts(stored, runtime) {
  if (!BUILD_CHATS.get()[stored]?.items.some(item => item.held)) {
    return
  }

  const shown = await thoughtsShown(runtime)

  if (shown !== null) {
    patchChat(stored, chat => ({ ...chat, items: settledThoughts(chat.items, shown) }))
  }
}
