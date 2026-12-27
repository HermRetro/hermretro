# core: the plumbing

**Holds:** what pages, areas and the shell all use, one small module each. Hubs: `events.js` (`on`, `emit`,
`createRegistration`), `slots.js` (`Slot`), `page-style.js` (`PageStyle`: the one `<style>` tag the shell's
stylesheet goes in), `background.js` (`Background`: a background behind the page, drawn by the shell's
`app/background-layer.js`), `art.js` (`usePageArt`, the pictures and deferred CSS the backend sends once per session, `page_art`;
`useProviderLogo`, a provider's logo from them). Talking to the backend: `backend.js` (RPC queries), `rpc.js` (RPC
names from the generated `rpc-names.js`), `routing.js` (the hermretro profile), `binding.js` (requests that stay with
the studio visit they began in), `returning.js` (a studio confirmed by its first-run record), `workspace.js`
(per-studio storage keys). Chats and tools: `chat-insert.js` (prompts into
chats), `tools.js` (agent tool names), `tool-words.js` (step labels generated from backend tool declarations),
`tool-results.js`. Values: `ids.js`, `format.js`, `paths.js`.

**Generated:** `rpc-names.js` and `tool-words.js` come from the backend's declarations through
`tools/bundle/rpc_names.py` (`node tools/bundle/bundle.mjs` runs it); never edit them.

**Tabs, events, slots:** none of its own; `events.js` and `slots.js` carry every page's.

**Boundaries** (`tools/bundle/lint-rules.mjs`): core/ sits under everything but `shared/`: it imports only `#sdk`,
`#shared/` and its own files. Code that needs an area, a page or the shell belongs there, not here.

**Tests:** `tests/page/app/registry.test.mjs` (events, slots), `tests/page/shared/shared-utils.test.mjs` (format),
`tests/page/core/registration-lifetime.test.mjs`, `tests/page/pages/build/shared-drafts.test.mjs` (workspace); the page tests
cover the rest through the bundle.
