# The settings menu

The header's Settings button opens the menu over the current page. The page stays visible and inert, with its
nav button still selected. The menu scrolls independently. Tab stays inside, and a click on the backdrop or
Settings closes it. Tabs along the top, rows under them, ↑↓ rows, ←→
values (or tabs, from the tab bar above the first row), ↵ opens, Esc goes back. A tab or a screen only says which
rows it shows; the menu draws them, moves the cursor, takes the keys and writes the hints in the foot. The studio page
keys the menu by the routing visit (`activeVisit` in `#core/routing.js`), so a connection or profile switch, even away and
back at once, drops every open screen, dialog and draft.

## Layout

```
page/app/options/
  menu/               the menu itself: options-menu.js (tabs, screens, keys, hints, SettingsButton), option-rows.js (drawing rows, footHints),
                      options.css.js (with the rules of OptionsDialog, which is #shared/ui/options-dialog.js)
  rows.js             every row kind
  hermes-setting.js   useHermesSetting: a toggle row for one of hermretro's plugin settings in Hermes
  tabs.js             the tab list plus Player and Chromatic tabs
  recorder.jsx        Chromatic’s optional Recorder installation, verification and removal
  build.js            BUILD_TAB, MODEL_SCREEN and PROVIDERS_SCREEN
  dev.js              useDevTab for the private companion
  studio.js           STUDIO_TAB and its Images, Tools & reset and Reset screens
```

A tab is `{ id, label, useRows }`, a screen `{ title, useRows }`. `useRows({ ctx,
studio, back })` is a hook and returns `{ rows, start?, beside?, below?, dialog? }`:

