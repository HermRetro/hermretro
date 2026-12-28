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

Test last_sound and sound_drops. Listen with `chromatic_emulator_audio`. For track changes, cues and beat actions see [score and playback](score.md).
