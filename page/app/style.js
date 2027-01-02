import { BACKGROUNDS } from '#backgrounds/index.js'
import { NEW_GAME_CSS } from '#shared/styles/new-game.css.js'
import { GAME_SEARCH_CSS } from '#shared/styles/game-search.css.js'
import { BASE_CSS } from '#shared/styles/base.css.js'
import { RESPONSIVE_CSS } from '#shared/styles/responsive.css.js'
import { WORKING_CSS } from '#shared/ui/working.css.js'
import { ENGINES_CSS, FIRST_RUN_CSS } from '#areas/setup/index.js'
import { UPDATE_CSS } from '#areas/update/index.js'
import { OPTIONS_CSS } from './options/menu/options.css.js'
import { RESET_CSS } from './reset/reset.css.js'
import { SHELL_CSS } from './shell.css.js'

/** Splits critical first-paint CSS (inline in desktop/plugin.js, including UPDATE_CSS so the restart dialog stays
 *  styled against an older gateway) from deferred CSS (OPTIONS_CSS + page rules, built into art/page.css). */
export function splitStyles(pages) {
  const chunks = page => [...(page.css ?? []), ...(page.tabs ?? []).flatMap(tab => tab.css ?? [])]

  return {
    before: [
      BASE_CSS,
      SHELL_CSS,
      NEW_GAME_CSS,
      FIRST_RUN_CSS,
      ENGINES_CSS,
      RESET_CSS,
      UPDATE_CSS,
      WORKING_CSS,
      ...BACKGROUNDS.flatMap(background => background.css ?? [])
    ].join(''),
    deferred: [OPTIONS_CSS, GAME_SEARCH_CSS, ...pages.flatMap(chunks)].join(''),
    after: RESPONSIVE_CSS
  }
}

export function composeStyles(pages) {
  const { before, deferred, after } = splitStyles(pages)

  return before + deferred + after
}
