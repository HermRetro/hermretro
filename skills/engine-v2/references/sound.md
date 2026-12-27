# Sound and timing

Keep the game's score and effects in `assets/art/music.song` and call `songs("assets/art/music.song")` before `write()` in `make.py`. Run the project script. Read the duration, loop point, bank usage and warnings. Compile, then listen to real play through at least two loops. A frame is about 1/60 second.

## Effects

The starter loops `afterglow` with pulse and bass. The first pickup adds a harmony. `blip` and `jet` are short effects. When replacing the score, update its calls in `src/main.c` too. Call `sfx_play(&sfx_blip)` on a pickup. Write `sfx NAME CHANNEL !RANK = ...` with one or more comma-separated segments. A segment is a pitch or a pitch slide with `>`, a duration in frames and optional envelope, duty or vibrato. For example, `sfx slide n !3 = 12>3 10 v8-1` is a noise sweep. Noise uses 0–15. A pitched note takes a letter and octave. `.` is silence. `v8-1` starts at volume eight and decays. `d25` sets the pulse width. Give essential cues a higher rank. An effect takes the channel until it finishes. The music returns on a full note.

## Sections and instruments

Start a score with `song NAME bpm 112 step 1/8 bar 8 swing 0`. Give each section its own line like `[A]`. Add part lines with a channel, optional instrument, a colon, and steps. Use `play: A | B C` for an intro followed by a loop from B, or `once: A` for a single pass. Define every section you list. `[C = B +2]` copies and transposes a section. Replace individual lines to vary it. `;` starts a comment.

* `p1` and `p2` are pulses. Try `lead`, `pluck` or `soft`. `w` plays a wave shape, for example `sub`, `flute` or `organ`. `n` plays drum marks such as `k`, `s` and `h`. Space for important effects makes them easier to hear.
* Give the first pitch its octave. A suffix such as `:3` sets the step count. `.` rests, `-` holds, `!` accents, `?` softens, `'` shortens, `~` adds vibrato and a leading `/` slides. `|` marks a bar. Drum lines use one character per step. A shorter line repeats when it divides the section evenly. Check any automatic timing corrections.
* For a custom timbre use a declaration like `inst reed = wave reed env 10 gate 80`. The editable definitions in `instruments.py` include duty sequences, wave shapes, envelopes, bends, arpeggios and delayed vibrato. Each song and the combined effects must each fit a 16 KiB ROM bank. Repeated bars share storage.

Call `music_play(&song_NAME)` once when entering the scene. `music_layers(mask)` selects pulse 1, pulse 2, wave and noise with bits 0 to 3. Let a new layer enter as risk rises. `music_pause(1)` holds the score while effects continue. Resume with zero. `music_stop()` ends it. The frame code advances the sound driver during vertical blank. Avoid a second update from the game loop.

Test a quiet scene, the busiest action and a transition. Check that signals are distinct, sustained notes end, a looping seam is clean and the player can still act on a visual cue with the sound off.
