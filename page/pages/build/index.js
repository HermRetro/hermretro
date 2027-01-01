import { STUDIO_CSS } from './plan/studio.css.js'
import { GUIDED_CSS } from './plan/guided.css.js'
import { EXAMPLE_CSS } from './plan/examples/examples.css.js'
import { chatless } from '#core/chat-insert.js'
import { keepCatalogs, registerDrafts } from '#areas/models/index.js'
import { notePresented } from '#areas/player/index.js'
import { BUILD_CSS, BUILD_GLASS_CSS, BUILD_RESPONSIVE_CSS, HEADER_CSS } from './build.css.js'
import { Build } from './build-entry.js'
import { watchBuildChats } from './chat/events.js'
import { forgetDeletedChats, injectBuildDraft } from './chat/store.js'
import { COMPOSER_CSS, MENTIONS_CSS } from './composer/composer.css.js'
import { PLAN_CSS } from './plan/plan.css.js'
import { INLINE_PLAYER_CSS, PLAYTEST_CSS } from './player/player.css.js'
import { BUILD_CARD_CSS, CARDS_CSS, HELPERS_CSS, TRANSCRIPT_CSS } from './transcript/transcript.css.js'
import { VIEWER_CSS } from './viewer/viewer.css.js'

export { buildShowing, isBuildSession } from './chat/store.js'
export { openInFullChat } from './chat/actions.js'
export { stepWords } from './transcript/step-words.js'
export { historyItems } from './chat/history.js'
export { deriveTurns, turnParts } from './transcript/turns.js'
export { Said, TraceRow, Worked } from './transcript/worked.js'
export { StepRow } from './transcript/step-row.js'
export { AgentText } from './transcript/reply.js'

/** Its own Build conversation only, never another chat it had. */
function coverRequested({ game, prompt }) {
  if (chatless(game)) {
    return // a game without its source has no chat
  }

  const own = game.session && game.session.thisProfile !== false && game.session.exists !== false

  injectBuildDraft(own ? game.session.storedId : '', prompt)
}

export const BUILD_PAGE = {
  id: 'build',
  label: 'Build',
  Page: Build,
  pad: 'build',
  css: [
    BUILD_CSS,
    TRANSCRIPT_CSS,
    VIEWER_CSS,
    INLINE_PLAYER_CSS,
    CARDS_CSS,
    COMPOSER_CSS,
    BUILD_CARD_CSS,
    HEADER_CSS,
    MENTIONS_CSS,
    BUILD_GLASS_CSS,
    HELPERS_CSS,
    PLAN_CSS,
    GUIDED_CSS,
    STUDIO_CSS,
    EXAMPLE_CSS,
    PLAYTEST_CSS,
    BUILD_RESPONSIVE_CSS
  ],
  register: ctx => {
    watchBuildChats(ctx)
    registerDrafts(ctx)
    keepCatalogs(ctx)
  },
  slots: {
    'build.gameActions': 'Actions beside Builds for the active local game. Props: { ctx, game, busy, conversation }.'
  },
  listens: {
    'games.coverRequested': coverRequested,
    'games.chatPromptRequested': coverRequested,
    'emulator.presented': presentation => notePresented(presentation),
    'games.removed': removed => forgetDeletedChats(removed?.deleted)
  }
}
