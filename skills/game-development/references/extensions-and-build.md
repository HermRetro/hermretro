# Game editor extensions and local builds

## Choose the smallest extension

1. Prefer existing scene types, actor/trigger scripts, variables, custom events, assets, and project settings.
2. Add a project-local JavaScript script-event plugin when creators need a reusable event in the visual scripting UI; custom commands belong to that extension and must not become privileged global event types.
3. Add an engine plugin when a behavior requires C/assembly runtime changes, configurable engine fields, or a genuinely new scene type.
4. Eject the engine only when authorized and necessary; it increases maintenance and upgrade cost.

Examples: a tactics combat scene can be its own plugin-defined scene type; an RPG shop transaction can often be expressed as existing events plus variables; a new camera/runtime behavior may require a targeted engine plugin. Prefer registering a new scene type over replacing a built-in one because overriding upstream behavior makes upgrades harder.

GB Studio plugins live inside a project's `plugins/` directory and can package assets, JavaScript-defined scripting events, engine configuration, or C/assembly source. Inspect both the installed GB Studio version and neighboring plugin examples before choosing the exact manifest/file shape. Do not assume a plugin format from another release.

Useful official references:

- [Project plugin formats, script events, and custom scene types](https://www.gbstudio.dev/docs/extending-gbstudio/plugins/)
- [Engine eject and upgrade implications](https://www.gbstudio.dev/docs/extending-gbstudio/engine-eject/)
- [Official plugin catalog](https://github.com/gb-studio-dev/gb-studio-plugins)

## Local desktop workflow

The normal creative loop is:

```text
GB Studio desktop editor ↔ real project resources ↔ studio tools
                                              ↓
                                    GB Studio CLI / GBDK
                                              ↓
                                 actual .gb or .gbc cartridge
                                              ↓
                               emulator screenshot and input
```

Use `chromatic_toolchain_doctor` to inspect the official CLI, GBDK, runtime, and optional
editor/emulator components. Default readiness is compatible metadata, not
executable proof. Request `tasks:["projectBuild"]` for the native project path.
A ready standalone `cBuild` does not establish it. Named opt-in `cli-version`,
`gbdk-version`, and `emulator-import` probes execute only those bounded checks,
not a game build or ROM boot. Honor the reported roots and provenance; never
infer CLI availability from an app bundle or PyBoy health from a compiler check.

For missing dependencies, follow the [setup skill](../../setup/SKILL.md).
Carry the authorized setup through to working tools. Use the studio's managed
toolchain. Keep generated files separate from the authored project.

GB Studio's official CLI uses `make:rom` for the native cartridge. `make:web`
and `make:pocket` produce separate exports. `export` produces a GBDK source
project and `export -d` exports generated project data. In the studio, use
the corresponding tools for cartridge builds and browser play.

For a quick scene-local check, the official desktop editor's **Run Scene**
uses a temporary starting scene and coordinates. When the project's Run Scene
selection-only option is enabled, that preview can compile the selected scene
set. This is a desktop preview, not a full-game regression from the authored
starting point. The supported CLI exposes no corresponding scene-start or
reduced-scene flag, so do not rewrite the user's starting scene or claim a
reduced CLI build. Keep full-game tests on the ordinary native build path.
See the [upstream desktop build implementation](https://github.com/chrismaltby/gb-studio/blob/ccb891b2670134ba8237416772eea4ed09d34e1e/src/store/features/buildGame/buildGameMiddleware.ts#L54-L72)
and [CLI commands](https://github.com/chrismaltby/gb-studio/blob/ccb891b2670134ba8237416772eea4ed09d34e1e/src/apps/gb-studio-cli/gb-studio-cli.ts#L123-L158).

For interactive browser play in Build It, prefer the cached official export.
Open it with `chromatic_web_preview {}`. See the [browser preview guide](../../rom-debugging/references/chromatic-preview.md)
for recovery and live controls. For a separate web export, use the same
project-relative path in both calls.

```text
chromatic_web_build {"outputPath":"build/browser-preview"}
chromatic_web_preview {"outputPath":"build/browser-preview"}
```

Open every `chromatic_web_preview` build only in **the studio player**. If it
is unavailable or blocked, retain the URL and report the concrete limitation.
Never launch or fall back to an external browser.

The preview runs official `make:web` and serves the genuine Binjgb/WebAssembly
player with its actual cartridge at a private capability-authenticated
localhost URL. Reuse that preview while iterating. Unchanged authenticated exports
do not recreate HTML or assets, including across sessions. Refresh a changed
build at a safe point without interrupting human play, saves or recordings.
`force:true` explicitly requests an authoritative refresh/rebuild.
`chromatic_web_build` produces the export without a server.
`chromatic_web_preview_close {}` closes the server without deleting the cached
build. Close only a temporary preview you own when its work is complete.
Never generate a substitute HTML emulator. Use the [headless gameplay fallback](../../rom-debugging/references/stepped-playtesting.md#when-browser-play-is-unavailable)
when the player is unavailable. PyBoy frames establish separate gameplay evidence.

Build the selected `.gbsproj` without a custom `outputPath`. The library keeps
one ROM at `build/game.gb` or `build/game.gbc`. Before rebuilding, record the
current hash and retain any frames needed to compare revisions. Pass the
returned absolute `outputPath` to cartridge inspection.

```text
chromatic_rom_build {}
chromatic_rom_inspect {"romPath":"<returned-rom-path>"}
```

When the investigation requires authenticated same-build debug information,
request it explicitly from an official project build.

```text
chromatic_rom_build {"captureDebugArtifacts":true}
```

The returned `debugArtifacts` identify the generated `symbols.noi`, `globals.i`,
and SHA-256 digests for both files and their exact ROM. Check that the artifacts
are present and match this build. Never silently reuse another build.
A direct GBDK C-source probe cannot capture project-build artifacts.
Use those authenticated artifacts with the explicit source-aware mode described
in [stepped playtesting](../../rom-debugging/references/stepped-playtesting.md). ROM-only
testing remains available without them. Supported build layouts additionally
return `sourceProvenance` and `sourceDebugAbi`. Otherwise inspect
`sourceDebugUnavailableReason` instead of guessing an engine layout.

The separate [standalone C build](standalone-c.md) compiles a Game Boy C file
with GBDK. A successful C compilation proves the local compiler works. Build
the `.gbsproj` itself to establish that the user's scenes compiled. Report
which path ran.

Official CLI builds retain stderr and return classified `warnings` and bounded
actionable `diagnostics`. `diagnosticsTruncated` reports when more diagnostic
records exist. The exact official-CLI `[DEP0190] DeprecationWarning` record is a
known dependency subprocess warning. Check other warning text independently.
GBDK does not inherit the official CLI's classification. A nonzero compiler exit,
missing output ROM, invalid cartridge header, or bad Nintendo logo remains a failure.

Build commands must write generated cartridges only to authorized output
locations. Let the studio choose the game's ROM. Leave authored resources
and other tracked cartridges unchanged.

## Color and compatibility

- `mono`: monochrome original-Game-Boy-compatible project.
- `mixed`: color-enhanced project with a monochrome original-hardware fallback.
- `color`: Game Boy Color-only project; additional color-specific hardware features are available.

These are **native game project-setting values**. The ROM builder and cartridge inspector instead use `dmg`, `gbc`, and `gbc-only`, respectively. Do not pass a project-setting value to a ROM-build `colorMode` argument.

The filename extension alone is not authoritative; inspect the cartridge header's CGB flag. Color projects provide eight background palettes and eight sprite palettes, with four colors per palette; sprite index zero is transparent. Actual per-scene limits depend on engine allocation and selected mode, not just the theoretical hardware maximum.

## Source material

- [Upstream GB Studio CLI examples](https://github.com/chrismaltby/gb-studio#cli-examples)
- [Official ROM, web, and Analogue Pocket export documentation](https://www.gbstudio.dev/docs/build/)
- [Official project settings, color modes, and music drivers](https://www.gbstudio.dev/docs/settings/)
- [GBDK-2020 toolchain and examples](https://github.com/gbdk-2020/gbdk-2020)
