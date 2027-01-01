# The emulator, the library RPCs and the frame

## The emulator beside the chat

User request: show **our** emulator (the Emulator page's bar + ModRetro's real player from `backend/player/server.py`,
Hermes Edition Nous Black) beside the chat instead of the engine's page in the in-app browser — and only
when the agent is ready to present the game after making it, never for the whole of development
(user requirement: "it should not be there the entire time"). Builds open nothing.

- **Agent tool `chromatic_present_game`** (plugin-owned, toolset `chromatic`, registered next to
  `chromatic_studio_device_cli`; not an engine tool, not in the pinned manifest). Params
  `{note?: string ≤300, unfinished?: string, project?: absolute folder}`. The project is `project` when given (in a game's Build
  conversation only that game: else `ONE_GAME_PER_CONVERSATION`; a library game from any chat but its own
  conversation: `GAME_CHAT_ONLY`), else the game whose Build conversation this
  is, else the chat's lane selection (broker `activity` op, memory only, never starts the broker), else the
  library game whose chat link is this conversation (`host.chat_project`). It uses a verified direct build when
  available (`game.direct_play.playable` checks the compiler receipt, current source revision and ROM bytes).
  A game the shell plays (installed from a link, or written in C) needs its own ROM, `build/game.gb[c]`
  (`game.play.playable_freshness`); a game written in C is then held to its recorded build by digest alone
  (`pipeline.rom_state`). Otherwise it requires a fresh web export
  (`game.freshness.export_freshness`: `build/web` exists, is the engine's own (its `.codex-web-build.json` lists the ROM
  and `index.html` with hashes that still match), plays the game's ROM byte for byte
  (`build/game.gbc` or `.gb`, when that file exists; not in a batteryless project), is not older than the last ROM build — the registry's `lastBuild.t`, else that ROM's file
  time — and its sources are unchanged (`lastWebExport.sources`, a
  content digest; for an older record, no source file newer than the copy), where the
  export's time is the later of its ROM file and `lastWebExport.t`, which the broker records on every successful
  `web_preview` open, because the engine reuses an export whose sources did not change without rewriting its
  files, unless a newer build of those sources made another ROM, which the export then plays; a failed build after it also counts as stale); otherwise `{ok:false, code:"BUILD_FIRST", error,
  nextStep}`, the next step saying whether to build again or only to remake the copy with `chromatic_web_preview`. On success it records the presentation in the games registry
  (`games[id].chat`, `games[id].presented = {t, note}`, and the bounded `presentations` list) and returns
  `{ok:true, studio:{gameId, playerUrl, title, note, presentedAt, preview?}, message:"Shown to the user beside the chat."}`.
  It never calls an engine tool or a device; the approval hook lets it through; a delegated subagent is
  refused (`PARENT_ONLY`).
- **Trigger.** `register()` subscribes with `ctx.onEvent` (fallback `host.onEvent`) to the gateway event
  `tool.complete`, payload `{tool_id, name, args, result, …}` (`result` already JSON-parsed by
  `tui_gateway/tool_progress._on_tool_complete`), envelope `session_id`. Only a successful
  `chromatic_present_game` (`result.ok` and `result.studio.gameId`) opens or fronts
  `host.openWorkspace('hermretro.emulator.<game id>', {minWidth: '22rem', title: 'Emulator · <studio.title>', …})`:
  in Hermes's new layout (`<html data-shell="portal">`) with `surface: 'tool-panel'` and a `tabLead` icon, a tab of
  the tool panel; in the classic layout with `dock: {pane: 'workspace', pos: 'right'}`, a column of its own. Hermes
  shows tool-panel tabs only beside a chat (mounted but undisplayed elsewhere, which `host.paneVisibility` does not
  say), so there the tab takes the game once its own box is laid out (`WAITING` in `beside-chat/state.js`,
  `useOnScreen` in `tab.js`), and the Emulator page's Open beside the chat goes to the chat (`host.navigate('/')`, Hermes's new chat: resuming the
  chat the user left would need its exact owner and tab, which the SDK does not hand a page). `chromatic_rom_build` / `chromatic_web_preview`
  completions bump a counter so open beside-chat tabs check their game at once.
