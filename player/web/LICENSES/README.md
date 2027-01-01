# Notices for the bundled demo player

`player/web/` is GB Studio's default browser player (the "Binjgb" web template) so the Studio's
Emulator page can run ModRetro's player before the user has a game of their own.

| Files | Project | Licence |
|---|---|---|
| `index.html`, `css/style.css`, `js/script.js` | GB Studio web template (`appData/webTemplates/binjgb`), by Chris Maltby and contributors | MIT, `gb-studio-LICENSE.txt` |
| `js/binjgb.js`, `js/binjgb.wasm` | binjgb by Ben Smith, GB Studio's WebAssembly build (`appData/wasm/binjgb`, includes changes from Daid's fork) | MIT, `binjgb-LICENSE.txt` |

`index.html` is the template with its placeholders filled the way GB Studio's web export fills them
(title, author, background colour); `gbstudio.json` holds GB Studio's default controls. Setup obtains the matching Binjgb WebAssembly
module from GB Studio. The demo is built locally from `player/gb/hello-color.c`.

The studio owns a snapshot of the Chromatic player controls and demo source in `player/gb/`.
They come from the HermRetro engine's `src/web-annotations/` and `examples/hello-color/main.c`
at commit `46874c157`. The MIT notice is in `chromatic-LICENSE.txt`. Engine updates do not
replace these files. Review player changes separately, including save and recording compatibility.
