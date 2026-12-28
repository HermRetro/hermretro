# Sound

Leave audio out for silence. Define an effect once and use the returned C expression in a rule.

```python
impact = g.sfx("impact", "12>3 8 v8-1", priority=5)
g.on("pressed & J_B", impact)
g.audio.vary("impact", "step", pitch=2, volume=-3, length=0.5)
g.audio.footsteps({"metal":"impact", "default":"step"}, interval=12)
```

Footsteps start on the first pixel moved, then repeat every `interval` simulation updates.
They sample the floor, wall or ceiling under gravity, or the tile at the player's center in overhead rooms.
Use `when="held & J_B"` to supply your own condition, including for stationary effects.

A segment is pitch or sweep, frames and optional envelope, pulse duty or vibrato. Separate segments with commas.
Use 0–15 for noise, a note with octave for pitch, a dot for silence. A lower priority loses.
Channels are `p1`, `p2`, `w`, `n` for two pulses, wave and noise. The default is p2 for notes and n for noise.
Use `g.sfx("hit", pattern, channel="p1")` or replay a defined sound with `g.sfx("hit")`.
`g.audio.ambience("wind",when="stage==ROOM_hill")` repeats a defined effect when its channel is free.
`g.audio.sample("knock","assets/art/knock.wav",priority=4)` returns a wave effect for a supplied mono 8- or 16-bit PCM WAV up to two seconds. It converts to 4-bit sound at about 1911 Hz. Unsigned 8-bit bytes at that rate work too.

## Score and gameplay

Use `g.audio.load("assets/art/music.song")` or `g.audio.score(text)` with the V2 score syntax.
Start with `song NAME bpm 112 step 1/8 bar 8 swing 0`, then sections like `[A]`, part lines and a final `play: A | B C` (intro A, loop from B) or `once: A`.
Part lines have a channel, optional instrument, a colon and steps. Start pitched notes with an octave, use a suffix like `:3` for duration, a dot to rest, a dash to hold, a vertical bar between bars. Noise uses individual marks like k, s or h. See assets/art/hermretro/audio/instruments.py for timbres.

```python
g.audio.region("quay", "port")
g.audio.reserve("p2")                         # leave p2 to effects
g.on("danger", g.audio.intensity("p1","w","n"))
g.on("boss_awake", g.audio.play("chase", sync="bar"))
g.on("opened_now", g.audio.cue("found"))      # once, then resume
g.audio.on_beat("++gust",track="chase",beat=0)
```

`play` leaves an active track running. Switch now or at a beat or bar. Use `music_pause(1)`, `music_pause(0)` and `music_stop()` in rules.
Beat actions run in the events phase. Filter by zero-based bar and beat or use `every=4, offset=1` across the whole session. Keep a visual cue for silent play.
During a lock playback continues and up to eight markers wait. Pause music too for longer pauses.

Inspect `g.inspect()["profile"]["audio"]` for IDs, bytes, channel use and loop frames.
Check `music_id`, `music_pending`, `beat_track`, `beats`, `beat_overruns`, `sound_mask`, `last_sound`, `sound_cuts` and `sound_drops` in ROM routes.
Check audible output with `chromatic_emulator_audio`, including the busiest passage and a loop boundary.
