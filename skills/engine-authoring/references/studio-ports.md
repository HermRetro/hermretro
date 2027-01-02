# Fix an import

[Start with preflight](studio.md). Pass each change as a keyword to `StudioProject` and preflight again.
`p.report(limit=3)` groups blockers by reason, count and first location. `remaining` counts other
reasons. `moreOverrides` counts omitted suggestions. Use `p.report()` for full detail.

## Adjust project data

* Review `suggestions` before applying them. Check proposed spawn tiles in the room and verify a
  matching background with `p.ids("background")`. Example overrides are
  `overrides={"settings":{"startY":12},"actor:ID":{"x":4}}`.
* Find an exact branch with `p.events("IF_VALUE",source="actor:ID",variable="1")`. Check its
  source and path. For a unique event ID set `overrides={"event:EVENT_ID":{"operator":"!="}}`.
  Test both outcomes against an unmodified import.
* Enable only reviewed repairs. `repairs=("branches","comparators","stationary")` maps
  `truePath` and `falsePath`, reads a missing `EVENT_IF_VALUE` comparator from `value`,
  and disables movement on fully solid maps. Conflicting paths still block conversion.
  Check counts and locations in `p.report()["repairs"]`.
* For automatic color images without a monochrome override, `repairs=["quantize"]` allows
  lossy palette reduction. Check lost edges in `p.report()["changes"]` and inspect the room.

## Replace a custom command

Install a [typed HermRetro Engine action](plugin-api.md#typed-events) first. Source JavaScript and native code never run.

* For a [custom event](events.md) use
  `extensions={"EVENT_BUY":("local.shop:trade",{"cost":"price","cash":"field:wallet"})}`.
  Arguments default to numbers. Use `bool:` for switches or `field:`, `scene:` and `actor:` for source IDs.
* For native plugins read `p.report()["plugins"]` for folders, unmapped commands and argument names.
  Review the source for behavior beyond those commands, including engine hooks.
  For `plugins/weather/` use `ports={"weather":{"EVENT_STORM":("local.weather:rain",{"power":"strength"})}}`.
  Bind every argument. The converter checks active calls and types. [Verify play](studio-checks.md).
