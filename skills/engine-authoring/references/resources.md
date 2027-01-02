# Find uses and revise a game

Inspect the last HermRetro Engine conversion with `chromatic_component_list {"inventory":{"folder":"game","query":"room:yard"}}`. Omit the query to list IDs. Use a prefix like `sprite:`, then an exact ID with `"references":true` for uses and consumers. Page with offset and revision. Placements are [name,x,y,width,height] in pixels. Exits give [name,destination,x,y]. Native mentions are hints. If recipeChanged or nativeEdits is set, check the affected source.

```python
from hermretro import Game
g=Game()
r=g.room("yard",["."*20]*5+[".@..k..D"+"."*12]+["."*20]*12)
g.player(at="@")
g.pickup("key",at="k")
g.door("gate",at="D",requires={"key":1})
g.check("leave","right:36",won=1,key=1)
info=g.review("room:yard",start="@",region=(0,5,8,1))
changes={"room:yard":{"cells":[(3,5,".k","k.")]}}
impact=g.revise(changes,preview=True)
assert impact["rooms"]["yard"]["changedSlots"]==1
g=g.revise(changes,revision=info["revision"])
g.build()
```

For a single edit, change the original definition directly. For a batch, pass the revision obtained **before** the edit. A mismatch rejects the batch. `revise` returns a checked copy. Keep using the returned game.

| Target | Changes |
| --- | --- |
| room:name or layer:room/name | cells as (x,y,old,new) runs in tiles. Use markers for a painted room's separate marker grid. |
| actor:name | Prefab defaults such as speed, damage, sprite or health. Use hitboxes for contact rectangles. Explicit spawn overrides win. |
| zone:name or hotspot:name | at (marker or pixel pair) and size in pixels. A hotspot also accepts priority (0–255). Actor targets follow their actor and accept only priority. |
| tile:name or sprite:name | pixels or colors. Change animated frames at the definition. |
| palette:name | colors for shared bank entries. |
| field:name | initial integer or named state. |
| dialogue:name | text, speaker, portrait, frame or speed. Review translations after changing source text. |

Check `g.review("zone:pier")["overlaps"]` for intersecting rectangles of the same kind. Each pair gives the other ID, shared bounds and which wins if both are active. Test live conditions and moving actors in the ROM. Preview `regions` shows old and new values, including moved markers.

`review` uses the current recipe. Room start takes a marker or tile pair. Static targets are [name,pixelX,pixelY,reachable] for a walk over initial terrain. A null result means the search hit its limit. Preview reports changed initial map pixels, material and priority cells, sprite art, placements and budgets. Bounds use [left,top,width,height]. Confirm movement, timing and final compositing with ROM checks.