- **ModRetro Build It.** Opening or recovering a verified export with `chromatic_web_preview` also emits
  `desktopPreview: { gameId, openedAt }` in the live tool result. The selected Build conversation opens its
  player if the surface is free. Repeated opens attach to the existing game. The event stays separate from a
  completed presentation, and a replay cannot reopen a dismissed player. Status and input never trigger an open.
  The empty `plugin.hermretro.preview` event wakes a player RPC check for a fresh opening in the selected
  conversation, even with tool progress off. The page repeats that check at turn end if the event was missed.
  A custom export under `build/` plays through its verified pin without replacing the library build. Only the
  newly opened player asks to recover a saved moment. Attached players expose **More → Saved states**.
  Manual Play uses the player's `previewEligible` flag to request a matching live binding.
- **Fallback.** The gateway sends `tool.complete` only while the chat's tool progress is not `off`, so every
  `message.complete` (600 ms later) calls RPC `presentations` with `since` = the backend's `now` from the
  previous answer minus 1 s and presents the newest one per game. The first answer uses the backend's
  clock and elapsed time since plugin startup to keep the same five-second lookback.
  Presentations are de-duplicated by `<gameId>:<presentedAt>`, so one heard through both paths is acted on once.
- **Presenting again** loads the newest build in the open tab directly (the player query and frame key
  change, no banner): it is an explicit "try this now". The note appears as a slim, dismissible line
  (`.cs-side-note`) between the bar and the player; a presentation without a note shows none.
- **Rebuilt without presenting.** An open tab keeps the `Hermes rebuilt <game> · Load the new build`
  banner (no auto-reload). A closed tab is never reopened by builds.
- **User's own button.** The Emulator page's **Open beside the chat** (under the player, hidden on
  desktops without `openWorkspace`) opens or fronts the current game's tab on request. There is no
  auto-open setting any more (the old `sideEmulator` / `sideOpened` storage keys are unused).
- **One live player.** A module atom names the surface that runs the game: `'page'`, `'side:<id>'` or
  none. Opening the Emulator page, a presentation opening a tab, or **Bring it here** takes it; the other
  surface unmounts its frame and shows "Playing beside the chat" / "Playing in hermretro" with
  Bring it here (which asks for a current player URL and starts the game again). An explicit Play also asks for a
  current URL. A surface that unmounts gives it up; a visible surface
  takes it when nobody has it.
- **Tab content.** Same `EmulatorBar`, `PlayerNotice`, `PlayerStage` and annotate / Ask Hermes code as
  the page, in `.cs-page.cs-side` (stage fills the tab; the player inside scales by height and width).
  Page keys reach the game only after the user last clicked inside the tab, so the chat keeps its keys.
- **Rebuilt check.** Both emulators poll the selected game's `game_build_status` summary every 5 s while visible and holding playback.
  The beside-chat tab also checks on taking playback, showing the live tab again, and a build or turn ending
  while it is active. When the RPC returns method not found (`-32601`), the check uses a successful
  shelf response from the same profile. The Studio uses its existing 30 s shelf refresh, and the tab
  reads the shelf on its next check. Other failures keep the last successful game data and hide the rebuild
  action until a check succeeds. An explicit `web: null` leaves the build comparison unavailable. A running
  direct frame can keep playing across source edits or a failed rebuild while its ROM remains intact.
  The Studio still looks up a remembered pick without playback and clears it only when the per-game check
  confirms it is gone.
- **Agent side.** `rom_build` / `web_preview` results no longer carry any Studio address
  (`studio`/`studioPlayerUrl`/`studioGameId` are gone) and the engine's own preview address is not offered
  after a build. The delivery skill tells the agent to wait until the game is ready for
  the user to try, then call `chromatic_present_game` (do not use `desktop_preview`/`drive_preview` for the
  game); only if the user says they cannot see the emulator, open `studio.playerUrl` from
  `chromatic_present_game` with `desktop_preview`; without desktop tools, give the user that URL.
- No openWorkspace (older desktops): a presentation opens nothing and nothing breaks; the page keeps its
  player.

## RPC (all `plugin.hermretro.<name>`)

