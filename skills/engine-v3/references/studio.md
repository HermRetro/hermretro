# Import a GB Studio 4.x project

Look up one event before reading the project with `chromatic_component_list {"query":"EVENT_CAMERA_MOVE_TO"}`
or `StudioProject.support("EVENT_CAMERA_MOVE_TO")`. Every active 4.3.2 command has a translator.
Preflight the arguments, resources and combinations your project uses.

Keep one `.gbsproj`, `project/`, `assets/` and any `plugins/` together in `assets/source.zip`.
Include only project data you intend to share with the game. The portable converter also accepts
a folder or its project file. Start with a separate V3 game.

```python
from hermretro import StudioProject
p=StudioProject("assets/source.zip")
report=p.report(limit=3)
if not report["ready"]:
    raise ValueError(report)
g=p.game()
g.check("move","right:3 -:24",hero={"x":80},overflow=0)
g.build()
```

The movement check assumes the blank starter at tile (9,9). Adapt it to the game.
The short report groups blockers by reason with a count and first location. `remaining` counts other reasons.
Review `suggestions` against the source. They give constructor arguments for recognized repairs, a nearby
clear starting tile or the only matching background for an empty slot. Check the image with `p.ids("background")`.
`moreOverrides` counts omitted suggestions. Merge only the changes you intend, then preflight again.
Read `p.report()["changes"]` for behavior differences. Check imported branches, collision boxes,
movement, save/load and text on the ROM. A ready report verifies conversion only.

* Find IDs with `p.ids("scene")`. Use `p.name("variable","0")` in checks. Each `p.game()` is a fresh copy.
  Local slots L0–L5 belong to each scene, actor or trigger. Look up `p.name("variable",id+"__L0")`.
  T0 and T1 are shared temporaries.
  After conversion search by source ID with `chromatic_component_list {"inventory":{"folder":"game","query":"scene:ID"}}`.
* Correct a placement in memory with `overrides={"settings":{"startY":12},"actor:ID":{"x":4}}`.
* Find a specific branch with `p.events("IF_VALUE",source="actor:ID",variable="1")`.
  Check its source and path, then pass `overrides={"event:EVENT_ID":{"operator":"!="}}` to change one
  existing argument. The ID must be unique. Test both outcomes and keep the unmodified import as a control.
* For malformed sources enable only the repairs you checked. Pass `repairs=("branches","comparators","stationary")`
  to route `truePath` and `falsePath`, read a missing `EVENT_IF_VALUE` comparator from `value`,
  or disable movement on a fully solid map. See `report["repairs"]` for each count and first location.
  Conflicting paths still block conversion. Source files stay unchanged.
* For a custom event supply `extensions={"EVENT_BUY":("local.shop:trade",{"cost":"price","cash":"field:wallet"})}`
  to the constructor. Install the [V3 action](events.md) first. Values use numbers, or
  `bool:` for a switch, `field:`, `scene:` and `actor:` for source IDs.
* For a native plugin read `report["plugins"]` for folders and unmapped commands with argument names.
  Review the source to identify its behavior and owner. Implement an equivalent [typed V3 action](plugin-api.md#typed-events).
  For a package under `plugins/weather/` pass `ports={"weather":{"EVENT_STORM":("local.weather:rain",{"power":"strength"})}}`.
  Bind every source argument. The converter checks active calls and types. Check the results in play,
  including behavior outside the event such as engine hooks. The source code stays inactive.

Each scene loads its own indexed background. Keep the shared font and terrain budget in mind.
Scenes can change the player sheet, palette, body and drawing origin. Check a return trip and any scripted outfit change.
Studio pinned actors stay on screen. Its persistent actors use V3 `always_awake`, independent of saved pickups.
Short compressed collision and color maps fill missing trailing cells with zero. Check `p.report()["changes"]`.
Include any shared tileset PNG and sidecar. V3 repacks patterns per room. Target tile swaps by coordinate.
Manual flip bits apply on color screens when automatic flips are off.
For automatic color use up to four colors per 8×8 tile across eight palettes. Include the matching `.mono.png`
to pin the shade indices. Check palette changes and restored colors on the ROM.
For overfull images without a monochrome override, `repairs=["quantize"]` allows lossy palette reduction.
Check lost edges in `p.report()["changes"]` and recheck the affected screens.
Sprites retain [layer order](images.md#layered-sprites), per-piece palettes and priority.
State events select the Studio **name**. Check the held final frame and the next direction.
Animation speed 255 pauses. Frame offsets wrap within the current track. See [playback](animation.md#playback).
Actor events resolve IDs, `$self$` and script arguments per scene. Sheet swaps load the new
collision box. Position events still use the drawing anchor. Read `x` and `y` to move, `vectorX` and `vectorY` to measure.
[Projectile](combat.md#scripted-shots) events keep Studio slot order and positive-up launch offsets.
Check each hit group. V3 tests the swept path every update and triggers piercing hits once per crossing.
Math accepts Studio operators and references like `$0$`. A data table reads a zero-based
row into signed variables. Missing rows leave variables unchanged. Test the first and last rows.
Loops and switches become [tasks](tasks.md). Input and timer scripts attach when reached, even inside branches.
[Controller callbacks](movement.md#movement-callbacks) run on V3 state changes. Check events before and after detach.
Engine Field Set and Store use Studio units. Check both the stored value and movement.
V3 rounds movement to sixteenths of a pixel and caps dashes at 32 pixels per update.
Compile-time feature switches belong in the project. For new games use [movement settings](movement.md#change-movement-during-play).
Actor moves use the V3 collision box. Check diagonal corners, pushing, fractional speeds and camera bounds in play.
For [text and menus](screens.md#dialogue-options) check avatar, wrapping, confirmation and B.
Inline `!F:id!` selects a font. Check `%f$01$` indices with `list(g.ui.faces).index(p.name("font",id))`.
Dialogue accepts speed changes, variable tempo, timed waits and octal input stops. Studio input stops
are skipped at instant speed. Test with fast-forward and again with fresh button presses.
A list opens on the right. Dialogue menus fill four rows before moving right.
Palette events keep independent slots for backgrounds, sprites, the UI and emotes. Test two equal starting slots, then restore the scene defaults. SGB palette and area events need an SGB-enabled source for receiver output.
For [window and fade](screens.md) events check the resting position, the cutoff and the reveal after a room change.
Include the sidecars for referenced [tracker files](sound.md#tracker-files). Test routine replacement,
channel selection and stopping music independently of effects. Check [serial devices](peripherals.md)
with a peer or printer and again when disconnected.
The importer reads collision planes, sprites, placements, prefabs and event scripts, including
a [GBVM subset](gbvm.md). Unsupported arguments, active scripts or native
engine extensions without replacements block conversion with a source location. Imported JavaScript and native code never run.
