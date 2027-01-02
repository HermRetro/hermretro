# Score and gameplay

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
