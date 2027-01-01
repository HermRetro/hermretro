# Emulator

The page hosts ModRetro's player or the build's verified local player. For local players the bar offers pause and restart and hides device and capture actions. The player itself is the shell's (it stays loaded while other pages are
shown); this page's `Page` (`emulator-page.js`) adds the bar above it (`emulator-bar.js`) and the notice, and its `OverPlayer` what lies over the foot of the player's stage without moving it
(`over-player.js`: the rebuilt banner, or the user's Chromatic over all of it, `#areas/chromatic`);
the captures strip (`captures/captures.jsx`, mounted only while the strip is visible,
eight items per page, refreshed on open, request or a successful capture) lists the `captures` RPC (`backend/player/rpcs.py`, which reads `list_captures` in
`backend/player/captures.py`: the game's `captures/` folder, newest first by `createdAt`). Under an MP4 or WebM the GIF
button (`captures/gif-button.jsx`) takes up to six seconds from where that video stands. `captures/pictures.js` uses
a separate player to read the frames and find the end of a WebM with no duration in its header.
`captures/gif.js` fits the GIF under the 3 MB cover limit by reducing the scale from 3 to 1 and, only if needed,
showing fewer pictures for the same duration. `capture_image` checks that the game still owns this folder
and that no reset has cleared the captures since the page listed the video.
Playing a clip holds the emulator until playback stops or the clip leaves the strip. Taking the game
fullscreen pauses the clip. The frame reports a successful capture upload to the parent without forwarding
the media or its URL. Saves during an active gallery read trigger one refresh after the read finishes.
Rapid Play choices share a single save of the outgoing game and open only the final selection.
The descriptor adds the row under it (`beside-chat/row.js`). `beside-chat/` is the emulator tab beside the chat that opens when
the agent presents a game: a tab of the tool panel in Hermes's new layout, where it takes the game once it is on screen,
a column of its own in the classic one. The nav segment carries a live dot while a game is loaded elsewhere, a red one while a Chromatic is recorded where nobody sees it (`Badge`).
Padding `flush`, no footer.

**Tabs:** none.

**Events:** emits `emulator.presented` `{ gameId, seq, note, t, fromHistory, sessionId?, conversationId? }` each time
the agent presents a game (`beside-chat/present.js`). The timestamp uses the registry clock. Session IDs let Build
recognize presentations from the conversation it just created. The tab beside the chat also hears `games.removed` (it reads its
game again: a game gone from the library closes the tab, unless the shelf lists it as away; one whose ROM is gone has its
player read again), and a game without its source shows no Ask Hermes in either bar (the demo keeps its own).

**Slots:** declares `emulator.barActions`: buttons in the bar after the keyboard light, for the user's own game
(not the demo), rendered both on the Emulator page and in the emulator tab beside the chat
(`beside-chat/tab.js`). Props `{ ctx, game, hardwareOn }`. Games fills it with Install.

**Starts with the plugin** (`register`): `watchBuilds(ctx)`, which opens the tab beside the chat on a
presentation and refreshes the live beside-chat tab after builds, and `watchChromatic(ctx)`, which lets go of the
Chromatic when its studio connection ends or its game is removed or replaced. Both players check their own game through
`game_build_status` and use the shelf for build notifications when an older backend lacks that RPC.

**Uses from other pages:** `#pages/build/index.js` (is a session a Build conversation, which game Build shows,
tool results).

**Tests:** `tests/page/pages/emulator/page-emulator.test.mjs` (the Emulator page, game picking and chatless players), `tests/page/pages/emulator/page-emulator-panels.test.mjs` (the tab beside the chat, tool panel and Chromatic setup),
`tests/page/core/slots.test.mjs` (the slot's props, the same on the Emulator page and beside the chat, and a host recipe
for each place it is drawn); the first two also show Games' Install in each bar. The captures strip's and its GIFs' are in
`tests/page/pages/emulator/captures/`, the Chromatic's in `tests/page/areas/chromatic/`.

## When the player stays black

Errors inside the player frame reach the app's developer console as `[Chromatic player] <text>` warnings
(`page/shared/player/bridge.js`, forwarded by `page/frame/sandbox.js`). The stage (`page/areas/player/stage.js`)
says what it is waiting for: "Starting the player for <game>…" while the `player` RPC runs, "The player could not
start" with Refresh when that RPC failed, and with Build it in chat when the game has no playable build. If a frame
does not report ready within eight seconds, Retry requests a fresh frame after the current one
keeps its save. A late ready signal reveals the original player and removes Retry. If the frame
reports ready but stays black, compare the game's `web.buildId` or `web.sha256` (`game_build_status`) with `buildId` or
`romSha256` (`player`). When they differ after a successful status check, the bar offers "Load the new build"
(`emulator-bar.js`). More in
[Common symptoms](../../../.agents/skills/hermretro-dev-debugging/references/debugging.md#common-symptoms).

## Adding a tab here

Make a folder `page/pages/emulator/<tab>/` with an `index.js` exporting `{ id, label, Page }` (plus `events`,
`listens`, `slots`, `contributes`, `css` as a page has), then list it in `tabs: [...]` of
`page/pages/emulator/index.js`. The shell draws the tab bar and remembers the chosen tab
(`app/page-view.js`); `Page({ shell })` gets the same `shell` as the page. Full steps:
[Adding to the page](../../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page).