### `games` → library
Params: none. Result:
```json
{ "ok": true, "games": [ {
    "id": "<sha1 of projectRoot, 12 hex>",
    "gameIdentity": "<stable game ID, 32 hex>" | null,
    "title": "Comet Drift",
    "projectRoot": "/abs/path",
    "kind": "gbstudio" | "gbdk",
    "state": "ready" | "changed" | "failed" | "unbuilt",
    "rom": { "path": "/abs/…gbc", "sha256": "…", "size": 131072, "builtAt": 1731400000 } | null,
    "webExport": true,
    "web": { "sha256": "…", "builtAt": 1731400000 } | null,
    "thumb": "data:image/png;base64,…" | null,
    "cover": false,
    "card": { "title": "…", … } | null,
    "layout": { "ok": true, "problems": [ { "code": "…", "path": "…", "message": "…" } ], "warnings": [ … ] },
    "imported": false,
    "published": false,
    "install": { "local": false, "origin": "https://github.com/…", "source": "https://github.com/…", "url": "…", "ref": "main", "commit": "<40 hex>", "mode": "game" | "game+source", "rom": "build/game.gbc", "installedAt": 1731400000, "edited": false,
                 "update": { "available": true, "version": "0.0.1", "remoteVersion": "0.0.2" } | null, "previous": { "version": "0.0.1", "commit": "<40 hex>" } | null, "repair": false } | null,
    "duplicateId": [ "/home/you/hermretro/games/comet-drift-copy" ] | null,
    "displayTitle": "Comet Drift",
    "version": "0.0.2" | null,
    "job": { "id": "…", "kind": "install" | "update" | "go_back", "game": "…", "title": "…", "state": "running" | "needsChoice" | "succeeded" | "failed", "step": "fetching" | null, … } | null,
    "chat": { "sessionId": "…", "title": "…", "conversationId": "…", "profile": "…", "thisProfile": true } | null,
    "session": { "storedId": "…", "createdAt": 1731400000, "thisProfile": true, "profileName": null, "exists": true } | null,
    "stages": { "all": [ "brief", "style", "art", "level", "levels", "presentation" ], "guided": true, "delegated": [], "review": 1, "approved": [ "brief" ], "shown": "style" | null, "questions": [ ], "building": false } | null,
    "error": "<last build error, ≤240 chars>" | null
  } ],
  "unavailable": [ "<unreadable registered game id, or one whose folder is away while its job runs>", … ],
  "pending": [ … ],
  "gamesDir": "/abs/…/games",
  "recoveryFolders": [ "/abs/…/games/.hermretro-installs/recovered/…", … ],
  "demo": { "id": "demo", "title": "Hello Color", "kind": "gbdk", "note": "ModRetro example" },
  "device": { "hardwareEnabled": false, "skipped": false }
}
```
`demo` is the built-in demo cartridge. It is never part of `games[]`, so the Games shelf stays the user's library.
The registry is `state_dir/games.json`, updated by the broker whenever a lane selects or builds a project (`Lane.remember` paths for `project_select`/`project_create`/`rom_build`/`web_preview`). `state` = `failed` if the last build failed, `changed` if any file under the project's sources is newer than the ROM (for a game written in C: its ROM is not the recorded build of its sources as they stand, by digest, `pipeline.rom_state`), `unbuilt` without a ROM, else `ready`. On the shelf a downloaded C ROM without a matching local build is also `ready` when both ROM and source digests match the package. Presentation still requires a recorded build. `webExport` reports an available player: a current direct receipt, a shell ROM for an installed game or a game written in C, or the web export. `web` describes that player's ROM, and includes `buildId` for a direct frame so a settings-only change can trigger the rebuilt banner. The banner otherwise compares `web.sha256`. `layout` is `layout_check.check` (`backend/game/layout_check.py`): a problem keeps the game from being presented; a warning names something that stays local, or something in `art/` out of place. `install` says where a download or local import came from (`backend/install/gateway/installs.py`), null for a game made here; `edited` is whether its files changed since. An installed game, and a game written in C, plays its ROM in the bundled player (`shell: true`, `backend/game/play.py`): its `webExport`/`web` describe that ROM, never a web export of its own, and its player URL is pinned to that ROM's SHA-256 (`rom-<sha>/index.html`; the server answers 409 once the ROM changed). A game the shell plays has no other ROM than `build/game.gb[c]` (`backend/library/shelf.py` `artifacts_for`): with those gone (Delete ROM) it is `unbuilt`, `rom` null and `webExport` false, on the shelf and in `game_build_status` alike, whatever else `build/` holds. A game without its source has `state` `romChanged` (Play disabled, no Build) when its checked ROM changed, and `source` false: no chat anywhere (`chatless`, `page/core/chat-insert.js`). Every game also carries `imported` (a remix of downloaded source), `published` (a publish record, so Share opens on GitHub), `section` (`mine` or `downloaded`), `version` and `flash` (`{ok}` or `{ok: false, code}`: what Install on Chromatic shows, `backend/device/flash_rules.py`); the shelf adds `deviceOp`, its newest page flash.

