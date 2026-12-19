# Discover

Discover starts off. Settings → Labs → Show Discover saves `flag_discover`. The gateway's
`HERMRETRO_FLAGS=discover` forces the switch on and locks it. The shell uses the effective
`flags` from status for navigation, Share and the Games shelf. A remembered or open Discover
page falls back to Build when the flag is off. Opening Discover loads the catalogue and browsing images.
While open, Discover refreshes on return to Hermes and checks again after 30–36 seconds while visible.
Unchanged lists and failures double the delay up to 4 minutes plus up to 20% jitter. A changed list resets it. Refresh
also works manually. A refresh sends the cached revision and reuses the list when unchanged. A failed background read keeps the last results and filters.
Shelf scans share one revision across all pages. Installation and merged submission status request one listing.
Unchanged pending statuses back off up to four minutes. After 15 minutes a merged but absent version is Not live.

The grid requests compact cards and groups visible uncached covers in batches of up to eight when
supported. Opening a card loads one full listing. Text search loads the full catalogue once per
revision for local description matching. Older gateways and Workers can still supply full lists and
individual covers.

Search the public catalogue, filter by genre and sort the static covers by title, creator or genre.
Search accepts the displayed @creator handle. Show more adds 20 results at a time.
The detail shows the cartridge, creator, version, description, screenshots and changes.
Add to Games uses the Games installation jobs and edit choices. Web Play is hidden until the site launches.
Only verified ROMs and covers are installed. Hardware remains a separate action on Games and Emulator.

- **Tabs, events and slots** — none.
- **Tests** — `tests/page/pages/discover/page-discover.test.mjs` for browsing, routing and installation,
  `tests/page/pages/discover/page-discover-cards.test.mjs` for lazy detail, search and cover batching,
  `tests/page/app/options/page-options.test.mjs` for Labs and `tests/backend/install/test_discover.py` for the gateway.
