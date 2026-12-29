# Sound

Leave audio out for silence. Define an effect once and use the returned C expression in a rule.

```python
impact = g.sfx("impact", "12>3 8 v8-1", priority=5)
g.on("pressed & J_B", impact)
g.audio.vary("impact", "step", pitch=2, volume=-3, length=0.5)
g.audio.footsteps({"metal":"impact", "default":"step"}, interval=12)
```

Effects use pitch or sweep, frames, then optional envelope, duty or vibrato. Separate steps with commas. Use 0–15 for noise, a note with octave for pitch and a dot for silence. For pulse duty use d12, d25, d50 or d75, as in `g.sfx("chime","B6 26 v11-2 d25")`. A lower priority loses.

* Channels are p1, p2 (default pitched), w (wave) and n (noise). Replay with `g.sfx("impact")`. Repeat when free with `g.audio.ambience("wind",when="stage==ROOM_hill")`.
* Footsteps start on movement then repeat every interval. They sample the gravity surface or overhead tile center. Override with `when="held & J_B"`.
* `g.audio.sample("knock","assets/art/knock.wav",priority=4)` takes mono 8- or 16-bit PCM up to two seconds. Output is 4-bit, about 1911 Hz. Raw unsigned 8-bit samples at that rate also work.
* `g.audio.load_effect("door","assets/art/door.vgz",scope="room")` accepts single-chip Game Boy VGM 1.61+ and VGZ. For FX Hammer banks use `slot=0` through 59. Limit each effect to one bank, 3600 frames and 256 KiB decoded. Avoid loops and global mixer changes.
* Use `scope="room"` on an effect definition to stop it on exit. `g.audio.stop("door")` stops that effect, `g.audio.stop()` stops all effects. `g.audio.active("door")` returns the live channel mask as a C expression.

## Layered effects and conflicts

```python
hit = g.sfx("hit", {"p2":"C4 24 v9-2", "n":"9>3 16 v8-1"}, priority=5)
tap = g.audio.vary("hit", "tap", pitch=2, volume=-3, length=0.5, priority=1)
g.controls(a=hit, b=tap)
g.audio.diagnostics()
g.check("clash", "a:4 b:4", sound_drops=1, sound_drop_mask=2)
g.debug("clash", read=["sound_dropped","sound_blocker"])
```

`vary` copies every authored layer. Pitch shifts semitones or noise steps. Length scales each step,
including rests, to at least one frame. Volume changes the envelope's starting level. Priority
and scope carry over unless overridden. Samples and imported register streams have fixed data.

One higher priority voice blocks the entire request. A successful interruption releases all active
voices of the displaced effect. Check `sound_drops` for blocked requests and `sound_cuts` for
interrupted voices. `last_sound` holds the most recent successful request's ID.

`g.audio.diagnostics()` adds six bytes of WRAM. Look up IDs in `g.inspect()["profile"]["audio"]`.
Masks use p1=1, p2=2, w=4 and n=8.

* `sound_dropped` and `sound_blocker` identify the last rejected effect and its first blocker. `sound_drop_mask` marks the channel that refused it.
* `sound_cut` and `sound_replacement` identify the last displaced effect and its replacement. `sound_cut_mask` shows every voice that effect lost. A stop or room exit leaves this record intact.

Listen with `chromatic_emulator_audio`. For track changes, cues and beat actions see [score and playback](score.md).

## Tracker files

Use `g.on("pressed & J_A",g.audio.tracker("clock","assets/art/clock.uge"))` with a supplied UGE file (v0–6)
or four-channel MOD. MOD uses Game Boy instruments, ignores sample PCM and reports omitted effects.
Use `speed_conversion=False` to keep the original MOD tick counts.
Restart with `g.audio.play("clock")`, stop music with `g.audio.halt()`. Each track fits one ROM bank.
Use `g.audio.on_routine(1,"lights=song_value")` for effect 6x1. Declare lights first. The high digit x
is the value. Check tracker_id, song_channel (0–3) and routine_overruns. The player uses the Studio
64 Hz clock. It ignores preview timer settings and embedded routine code.
