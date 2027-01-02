# Battery saves

Enable only for a game that needs persistent data. A composed game defaults to 8 KiB of cartridge RAM.
One bank holds a directory and two records per slot. Slot numbers start at zero. Keep the namespace and slot count stable across releases.

```python
g.save.enable(slots=3, fields=["keys", "gold"], version=1, autosave="checkpoint", autoload=True)
g.on("pressed & J_SELECT", "hr_store(1)")
g.on("pressed & J_B", "hr_restore(1)")
```

Omit fields to store all game variables. Plugin state, the current room, player location, health, unlocked abilities, collected items, checkpoint and terrain changes are included when present. For a raw WRAM buffer use `g.save.blob("flags", 128)`. The converter reports record size and capacity. Reduce fields or slots if full.

`hr_store(slot)`, `hr_restore(slot)` and `hr_exists(slot)` return 1 on success. The first two update save_ok and save_error. save_slot selects the active slot. Error codes are 1 empty, 2 damaged record or failed write verification, 3 incompatible version, 4 different layout, 5 invalid slot or missing cartridge RAM. A failed restore leaves game fields intact.

Autosave accepts "checkpoint", "room" or a positive update interval. The default is manual. Autoload tries slot zero after initialization. The writer checks the original data against SRAM before committing. A failed write leaves the previous record available for retry. Avoid frequent writes during action. Capture longer evidence around large saves. Verify a restart and a load from an empty slot.

## Bookmark

Keep live progress separate from the last explicit save. Start can clear the current puzzle without replacing the bookmark.

```python
from hermretro import Game
g=Game(clues=0, preview=0)
g.save.enable(slots=1, fields=["clues"], autoload=True)
g.on("pressed & J_A", "++clues")
g.on("pressed & J_SELECT", "hr_store(0)")
g.on("pressed & J_START", "clues=0")
g.on("pressed & J_B", "hr_peek(0,SAVED_clues,&preview)")
g.reboot("resume","a:4 -:4 select:5 -:40 start:5 -:16",expect={"clues":1},unchanged=True)
g.build()
```

Use `hr_peek(slot,SAVED_clues,&preview)` for a stored game variable. The destination is a signed 16-bit field. A miss leaves it unchanged. Reading follows renamed keys without running migration actions. Error 6 means the field is missing. `hr_erase(slot)` invalidates both records, older first, and succeeds on an empty slot. It does not wipe bytes or cancel future autosaves. Both calls return 1 on success, update save_ok and save_error and leave save_slot unchanged.

With `unchanged=True`, the entire cartridge RAM must match at the end of the cold boot and optional `after` inputs. A failure gives the first changed byte and total differences. This detects an accidental second save even when the visible progress looks right.

To rename a field, increase version and specify the supported old version.

```python
g.save.enable(slots=3, version=2)
g.save.migrate(1, rename={"coins":"gold"}, after="if (gold < 0) gold = 0")
```

Each migration goes directly to the current version. Old fields with no match are ignored. Added fields take their initial value. A [plugin state field](plugin-api.md#counters-and-buffers) matches by ID, save_version, name, type and array length. Fields with save set to false stay in memory only. Changing save_version starts fresh state for that plugin. Changing placements or terrain layout can invalidate their positional data. Preserve a backup before changing a shipped game.

## Slot selection

After enable, `g.save.menu("write",action="store",button="start")` asks before writing.
Use `g.save.menu("read",button="select")` to load. Both return calls usable inside a pause
menu. Pass distinct labels for all slots, and change the confirmation labels with
`confirm=("Store","Return")`. The display counts from one. Native save_slot counts from zero
and changes only on success. Check save_ok and save_error before awarding progress.
`g.save.menu("delete",action="erase",button="b")` always asks for confirmation.

## Cold boots

`g.reboot("remember","a:30 -:40",expect={"score":99})` plays the save path, copies RAM and powers on from scratch. Set `after="start:10 -:40"` for manual load or `corrupt=0` to invert a byte on the copy.
