# backend/device

Putting a game on the Chromatic from the Games page. All of it needs Hermes and sits in `gateway/`; the root half is
its front door (`device_records` and `flash_rules` move here from `backend/catalog/` in a later step).

## What it adds

- RPCs (`gateway/device_rpcs.py`, the studio profile only): `device_install`.
- Tools: none.
- Hooks: none.
- Events emitted: none. Listens to: none.

## Front door

`backend.device` and `backend.device.gateway` export nothing.

## Tests

`tests/backend/device/`.

## Install on Chromatic

`device_install` (`gateway/device_rpcs.py`) is the Games page's button: no chat and no agent turn, hermretro's own confirm
dialog every time. Its `prepare` action checks the game before the page offers any missing software or hardware opt-in.
It never starts a scan. `backend/catalog/flash_rules.py` says which ROM it may flash, from the game's own records (`advisory` for the page,
`checked` for the broker, which reads the bytes): a game of the user's own its current build, a downloaded game its
checked ROM exactly (with its source, only with its author's checksum or a build here of those bytes), a remix of a game
alone its kept ROM. The broker does the rest (`backend/broker/page_flash.py`). `backend/catalog/device_records.py` holds what this
computer knows of the games it put on a Chromatic (`<hermretro home>/device/`): each game's newest page flash, and the
flash receipts the dialog's `Last flashed from this computer` reads.
