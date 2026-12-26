# backend/device

Putting a game on the Chromatic from the Games page, and storing what the page records of one. Its root half, which the
broker loads, says which ROM may be flashed (`flash_rules.py`) and keeps the page flash records and flash receipts
(`device_records.py`). Its RPCs need Hermes and sit in `gateway/`.

## What it adds

- RPCs (the studio profile only): `device_install` (`gateway/device_rpcs.py`), `device_recording`
  (`gateway/recording_rpcs.py`).
- Tools: none.
- Hooks: none.
- Events emitted: none. Listens to: none.

## Front door

`backend.device` exports `device_records` and `flash_rules`, each with its own `__all__`. `backend.device.gateway`
exports nothing.

## Tests

`tests/backend/device/`.

## Install on Chromatic

`device_install` (`gateway/device_rpcs.py`) is the Games page's button: no chat and no agent turn, hermretro's own confirm
dialog every time. Its `prepare` action checks the game before the page offers any missing software or hardware opt-in.
It never starts a scan. `backend/device/flash_rules.py` says which ROM it may flash, from the game's own records (`advisory` for the page,
`checked` for the broker, which reads the bytes): a game of the user's own its current build, a downloaded game its
checked ROM exactly (with its source, only with its author's checksum or a build here of those bytes), a remix of a game
alone its kept ROM. The broker does the rest (`backend/broker/page_flash.py`). `backend/device/device_records.py` holds what this
computer knows of the games it put on a Chromatic (`<hermretro home>/device/`): each game's newest page flash, and the
flash receipts the dialog's `Last flashed from this computer` reads.

## Recording the Chromatic

The page opens the Chromatic's camera and microphone itself, after hermretro's own dialog
([areas/chromatic](../../page/areas/README.md#chromatic-the-chromatic-in-the-emulators-place)). `device_recording`
reports whether hardware tools are on and which copy of the game owns the connection. It stores pieces only
while that game and folder still match (`backend/player/clips.py`).
