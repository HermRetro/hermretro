# Which cartridge the player uses

Installed games play a cartridge directly.
For authored GB Studio games check the build's `player` when present. If automatic preparation
is off and the player needs an export, use `chromatic_web_preview`. Report `player.ready:false`
and its cause. Never claim a player holds a new build before it does.

Compare the web and native cartridge hashes. If batteryless saves or a different web build
make the hashes differ, check both versions. A web recording verifies only the web version.

- Playtest the ROM the user will play when you test right before presenting, and pass its path to
  `chromatic_emulator_run`. Which file that is:
  - A game installed from a link with its source: its own `build/game.gbc` or `build/game.gb`, the newer one when
    both exist.
  - A game installed from a link without its source, or the copy of one kept through an update: the cartridge its
    install checked (its `build/game.gbc` or `build/game.gb`); the emulator refuses another path for it.
  - An authored GB Studio game when the build's result says `player.mode: "direct"`: the `outputPath` returned by that
    build. Desktop plays this exact cartridge with GB Studio's stock browser runtime.
  - For a verified [web preview](chromatic-preview.md), use the absolute `romPath` returned by
    `chromatic_web_preview` and match `exportIdentity.rom.sha256` to the connected player's
    `identity.romSha256`. The default export is `build/web`. A custom `outputPath` can put that
    cartridge elsewhere under `build/` without changing the Games page's Play target.
    GB Studio compiles a web cartridge without batteryless saves when the project uses them.
- The player saves the user's screenshots and recordings under `<project>/captures/`. **Ask Hermes** and
  marked annotations put a message with `Screenshot: <path>` into this game's chat: open that file.
- Each chat has its own engine worker for one project. After a long idle period it is shut down; the next
  call restores the selection, and its `notice` says the emulator, preview and held buttons were reset.
- An emulator lease left on a game by a worker that was killed (a Hermes restart, a crash) is cleared by
  hermretro itself once it proves the owning process is gone: `chromatic_emulator_run` then just works, and
  its `notice` names the lease it cleared. If `chromatic_emulator_run` is still refused with "Recording access
  is live or unresolved", the lease may still be held by another chat's emulator on this game, or another app
  using the same project. Tell the user which game it is and that its emulator is open elsewhere. Do not
  delete the lease, kill a process or ask the user to restart Hermes.
- Links into `../<skill>/` are sibling hermretro skills: open them with
  `skill_view("hermretro:<skill>", file_path="references/<file>")`.
