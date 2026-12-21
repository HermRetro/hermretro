# Image generation, engine limits and review

## Check for image generation

Look for `image_generate` in the available tools or via `tool_search`. Read the actual input schema **before
spending on a grid design**. The second call must edit the blank chart as image one and accept a separate
design as image two in the same call. A style reference alone cannot do that. If either input is unsupported,
the capability is unclear, generation is off or the tool refuses, draw natively. Never pay for a capability
probe. Explain the fallback once if the user requested generation.

## In hermretro

Keep sources and scripts under `art/`. Mirror asset paths or group by purpose, such as `art/title/`. Keep covers in `art/cover/`. Use lowercase dashed filenames.
Give file and image inspection tools absolute paths from `projectRoot`.
Check [hardware limits](hardware.md) with
`chromatic_graphics_analyze`. Fix colour and tile violations
before importing. Specify `kind:"sprite"` for sprites and `kind:"background"` for backgrounds for this project.
Use the tool's tile count, which accounts for flips and hardware colour conversion.

Use the import or conversion directions in the active authoring guide. Recheck the result in the running ROM.

- **Cover**. Make an opaque, non-interlaced 160×144 PNG, 3–32 colours, at most 512 KiB. Keep the character
  and title readable. Never reuse an unchanged asset or title screen. For a repair missing a cover,
  a recorded gameplay frame works if screenshots are allowed. Pass the approved file as `cover`
  to `chromatic_game_info`. Cover files have no gameplay tile budget.

## Review

Read the sprite as a silhouette on both the busiest and quietest backgrounds. Distinguish hazards from
collectibles by shape even in monochrome. Check every facing for consistent feet, outlines and proportions.
Step one animation cycle and watch it at speed. Look for foot sliding, flashing edges, uneven holds,
lost contrast and a visible loop seam. See [art direction](genre-art-direction.md) when choosing a style.

Use `colorCorrection:"chromatic"` where supported. For existing art show the actual file on its own line
as `MEDIA:<absolute path>`. Check motion in the running game, even when the Build page animates a sprite. During a staged review use the requested
assets or captures with `chromatic_plan_review` and stop. For final delivery verify the running game in
the emulator and follow `hermretro:rom-debugging`.
