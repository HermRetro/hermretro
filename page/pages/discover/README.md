# Discover

Discover starts off. Settings > Labs > Discover saves `flag_discover`. The gateway's
`HERMRETRO_FLAGS=discover` forces the switch on and locks it. The shell uses the effective
`flags` from status for navigation, Share and the Games shelf. A remembered or open Discover
page falls back to Build when the flag is off. The catalogue and its images load only on Discover.

Search the public catalogue, filter by genre and sort the static covers by title, creator or genre.
The detail shows the cartridge, creator, version, description, screenshots and changes. Play opens
the game's page on hermretro.com. Add to Games uses the Games installation jobs and edit choices.
Only verified ROMs and covers are installed. Hardware remains a separate action on Games and Emulator.

- **Tabs, events and slots** — none.
- **Tests** — `tests/page/pages/discover/page-discover.test.mjs` for browsing, routing and installation,
  `tests/page/app/options/page-options.test.mjs` for Labs and `tests/backend/install/test_discover.py` for the gateway.
