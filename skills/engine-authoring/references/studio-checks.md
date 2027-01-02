# Check an imported cartridge

Review `p.report()["changes"]` after [import](studio.md). Compare the source and HermRetro Engine ROMs at the same
decision points, including a failed attempt, a return trip and a save reload.

Studio can use the first scene or font when a default ID is empty or stale. Check the resolved
`start` and the fallback IDs in `changes`. Each zero collision dimension becomes 16 pixels.
Missing explicit references still block import.

## Scenes and art

* Each room has its own indexed background. Font and terrain tiles share space. Short compressed
  color and collision maps fill missing cells with zero.
* Check entry through both sides of a [one-way tile](terrain.md). Ladder, 45° and paired
  shallow ramps can share a tile with individual collision faces. Bit 7 becomes `tagged`.
  Map any custom behavior with `hr_tagged(x,y)` at pixel coordinates.
* Include shared tileset PNGs and sidecars. HermRetro Engine repacks patterns per room. Swap tiles by coordinate.
  Manual flips apply on color screens with automatic flips off.
* Automatic color uses up to four colors per tile and eight palettes. A matching `.mono.png` fixes
  shade indices. Test equal starting palette slots, edits and restoration for backgrounds, sprites,
  UI and emotes. SGB palettes and regions need an SGB-enabled source.
* Test sheet, palette and body changes on room entry and return. Pinning uses screen coordinates.
  Studio persistent actors use HermRetro Engine `always_awake` independently of collected items.
  Check [layer order](images.md#layered-sprites), per-piece palettes and priority.

## Actors and scripts

* Move speed uses 32nds of a pixel per update for paths, grid turns, pointers and ships.
  Zero stops progress until another script changes the speed. Test both directions and a short final step.
  Actor contact stops both axes. A negative sprite offset can put part of an NPC outside the room.
* State events use the Studio **name**. [Frame offsets](animation.md#playback) wrap within a track.
  Actor speeds are masks on the shared scene clock. Speed 255 pauses. Check idle loops during
  dialogue, a direction change and the held final frame.
  For platform games, check both directions through takeoff and landing. The up and down slots supply
  the right and left air poses. An explicit state wins until reset, including after a sheet change.
* Actor IDs, `$self$` and script arguments resolve per scene. Swaps load the new collision box.
  Position uses the drawing anchor. Move with `x` and `y`, measure with `vectorX` and `vectorY`.
* The first overlapping [zone](actors.md#interactions) wins. Platforms can repeat on a fresh
  press and shooters can test camera entry. Point-and-click [hotspots](pointer.md) use A.
  Inspect `zone:<name>` or `hotspot:<name>` with the name from `p.name("trigger",id)`.
* An engine field used in math keeps its declared sign. The older Store event reads
  every byte as signed. Embedded math folds constants before running.
* Check diagonal corners, pushing and camera bounds with the HermRetro Engine body. Engine fields use Studio
  units. Platform and adventure keep signed rates and 1/32-pixel positions. Dashes cap at
  32 pixels per update. Check the landing when the mask allows crossing walls.
  Set compile-time features in the project. [Controller callbacks](movement.md#movement-callbacks)
  follow HermRetro Engine state changes. Test before and after detach.
* [Projectiles](combat.md#scripted-shots) use positive-up offsets. Check groups on staggered hits.
  HermRetro Engine checks by slot and sweeps skipped movement. A surviving shot can restart a finished hit script.
  Projectile speed mask 255 advances every 256 scene updates. Omitted `loopAnim` and `destroyOnHit` are false.
* Local slots L0–L5 belong to a scene, actor or trigger. Use `p.name("variable",id+"__L0")`.
  T0 and T1 are shared. Math accepts Studio operators and references such as `$0$`.
  Data tables count from zero. Missing rows leave signed variables unchanged.
* Loops and switches become [tasks](tasks.md). Input and timer scripts attach when reached.
  Check branches and the [supported GBVM instructions](gbvm.md).
* Keep call and save event IDs when moving a shared checkpoint. Load a save from each caller
  in the edited game. An older mark without a caller is safe to resume only if it has one destination.
* Legacy expressions branch above zero. Each jump takes a step within its own script.
  Invoke runs the named actor’s interaction. Check its locals. Studio 4.3 ignores the old
  animation toggle. A weapon attack becomes a stationary projectile lasting 12 updates.

## Dialogue and devices

* Check [avatar, wrapping, menus and B](screens.md#dialogue-options). Lists open on the right.
  Dialogue menus fill four rows per column. `!F:id!` selects a font. Check `%f$01$` with
  `list(g.ui.faces).index(p.name("font",id))`. Test speed changes, variable tempo and timed waits.
  Octal input stops are skipped at instant speed. Try fresh presses and fast-forward.
  For variable text lengths, wait for each page with [a bounded step](timing.md#stop-at-a-change)
  such as `r.then("-:4 a:3 -:240").until(dialogue_page=1,hr_ui_complete=1)`.
  Page numbering starts at zero. Include the dialogue ID when one page leads to another message.
* Check [window and fade](screens.md) position, cutoff and reveal. Startup runs behind the
  cover until the first visible event. Allow the default reveal to finish before testing input
  (try `-:20`). Scene switch and return use `fadeSpeed` 0 for instant travel. A destination
  with `autoFadeSpeed: null` and an init script needs its own Fade In.
* Scene travel accepts tile expressions. An out-of-bounds or solid calculated arrival
  keeps the current room and sets `overflow & 8`. Check both the valid and blocked paths.
* Include [tracker sidecars](sound.md#tracker-files). Test routine replacement, channel selection
  and stopping music independently of effects. Check [serial devices](peripherals.md) with a peer
  or printer and when disconnected.