On `ok: false` the page shows the read error and retains any cached result. A nonempty `unavailable` list
shows the shelf's read notice alongside the cards that loaded. An empty library requires a successful
answer with no unreadable games or unresolved recovery folders. Games offers to open each recovery folder
or copy its full path when the folder is on a remote host.
The Build page keeps the selected ID if it appears in `unavailable`, and clears a missing selection otherwise.

### `game_build_status` → check one game's build
Params `{ "id": "…" }`. Result `{ ok, game: { id, title, projectRoot, rom, webExport, web, shell?, install, chat, session },
device: { hardwareEnabled } }`. The result omits shelf images, card data and source state. Errors include
`NO_GAME` for confirmed removal and `UNAVAILABLE` when the library, project, or an existing export's ROM cannot be read.

Desktop sends `summary: true` to `games` and `game_build_status`. Games adds `catalog: true` to its shelf reads.
Later native catalog rows can have `state: unchecked` with null `rom`, `web` and `flash`, and `webExport: false`.
Play and Install check the selected build. Build requests the regular summary. A visible cartridge or Build Play
card that needs artwork resolves its `imageVersion` through `game_image`.
Build and the Emulator resolve the selected game's image version before saving a title screen. The full install
details remain available on request.

### `game_thumb` → store a title screen
Params `{ "id": "…", "png": "data:image/png;base64,…" }` (≤ 64 KB). Saves `state_dir/thumbs/<id>.png`; `games` returns it from then on. Result `{ "ok": true }`.
Studio captures from the current player frame after it loads and reports that it is playing.
Build requires a ready game matching the live ROM and build identity. Its turn must have a successful
presentation matching the shelf's game ID and `presentedAt` and the most recent event when available.
The summary omits that time after a newer build. A status read, missing tool history, unfinished report
or requested preview cannot supply a frame. A rejected cover with no fallback can use a frame once the image read succeeds.
This local thumbnail never supplies a publishing cover. A hidden or paused frame waits until it is visible and playing again, and a new frame gets its own capture attempts.

