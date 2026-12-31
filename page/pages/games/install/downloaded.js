import { host, jsx, jsxs, memo } from '#sdk'
import { RPC_GAME_GO_BACK, RPC_GAME_INSTALL, RPC_GAME_UPDATE } from '#core/rpc.js'
import { Cartridge } from '#areas/games/index.js'
import { ChoiceDialog } from './choice.js'
import { jobFor, jobLabel, running, startJob } from './use-jobs.js'

async function changeGame(ctx, method, params) {
  const started = await startJob(ctx, method, params)

  if (started.error) {
    host.notify({ kind: 'error', message: started.error })
  }
}

export const gameChanges = (ctx, open) => ({
  preview: (game, source = false) => open({ game, source }),
  build: game => open({ game, build: true }),
  remix: game => changeGame(ctx, RPC_GAME_INSTALL, { id: game.id, action: 'remix', commit: game.install.commit }),
  update: game => {
    const advertised = game.install.update.advertised
    return changeGame(ctx, RPC_GAME_UPDATE, { updateId: game.id, ...(advertised ? { advertised } : {}) })
  },
  goBack: game => changeGame(ctx, RPC_GAME_GO_BACK, { id: game.id }),
  reinstall: game => changeGame(ctx, RPC_GAME_UPDATE, { updateId: game.id, repair: true })
})

function Installing({ job }) {
  return jsxs('article', {
    className: 'cs-gcard',
    children: [
      jsx(Cartridge, { disabled: true, game: null, label: job.title, title: job.title }),
      jsxs('div', {
        className: 'info',
        children: [jsx('h3', { title: job.title, children: job.title }), jsx('div', { className: 'cs-gline', children: jsxs('span', { className: 'cs-gst warn', children: [jsx('i', {}), jobLabel(job)] }) })]
      })
    ]
  })
}

const Announcer = memo(function Announcer({ jobs, games }) {
  const titles = Object.fromEntries(games.map(game => [game.id, game.displayTitle || game.title]))
  const said = [...games.map(game => jobFor(jobs, game)), ...Object.values(jobs).filter(job => job.kind === 'install')]
    .filter(running)
    .map(job => `${titles[job.game] ?? job.title}: ${jobLabel(job)}`)

  return jsx('div', { 'aria-live': 'polite', className: 'cs-sr', children: [...new Set(said)].join('. ') })
})

export function Downloaded({ ctx, complete, cards = [], games, jobs, installing }) {

  return jsxs('section', {
    'aria-label': 'Downloaded',
    className: 'cs-dl',
    children: [
      cards.length || installing.length ? jsx('h3', { className: 'cs-dl-title', children: 'Downloaded' }) : null,
      cards.length || installing.length ? jsx('div', { className: 'cs-shelf', children: [...cards, ...installing.map(job => jsx(Installing, { job }, job.id))] }) : null,
      // Missing entries are conclusive only after the entire shelf has loaded.
      complete && jsx(ChoiceDialog, { ctx, games, jobs }),
      jsx(Announcer, { games, jobs })
    ]
  })
}
