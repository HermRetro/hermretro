import { BACKGROUNDS } from '#backgrounds/index.js'
import { BASE_CSS } from '#shared/styles/base.css.js'
import { RESPONSIVE_CSS } from '#shared/styles/responsive.css.js'
import { WORKING_CSS } from '#shared/ui/working.css.js'
import { FIRST_RUN_CSS } from '#areas/setup/index.js'
import { UPDATE_CSS } from '#areas/update/index.js'
import { OPTIONS_CSS } from './options/menu/options.css.js'
import { RESET_CSS } from './reset/reset.css.js'
import { SHELL_CSS } from './shell.css.js'

export function composeStyles(pages) {
  const chunks = page => [...(page.css ?? []), ...(page.tabs ?? []).flatMap(tab => tab.css ?? [])]

  return [
    BASE_CSS,
    SHELL_CSS,
    FIRST_RUN_CSS,
    RESET_CSS,
    UPDATE_CSS,
    OPTIONS_CSS,
    WORKING_CSS,
    ...BACKGROUNDS.flatMap(background => background.css ?? []),
    ...pages.flatMap(chunks),
    RESPONSIVE_CSS
  ].join('')
}