### `player` → open the real player for a game
Params `{ "id": "…" }`. Result `{ "url": "http://127.0.0.1:<port>/<token>/<id>/index.html", "romSha256": "…", "title": "…", "skins": [{ "id", "name", "swatch" }], "skin": "…" }` (`skins`: bundled and personal skins for the inline player's finish menu; `<hermretro home>/skins/<id>/` takes precedence over the same bundled ID; `skin`: the one a player starts in) or `{ "error": "…" }` (no web export → message telling the user to build it from chat).
A direct result adds `buildId` and `builtAt` and returns a `direct-<buildId>/index.html` URL. The ID binds the
canonical ROM hash, source revision and effective settings. Opening a new frame or fetching its ROM requires the
current receipt and ROM; captures also require that frame's own generation and build.

For a live ModRetro preview, `{ id, desktopPreview: true }` asks for a binding to the worker that the Build
conversation already owns. The gateway verifies the profile, conversation, project, source revision, ROM and
runtime. Only the current player receives the binding in the `preview` frame command. The frame checks its loaded
cartridge and runtime again before connecting. The worker accepts this per-export token for control polls,
history reads and managed recording uploads from the sandbox. Manual captures and battery saves stay on the
Desktop server. A new, untouched preview can recover the latest state paused. A running game keeps its own
position. About every five seconds the worker saves a changed frame, keeping eight states per exact build.
Restores that would change cartridge RAM roll back. Restart begins from power-on and keeps the history.

`{ "id": "demo" }` or `{}` opens the demo cartridge (`"demo": true` in the result): GB Studio's default browser player bundled in `player/web/` (MIT notices in `player/web/LICENSES/`) with verified Binjgb and ModRetro's demo built on demand by GBDK from `examples/hello-color/main.c`, served as `rom/hello-color.gbc`. During setup a request with `preparing: true` may receive `pending: true` until the SDK and runtime are ready. No project is involved; its captures go to `<library dir>/captures/demo` (`captures`/`capture_image` accept `demo` too).

The backend runs one loopback HTTP server (stdlib `ThreadingHTTPServer`, `127.0.0.1`, random port, 32-byte random path token, started lazily in the gateway process, daemon thread). For `/<token>/<id>/…` it serves:
- `index.html` uses the bundled stock page or the game's export, with these additions:
  - in `<head>`, before anything else: the **frame shim** `player/frame-shim.js`, generated from `page/frame/` by `tools/bundle/bundle.mjs` (never edit it): in-memory `localStorage`/`sessionStorage` because the sandboxed frame has an opaque origin (the finish from `?color=`), but for a library game's battery save (`page/frame/saves.js`): the player's `extram` key starts from the script tag's `data-save` (the game's `<library>/saves/<id>.sav` in base64, empty without one), each write of it is posted to `codex-save` with `data-save-revision` or the revision the last write got, one at a time. Each write has a fresh receipt id. An uncertain write retries the exact same id, revision and bytes before sending newer progress. A final page exit can send newer RAM immediately with the pending write id in `after`, since the page may never see another reply. A 409 stops uploads. A flush (the page's `flush`, `pagehide`, and the player's Restart, which goes ahead only once it is kept) holds the game (`playback.js`, a hold of its own beside the page's), then writes the cartridge RAM the player marked changed (`vm`, handed over by the engine bootstrap) and answers whether the server kept it. A 409 blocks handoff and Restart until the user discards the conflicted RAM. Other failures, including a write stalled for 1.8 seconds, also offer Retry save. Both offer Download save (the current RAM, inside the sandbox) and a confirmed Discard & reload. The game pauses for confirmation. Escape cancels and returns focus to Discard. The page’s `resume` releases its explicit save hold. A persisted `pageshow` releases only the separate `pagehide` hold. A Restart that did not reload lets the game run on. The `document.oai.annotation` host the engine's annotation registers with; the inline view (`?view=screen|device` hides the player's own controls); the page's commands (see Page ↔ frame messages); player state, console error and focus/blur posts. `backend/player/frame.py` fills its `__DEFAULT_COLOR__`/`__COLOR_KEY__` placeholders. In a guest's frame (a game that is not in the library, `backend/player/README.md`) the script tag carries `data-guest` and the shim registers no annotation host.
  - before `js/script.js`: the engine bootstrap (a `Binjgb` wrapper that sets `module.codexRuntimeSha256` and calls the annotation modules' `installInputOwner`). When the vendor script calls the wrapper, it queues the handoff of the lexical emulator and audio bindings to the visibility shim before the ROM loader starts playback.
  - before `</body>`: `<script type="application/json" id="codex-web-annotations-context">{romSha256, romPath, sourceRevision, runtimeSha256, captures:{generation}}</script>` (no `captures` for a guest) and the annotation modules' `bridge.js`.
- For a verified direct build, HTML and player assets come from the bundled stock runtime. The route serves
  the receipt's configuration and verified canonical ROM bytes. Other authored games use the export's files (`js/*`, `css/*`, `rom/*`, `gbstudio.json`) read-only, path-checked to stay inside `build/web`.
- `codex-annotations/v-<sha256>/<file>.js` from the prepared engine (`<hermretro home>/.cache/engine-runtime-<identity>/src/web-annotations`, falling back to `engine/src/web-annotations`), served as they are except `device-colors.js`, the finishes `view.js` imports: in its place the plugin serves the skins (`backend/player/skins.py`, from the bundled and personal skin folders) as its `DEVICE_COLORS`, in their order, with an empty `DEVICE_RAIL_ORDER` (none of the engine's rail places) (`frame.device_colors`). The version covers the whole module graph, including the generated finishes. With no skins, the engine's own module is served.
- `codex-annotations/chromatic-<id>.(webp|png)` from the selected skin folder’s `skin.webp` or `skin.png`, whatever extension is asked for; nothing else (404).
- `codex-captures` POST (multipart: `kind`, `metadata`, `media`): save to `<projectRoot>/captures/<iso>-<kind>.<png|webm|mp4>` + `.json`; reply exactly `{id, kind, bytes, path, metadataPath, sha256, createdAt, url: "./codex-captures/<id>/media", metadataUrl: "./codex-captures/<id>/metadata"}`; GET those two URLs back.
  The player indexes fragmented Chromium MP4s before download or upload (`engine/src/web-annotations/mp4.js`). For older players, `backend/player/mp4.py` indexes a fragmented upload before publication. The reply's `bytes` is what the player sent, the sidecar's `bytes` and `sha256` are the saved file's.
  The engine's `metadata` (`engine/src/web-annotations/recording.js`): a screenshot's `{schemaVersion, source, status, mimeType, bytes, width, height, captureRequested, encodedAt}`; a video's `{schemaVersion, source, mimeType, status (complete or partial), error, bytes, width, height}` (four times the game's size, MP4 where the browser records it and WebM elsewhere) plus timing (`startRequested`, `stopEvent`, `elapsedMs`, `chunks`…) and audio fields; both get `game` (the build identity). A recording the agent started also carries `managed: {recordingId, requestedDurationMs, observedDurationMs, stopReason}` (`recording-controller.js` `metadata()`) and `x-codex-recording-*` headers, which this server ignores; the plugin stores `metadata` as sent.
- `codex-save?revision=<revision>&write=<id>` POST (a library game's cartridge RAM, its bytes as the body, 1 byte to 128 KiB) → `{ "ok": true, "revision" }`, or 409 when the revision is not the save's now (another player of the game saved since, the game's folder changed under its id, it was deleted, or the Games reset ran): kept as the game's battery save, per game whatever build wrote it (a rebuilt game's own check, GB Studio's save signature or the C save piece's version and check sum, decides whether it reads an older one), and the next frame of the game starts from it, as a Chromatic keeps its save through power-off. The shim reuses the write id (32 lowercase hex digits) and exact payload when retrying a lost response. The server can repeat its last acknowledgement for each of 32 recent games when the original revision, current owner and data, and reset epoch still match. Legacy requests without an id use ordinary revision checks. Unreadable or invalid saves block startup with a 503 and Retry, and reject writes with a 503. The demo and a guest keep none. The agent's emulator (PyBoy) still boots every session with no save.
- `codex-states` GET on the Desktop server returns an empty list. A connected ModRetro preview reads history
  from the worker's private route using its own binding.
- `codex-device` POST → `{generation, devices: [], rom:{sha256}, available:false, blocked:false, detecting:false}`. Installing from inside the player stays off: the Studio's own Install on Chromatic is a page button with hermretro's own confirm dialog (`device_install`, which only the page reaches). Do not proxy flashing here.
- Asset caching is private. The versioned modules, content-addressed WASM, and local CSS and scripts with `?hermretro_asset_sha256=<sha256>` in the frame can be cached as immutable. ROMs, configuration, skin art and unversioned runtime assets revalidate with ETags. Large files stream with `no-store`, which also applies to the frame document, APIs, captures and errors.
- Every response allows the frame's opaque origin (`Access-Control-Allow-Origin: *`), with `X-Content-Type-Options: nosniff` and the correct MIME type. Default device colour: the shim seeds `localStorage['codex-gb-studio:device-color:v1']` with the first skin unless the page passes a valid `?color=`.

### `presentations` → games the agent presented
Params `{ "since"?: number, "cursorOnly"?: boolean }` (seconds, backend clock). Result `{ "ok": true, "now": <backend time>,
"presentations": [{ "gameId", "title", "t", "note", "sessionId", "conversationId", "profile", "thisProfile" }] }`,
oldest first, at most 20, only those with `t > since`. Written by `chromatic_present_game` (registry key
`presentations`, newest 100 kept). Used by the desktop when `tool.complete` does not arrive.
Build passes `cursorOnly: true` to capture the selection time. This returns an empty list without opening the registry.

### `captures` → list

The open strip shows eight items at a time. A successful frame upload posts {cs:'captured'} to
its own bridge. The strip refreshes for that game, including after device captures, with no timer.
Playing a video holds the game until the clip stops or leaves the strip.

Params `{ "id": "…" }` → `{ "captures": [{ "path", "kind", "createdAt", "url" }] }` where `url` is the loopback media URL (frame-independent: `http://127.0.0.1:<port>/<token>/<id>/codex-captures/<cid>/media`).

## Page ↔ frame messages
Defined once in `page/shared/player/protocol.js` (page side `shared/player/bridge.js`, frame side `frame/commands.js`); every message is an object whose `cs` names it, and the page accepts only messages from its own frame's window.
- page → frame: `{cs:'cmd', type, …}` with `type` one of `key {key, code, down}`, `snap {id}`, `hold` (pause + suspend audio while the surface is hidden), `release`, `theme {css}`, `view {view}` (`full` | `screen` | `device`), `press {action}` (one of the player's own buttons: play, sound, restart, history, screenshot, record-video, annotate), `finish {id}`, `annotate {on}`, `mark-color {id, index, value}` (value null resets), `mark-remove {id}`, `marks-take {id}`, `flush {id}` (hold the game and keep the battery save now; answered by `flushed`), `resume` (the frame stays: its game runs on). Whatever replaces or takes away the live player's frame waits for it in `afterSaves` (`shared/player/live.js`): a new owner (`claimLive`: one pending claim per surface, dropped by `releaseLive` when that surface closes, its frame then getting `resume`; Benchmark's Play view closes when its claim fails), a new frame of the same surface (`usePlayerQuery`, whose `opened` keeps the frame's key until then), the Build player's game switch or Close and Studio's navigation away from that Build visit (`leave` in `use-inline-player.js`), Play on a game in the Games page (the Emulator page's game, its controls and its remembered selection change only then) and Open beside the chat leaving the page in Hermes's new layout (`leaveLive`). It runs the change once every frame that keeps a save answered `kept`; on a failed save or no answer in 2.5 s nothing changes and the frames get `resume`. The page reports an unanswered flush or a hidden player’s failure through a notification. A late success for the latest timed-out flush allows a pending build to request a fresh save. It never authorizes a handoff by itself. A frame that keeps no save is replaced at once. Removals the page does not start (the chat taking the Build player while Hermes works, Hermes leaving the page, closing the tab) have only `pagehide`.
- frame → page: `{cs:'listening', saves}` (`saves`: whether it keeps a battery save) starts a fresh document's state, cancels pending replies from the previous document, and prompts the host to send its current `hold` or `release` and the app's colours (`theme`) before the player is ready. Later replies are `{cs:'keys', keys}` (held PC keys), `{cs:'focus', value}`, `{cs:'log', level, text}`, `{cs:'snap', id, url}`, `{cs:'state', controls, ready, paused, muted, annotating, recording}`, `{cs:'marks', marks}` (inline annotate, each `{n, id, name, role, metadata, colors, original, image}`), `{cs:'marks-taken', id, image, marks}` (answers `marks-take`, then annotate ends), `{cs:'flushed', id, kept}` (answers `flush`), `{cs:'save-recovered', discarded?}` (unblocks a pending build change after a retry or confirmed discard), `{cs:'annotate', target:{name, role, metadata}, note, image}` (the full view's single pick with the in-frame note card). A manual pause survives `release`.
- A guest forwards an unhandled Escape as `{cs:'escape'}`. Only Build history acts on it, returning focus to Preview.
- Ask HermRetro / annotate: the page saves the frame through `capture_image` (`{id, png}` → `{path}` under `<project>/captures/`) and attaches it to the game's message box (in the Build page; elsewhere `host.composer.insertText`, falling back to a new chat in the studio profile) with what was marked, its metadata and the note. Nothing is sent automatically.

## Install
Games shelf (Install on Chromatic in a card's menu), the Emulator bar and the tab beside the chat (**Install**) check the game with `device_install prepare` and offer any missing setup in `#areas/setup/device-setup.jsx`. They continue through `startFlash(game, surface, target)` (`page/pages/games/device/flash.js`), with the `flash` the game object carries (the tab's from `game_build_status`). It opens hermretro's own confirm dialog where it was pressed, asked every time, with no chat and no agent turn: `Looking for your Chromatic…` (`device_install devices`, `timeoutMs` 120000), `No Chromatic found` with the scan's diagnostics and Try again, one row per device (`Player 1 · <location>`, no default; one device is chosen by itself), then the confirmation (title, version, device, ROM size, full SHA-256, `Last flashed from this computer: …`, the erase warning, Install, Cancel). The card then shows `Installing on Chromatic…` (`device_install status` every second, `page/pages/games/device/use-device-ops.js`), its end in `host.notify` (with Record, [the Chromatic in the emulator's place](../../../../page/areas/README.md#chromatic-the-chromatic-in-the-emulators-place)), and `Install outcome unknown` with Check. Disabled with `Build it first`, `Changed since its build`, `ROM changed`, `No checksum from its author` or `Busy`. The backend picks the ROM (`backend/device/flash_rules.py`) and the broker writes it (`backend/broker/page_flash.py`). The dialog guards against mistakes, not against a process running as the user (`AGENTS.md`, rule 6).