| Key | What it is |
|---|---|
| `rows` | the rows, top to bottom; a falsy entry is dropped, so write `cond && screenRow(...)` |
| `start` | the row the cursor starts on (a screen; default the first); it places the cursor until the first move, or until a row is run or opened |
| `beside` | an element shown to the right of the rows (Player's device art) |
| `below` | an element shown under them (Hermes image settings) |
| `dialog` | an element shown over the box: a confirm or a form; the keys pressed inside it never reach the menu, so it handles its own Esc; the tabs, rows and foot behind it are inert; `OptionsDialog({ title, onCancel, onSubmit?, actions, children })` from `#shared/ui/options-dialog.js` draws one, keeps Tab and Shift+Tab inside it, and its Esc cancels |

The foot's hints come from the rows: ↑↓ Move when there is somewhere to move (two places among the rows and a tab's
tab bar) or, while the cursor is hidden, a row to show, ←→ Change when a row changes, ↵ Open when a row runs or opens a screen, ↵ Choose when the rows are list
items (or the first item's `verb`), and Esc Back always. Running or opening a row, by key, by a click on the row or by a click on its ▶, puts the
cursor on it first. Moving the mouse over a row points the cursor at it; a row the keys scroll under a still mouse is not pointed.
The cursor is remembered apart from whether it shows: it shows while the mouse is over its row or after a key the menu takes,
goes the moment the mouse leaves that row, and the menu, a tab clicked and a screen a click opens start with nothing shown. While
nothing shows, ↑ or ↓ shows the remembered row without moving, and ← and → are left alone. Tabbing into a row moves the highlight to its button. Enter and Space activate that button once.
A touch leaving a row keeps it. A button the mouse focused gives its focus back to the box when the mouse
leaves its row, whatever key was pressed since; a button the keys focused keeps focus and its row highlight.
A screen opened by a mouse click (`detail > 0`) starts hidden, one opened by a key shown.

The four built-in tabs are:

- **Build** groups First step (with the `guided` flag), New chat model, Reasoning effort and Fast mode when supported, Model providers, and Refresh playable copy after each successful build.
- **Player** shows Screen scale for Screen only, Device skin and Open skins folder for Chromatic, and the Playtest panel preference for both. The newest game with a picture supplies the preview. Only the Chromatic view requests the demo player for its skins.
- **Chromatic** has Allow hardware tools, the verified Device software download, the Firmware & activation guide and HermRetro Recorder.
- **Studio** has Engines (official selections, reviewed packages, player installs and compiled game imports), the background and its preview, Allow image generation, Hermes image settings when enabled, Studio version and Tools & reset. That screen holds checks, repairs, Remove downloaded tools and Factory reset. Reset uses the studio page's `#app/reset/use-reset.js` with typed confirmation. Its progress and result stay up when the menu closes.

The private companion adds **Dev** after Studio. Each opening of Settings requests the active workspace's
controls with the `hermretro:dev-settings` window event. The companion supplies the branch, fields, selection and
save callback. Only Save applies changes. Closing Settings discards the draft.

## Add a setting

One line in a tab's `rows`, from `#app/options/rows.js`. A row can start a section with `heading` and display a `preview` beside it. Neither adds a keyboard stop. Every kind takes `gap: true` (a space above it) and
`tone` (`good`, `warn` or `danger`), which colours its value; a list entry that is picked or not keeps ✓ and its own colours.
Every kind also takes `note`, a short quiet line under its label that wraps when the menu is narrow (the Reset screen's reason a part is locked or goes anyway).

| Helper | Shows | Notes |
|---|---|---|
| `choiceRow({ id, label, choices, current, choose, locked })` | ◀ value ▶ | `choices` are `{ id, label }`; `choose(id)`; `locked` shows the value with no arrows |
| `toggleRow({ id, label, on, set, locked })` | ◀ On/Off ▶ | `set(boolean)` |
| `actionRow({ id, label, value, run })` | value ▶ | ↵ or a click on its value or ▶ runs `run`; a null `run` shows no ▶ |
| `screenRow({ id, label, value, screen })` | value ▶ | ↵ or a click opens `screen` |
| `infoRow({ id, label, value })` | value | read-only |
| `itemRow({ id, label, value, picked, choose, verb, choices, current, switchTo })` | ✓ value | an entry of a list screen, chosen with ↵ or a click; `verb` names ↵ in the hints (default Choose); `choices`, `current` and `switchTo` give it ←→ as `choiceRow`; a `picked` that is not a boolean shows the value plain, in its `tone` |

## Add a tab

1. Define `<NAME>_TAB = { id, label, useRows }` in `page/app/options/tabs.js` (or its own file under `page/app/options/` when it has sub-screens) and add it to `OPTION_TABS` in `tabs.js`.
2. A test, `tests/page/app/options/page-options-<name>.test.mjs`: open the menu, click the tab, read its rows and press its keys.

## Add a sub-screen

Define `<NAME>_SCREEN = { title, useRows }` beside its tab, and a `screenRow` pointing at it. The
menu shows its title and a Back button, Back or Esc returns to the row that opened it, and `useRows` gets `back` to return
by itself (as the Model screen does after a choice); `back` closes only that screen, and only while it is on top.

## Save a setting

- **Per browser:** a prefs atom in plugin storage, as `#app/look.js` (`useLook`) or the player's `usePlayerPrefs`;
  the row's `choose` writes it.
- **In Hermes:** `useHermesSetting({ studio, setting, label, heading })` with the setting's key from
  `plugin.yaml`. It reads the status answer and writes with `plugin_setting`, then reads the status again; it shows
  no value and cannot change while the status has none.

## Tests

`tests/page/app/options/page-options-rows.test.mjs` reads the sources: the row kinds, the hints, the tones drawn and a dialog's keys;
`page-options-hover.test.mjs` too: the mouse pointing a row, the hidden cursor, the keys that show it and the focus a row's
button keeps or gives back. The others drive the built
bundle (`node tools/bundle/bundle.mjs` first). The private tab has `page-options-dev.test.mjs` for availability,
navigation, drafts and saving. The other tests are `page-options.test.mjs` (the menu: keys, tabs, values, saving, the
Player tab and Studio background; the Build tab, Model screen and New Game following them; the Chromatic switch, download consent and guide), `page-options-studio.test.mjs` (the Studio tab, its repairs, removal, Images and Reset screens, typed reset, and studio guards for inert menus, changed reset plans, resets outliving the menu and connection switches), and `page-options-models.test.mjs` (connected provider rows, refreshing the catalog, opening Hermes settings without changing game defaults, and the Model screen's cursor, disallowed effort fallback, clicks and focus). A new tab or screen can add a scenario to one of these files or its own `page-options-<name>.test.mjs`.
