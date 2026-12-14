# Native Chromatic capture backends

## macOS

`macos/chromatic-capture-helper` is a universal arm64/x86_64 executable for macOS 13 or later. The plugin verifies `macos/manifest.json` before spawning it with `--stdio`. Camera/microphone access uses normal macOS permissions, requested only after the user enables device capture in Connection settings. The browser is display-only.

The helper is built from ModRetro's `source/native-capture.swift` with system frameworks; it contains no FFmpeg or third-party codecs. That source and its build script are in ModRetro's source repository, which is not public; the engine ships the verified binary only. Never run a build automatically at plugin startup.

Signing differs by architecture in the helper shipped with 1.0.5: its arm64 slice has a linker-generated ad-hoc signature; its x86_64 slice is unsigned. The inspected artifact does not establish Hardened Runtime, independent App Sandbox confinement, a Developer ID publisher identity, or notarization. No exploit was demonstrated by that static inspection.

The existing checksum, consent, IPC, file and lifetime controls remain in place; they are not an OS sandbox guarantee. Full-duration hardware qualification also remains separate. See `docs/native-device-capture.md` for evidence boundaries and runtime limits.

Preview encoding and file writes run on a separate serial queue, targeting at most 60 frames per second. One newer pending sample replaces older pending samples. Each published JPEG carries its captured connection, frame ID and PTS; the server holds a file lease through its verified read. Stop invalidates pending samples and waits for in-flight work without blocking the control queue or its independent watchdog. Native callback/encode/publication timings share the helper's uptime clock; they are not a measurement of physical display latency. Status retains the actual video format observed after capture starts, separately from the advertised format list.

`--preview-pipeline-test` checks slow-encoder replacement, reconnect invalidation, file leases and Stop drainage without opening a device. It injects a fixed JPEG, so a pass does not verify the image encoder, GPU, USB capture or end-to-end latency. `--preview-codec-test` separately encodes generated pixels through the production CoreImage queue and decodes the resulting JPEG; it still does not open a device or measure physical latency.

Preview counters distinguish published encoded frames, intentionally replaced pending samples and AVFoundation's dropped-video callbacks. Source frame-ID gaps alone are not evidence of USB loss, and these counters do not replace recording statistics.


## Linux

`linux/arm64/ffmpeg` and `linux/x64/ffmpeg` are minimal static FFmpeg 8.0.3 executables with libvpx 1.15.2. hermretro does not ship them: they are built from a patched FFmpeg source that is not public. Without them, Linux device capture reports that it is unavailable; everything else, and capture on macOS, is unaffected. Where they are present, the plugin verifies the selected executable against `linux/manifest.json` before use. Its existing Node runtime owns the V4L2 child, frame pipes, WebM sink and private output files. No separate Node CLI, shell, runtime compilation or network input is used. Linux has no macOS TCC/Enable step; USB audio is explicitly unsupported in this build.

The input must be a matching Chromatic USB instance and V4L2 capture node. The adapter revalidates it before each opening and passes an opened descriptor; it never selects a default webcam. A preview producer must actually close before a recording producer starts. The recording deadline includes that handoff. JPEG/framehash tee outputs authenticate the same encoded preview packets; VP8 packet counts are separate. Source-drop counts are unknown, and timestamps are relative to each input generation.

A small carried patch uses V4L2 node-specific capabilities when the kernel supplies them, so metadata-only siblings cannot be mistaken for video capture nodes. The original FFmpeg archive is unchanged; the patch (`source/ffmpeg-v4l2-device-caps.patch` in ModRetro's source repository) records the delta.

The FFmpeg configuration disables network, GPL and nonfree components. FFmpeg remains LGPL-2.1-or-later; libvpx, musl and zlib carry their own notices in `licenses/native-capture/`. This configuration is not a patent, signing or redistribution clearance claim. ModRetro keeps the original source archives, the two build scripts, image definitions and source checksums in its source repository.

ModRetro's build scripts expect `/build` to contain the source archives, `ffmpeg-v4l2-device-caps.patch` and `SOURCE-SHA256`; run them inside their corresponding Docker image. Build products, package lists and configuration logs remain in that work directory. The recipe is provided for rebuilding; byte-for-byte reproducibility across changed build tools is not claimed. The x64 validation runs through Linux instruction translation on an ARM host, which is not native x64 hardware evidence. Neither architecture's synthetic tests establish a real USB capture result.

## HermRetro development helper (macOS)

The Swift sources in `macos/src/` share four entry points. Core Image, Accelerate and raw replay capture use
`macos/hardware/Main.swift`. The generated recording benchmark uses
`tests/engine/native-capture/benchmark/RecordingBenchmark.swift`.
Offline replay uses `tests/engine/native-capture/replay/Replay.swift`.
The two synthetic builds use `tests/engine/native-capture/Synthetic.swift` in a temporary build directory.
It generates 160 × 144 stripes or packed scrolling frames, optional noise and a 1 kHz tone. Its device names and permission
answers are fixtures. It never enumerates hardware or requests access. The shipped launch path above stays unchanged.

### Protocol v1

The wire schemas live in `engine/src/device-capture/native-protocol.js`. The engine launches the verified
helper with `--stdio`. Standard input and output carry one UTF-8 JSON object per line, with one outstanding
request, an 8192-byte request limit including newline and a 64 KiB output limit. The initial `ready` event
announces the session UUID, private directory and protocol limits. Replies echo the exact request UUID.
The engine checks session identity and nondecreasing state sequence on replies and events.

- `permission_status` and `request_permission` (media video or audio) return status. `clock` reports uptime.
- `list` issues an inventory valid across manual reconnects for 60 seconds or until replaced.
  `connect` takes its ID, exact video and optional paired audio IDs and a preview rate.
  A capture callback sends each sample independently to the preview and movie workers.
  A connection is ready after its first published video frame and any selected USB audio.
- `live_frame` leases one immutable JPEG until `release_frame` returns its lease ID. `screenshot` encodes
  the same source pixels directly as PNG. The engine checks private file modes, sizes and SHA-256 digests.
- `start_recording` accepts a capture UUID and duration in milliseconds. The fixture restricts clips to
  1–5 seconds within the v1 limits. The synthetic build generates each 60 Hz pair only when
  the recording worker and writer are ready. Input timestamps drive expiry independently of the
  number of samples accepted. Waiting consumes no media timestamps or gap packets. A 30-second
  wall timer bounds the fixture. Input health uses the same generated timestamps, so slow encoding
  cannot stretch an intentional gap. The stalled-input scenario stops after one pair and verifies
  real-time recording expiry followed by watchdog disconnect. Hardware builds always use real time. A `status` event signals the first sample. The MP4 uses 8× integer
  scaling, source-timed H.264 and optional AAC with the input channel count. `stop_recording` or expiry keeps the connection open.
  Each accepted recording produces one `recording_finished` event before any terminating command's reply.
- `disconnect` clears the connection. `close` or input EOF finalizes active work before `closed` and exit.
  Invalid commands return errors. Invalid framing terminates with `fatal`. The test owns the temporary
  tree until helpers exit and the engine has verified the artifacts.

### Rebuilding and provenance

After development setup on macOS with Xcode, run the following from the repository root.

```sh
HERMRETRO_CAPTURE_REPRO=1 node --import ./tests/engine/register.mjs --test tests/engine/native-capture-swift.test.mjs
```

This builds both hardware variants and the standard synthetic helper twice in different directories, checks both universal
slices and compares SHA-256 before testing the synthetic host slice. The ordinary macOS engine tests
build both hardware variants, both synthetic sources, the benchmark and offline replay for the host.
The accelerated hardware build links the Swift files in `macos/src`, `macos/accelerated` and
`macos/hardware` with `ACCELERATED_CAPTURE`. It includes no replay archive or generated scenes.
The matching synthetic test checks paired and silent packed input and an intentional fallback. The manual comparison
also builds the instrumented hardware helper. Matching bytes establish repeatability
only for this source and toolchain. Signing, cold builds across runners and actual device
permissions still need separate qualification.

For a future bundled helper, [catalog rule 17](https://hermesagent.com/docs/developer-guide/plugins/catalog-submission)
requires public builds from this repository. Rebuild at the exact catalog revision, compare the output with
the shipped file, attest the built bytes with GitHub Actions and list the path in `attested_binaries`.
The [catalog check](https://github.com/NousResearch/hermes-agent/blob/b7373cf86d2336f8add7ab57823d7e91ca5d17d3/scripts/ci/catalog_validate_pinned_entries.py#L171-L186)
verifies the packaged file with `gh attestation verify FILE --repo ThePickle31/hermretro --source-digest SHA --predicate-type https://slsa.dev/provenance/v1`.
The runtime manifest separately checks integrity. This development test publishes no executable or attestation.

### Development hardware target

The separate `macos/hardware/` entry point embeds the macOS usage descriptions. The engine test compiles
this target without launching it. Only an explicit request can prompt for access. Discovery matches the
Chromatic player and the UVC location, vendor and product against IOKit. Unsupported identifier layouts
are omitted. Audio requires either one linked USB input or a unique driver ID
derived from the same registry node's product, serial and USB audio streaming interface. Duplicate
identities and missing links with no matching driver ID leave Video Only available. The connection request must
still match the original USB registry instance. Real device mappings require manual verification.

The viewer defaults to paired USB audio on macOS. Video Only omits microphone authorization and audio
selection. The shipped helper remains pinned. The hardware target prefers 320 × 288 at the same frame rate and also accepts 160 × 144 video and
optional PCM samples from one AVFoundation session. The preview keeps one pending sample. The recording
worker holds up to twelve pending samples. Before the first video timestamp the writer can retain
another twelve audio packets for alignment. The worker reads the current file size every 15 video frames
or 250 ms of incoming samples, whichever comes first. At 126 MiB it stops taking video, allows trailing
audio to reach the last frame and reserves the remaining 2 MiB for buffered output and MP4 tables.
A clean size stop saves the shorter clip with reason `limit` and its actual duration. Interrupted or
discontinuous media remains partial. Final verification rejects files over 128 MiB regardless of the stop reason.
The generated input uses the same queues at 60 fps with a 48 kHz mono tone. The interrupt fixture simulates
unplug during a leased read and the permission fixture exercises EOF with an unanswered request. The synthetic
`--limit` case lowers the early stop threshold, adds noise below the stripe row and sends video before audio.
It exercises a verified download. The separate `--limit-gap` run omits 24 opening audio packets.
Both retain the 128 MiB final check. The duration trials remove 24 audio packets or 12 video frames
at fixed positions and require exact sample counts, partial receipts and zero encoder drops.

A stalled input, interruption or selected device change shuts down both inputs. A readable interrupted MP4
gets a partial receipt for recovery. Shutdown joins outstanding encoder work before reporting release.
No hardware is opened by the automated suite. Live comparison, both Mac architectures and full-duration
capture remain required before changing which helper ships.

### Generated recording benchmark

From the repository root on macOS with Xcode and Node 22 or newer, run one of the following.

```sh
node tests/engine/native-capture/benchmark.mjs smoke
node tests/engine/native-capture/benchmark.mjs suite
node tests/engine/native-capture/benchmark.mjs endurance
```

The benchmark links no device adapter. It builds in a private temporary directory and removes each
movie after analysis. Redirect stdout to a file under `notes/` to keep the JSON lines. Each line
contains the configuration, changes relative to Core Image and all individual measurements. A negative
size change means a smaller MP4. A negative error change means a closer match to the original palette.

- Smoke runs a one-second menu and scroll. Suite runs two seconds each of title, scrolling tiles,
  sprites, menu, palette cycling, transitions, particles and noise. Each case runs twice in reverse
  order on the second pass, in separate processes, at 160 × 144 and 320 × 288 BGRA, and 320 × 288
  packed 4:2:2. Endurance runs three ten-minute mixed clips at the full-duration bitrate budget.
  Allow time for offline decode in addition to the recording time.
- `coreImage` is the development helper's existing transform. `integer` uses HermRetro's exact
  8× pixel and row replication after native-size conversion when needed. `vImage` uses Accelerate
  for video-range BT.601 or BT.709 with BT.709 primaries. It handles sRGB, SMPTE 240M and BT.709
  transfer curves. Packed trials use a common tagged Rec.709 output, verified on readback. The fixture
  contains pairs of equal pixels sharing chroma. Without a chroma label, unequal luma falls back
  to Core Image. A fallback cannot count as a successful Accelerate trial. Hardware capture still
  defaults to the original Core Image path.
- All trials use the same recording queue, H.264 settings, AAC tone, 60 Hz timestamps and concurrent
  JPEG preview. The benchmark rejects different input hashes, drops, incomplete receipts, missing
  frames, discontinuous audio and decode failures. A busy Mac can fail the real-time trial. CI runs
  deterministic surface and comparison checks without imposing a throughput requirement.
- Raw errors cover two preflight frames. Decoded errors cover every RGB channel of every frame
  against the original uncompressed colors, including any conversion error. Edge error covers blocks
  that differ from their left or upper neighbor. PSNR is omitted at zero error. Per-frame byte counts
  and zero-based keyframe indices come from compressed samples. Preview timing samples the latest
  publication at each source tick. CPU and wall time cover recording and finalization. Peak memory is
  the process high-water mark before decode. The OS GPU counter delta is optional and has no assumed units.

These runs compare development renderers under generated load. Keep the existing renderer and shipped
helper in place pending physical qualification.

### Manual Mac comparison

Run only on a Mac with a connected Chromatic, a configured Hermes runtime and a dedicated hardware-enabled
HermRetro profile. Keep the same player, scene, cable and audio mode throughout. In a local interactive
terminal at the repository root after development setup, use an explicit player, mode and duration in seconds.

```sh
HERMES_INTERACTIVE=1 node --import ./tests/engine/register.mjs tools/engine/compare_capture.mjs 01 paired 8
```

Before running, create a private temporary root with `mktemp -d` under the system temporary directory.
Set `HERMRETRO_QUALIFICATION_ROOT` to that directory, `HERMES_HOME` to its `profiles/hermretro` subdirectory
and `HERMES_RUNTIME_PY` to the absolute path of a Python that imports Hermes. Prepare only that temporary
profile with hardware enabled. The regular Hermes home is refused. By default, each connection and recording
requires a fresh Hermes approval. Use `video` for Video Only. The automated suite never launches the hardware target.

The default run compares the pinned helper with the Core Image build. Append `accelerated` for
the standalone Accelerate build or `all` for shipped, Core Image and Accelerate in sequence.
Each run uses the same approvals. The standalone candidate accepts up to 600 seconds, keeps no
raw archive and requests a maximum keyframe interval of 60. On an otherwise complete clip, fallback or direct BGRA
input yields a partial movie with conversion counts. An earlier failure keeps its original error.
The shipped helper and normal launch path remain unchanged.

`durationVerified` requires release, a confirmed disconnect, a duration stop, zero reported drops,
matching decoded video count and the requested track coverage within 75 ms. Accelerate also
requires Rec. 709 tags and a verified maximum sync interval of 60 including the last group.
A size stop, a partial clip and an interruption are separate recovery evidence. A verified duration
does not establish quality, content, cadence or sync parity. Inspect those separately.

For an interruption trial, append
`accelerated reconnect`, `candidate reconnect` or `shipped reconnect` to run just that helper. After the interruption, restore the
device and confirm readiness in the terminal for a fresh inventory and approval. A denial stops the action.
Recovery requires a detected interruption, a new connection with verified video and any selected audio,
and a confirmed disconnect. The original interruption code remains in the report.
The private report records failures, any available receipt, the result of verifying and decoding any
retained movie, release confirmation and preview counter changes during the measured interval. An
incomplete recording still fails the comparison. Review the printed private directory before removing
the files and temporary profile. Keep recordings local.

Check the decoded frame rate, resolution, audio channels, audio end offset, drops and preview gaps.
Compare callback-to-publication timing only when both helpers report it. Connection acknowledgement
can precede the first frame. Repeat paired and silent runs across Apple Silicon and Intel, including
the 600-second limit, unplug and reconnect, permission denial and sleep. A single short run or
matching binary digests cannot establish readiness to switch.

### One approved comparison batch

For the fixed Player 01 comparison only, use the same temporary setup with camera and microphone access
already granted. Leave Capture Lab cycling automatically. Run this command in the foreground.

```sh
HERMES_INTERACTIVE=1 node --import ./tests/engine/register.mjs tools/engine/compare_capture.mjs 01 batch
```

To request missing macOS permissions first, append `--request-permissions` to `01 batch` in a local
Mac Terminal window. This optional preflight checks each helper while disconnected. Only undecided
camera or microphone permissions can prompt. macOS can remember the answers outside the temporary
profile. A denial or access that does not survive relaunch stops the run before the Hermes dialog.
The preflight never connects or records. The batch uses the same verified builds throughout.

After building, one interactive Hermes approval covers nine clips. Each round runs the shipped helper,
Core Image and Accelerate in that order. The rounds are 45 seconds with paired USB audio, 45 seconds
video only and 600 seconds with paired USB audio. The driver checks the profile and USB instance before
each connection and recording, pins the selected inputs and verifies release and duration before continuing.
Each report includes the helper, mode and duration in its filename.

Approval expires with this run or after 45 minutes, whichever comes first. Stop with Control-C.
A changed device, insufficient remaining time, missing permission or failed trial stops the batch.
No reconnect, replay, cartridge operation or automatic retry is included. A new run needs a fresh approval.
The regular plugin and the other manual commands retain per-action prompts.

### Matched recording replay

Use the same isolated manual setup above. On the Mac, the following requests one minute of paired
capture and a temporary raw video copy for offline comparison. Each action still requires approval.

```sh
HERMES_INTERACTIVE=1 node --import ./tests/engine/register.mjs tools/engine/compare_capture.mjs 01 paired 60 replay
```

Choose the connected player. Replay accepts 1–60 seconds, paired audio and one recording. It builds
an instrumented helper and a separate offline executable locally. Neither is selected by normal capture.
The driver passes a private file descriptor to the instrumented helper and then to the offline reader.
It unlinks the file before launch. The helper writes the accepted packed video rows, source color description
and rational timestamps (up to 3,601 frames, about 634 MiB). The offline reader maps the file
read-only. Audio stays in the normal MP4. Allow additional disk space for
that MP4 and one temporary replay MP4. The raw copy disappears on last close. The driver removes
offline movies after analysis or failure. A forced termination can leave a replay movie in the
private comparison folder.

After verified completion, disconnect and release, the offline executable replays the same frames
through tagged Core Image and Accelerate in sequence, with the same video settings. It requires
320 × 288 video-range 2vuy with a stable supported color description. Incorrect tags, missing samples,
fallback, unsupported inputs or a timestamp mismatch invalidate the trial. The live recording
and inspection report remain private as in the ordinary comparison.

`Replay.json` contains the input digest, per-frame video bytes (excluding audio and container),
scene totals, timestamp checks and separate sync and non-sync counts, bytes and errors. The decoder
checks every timestamp. Both trials inspect the same full frames. The offset advances by seven in
each 30-frame window to cover all phases. The last frame and the first occurrence of each scene
are always included. Check `sampleIndices` and each class's `sampled` count before interpreting
errors. A class without samples has no error estimate.

The independent floating-point reference uses the input matrix and transfer with shared chroma
for each pair. `rendered` compares the scaled pixels with that reference. A fresh render must match
the SHA-256 of the active rows passed to the writer. `decoded` compares decoded video with the same
reference. At a decoded peak, `renderDelta` plus `decodeDelta` equals the signed channel error.
The latter includes color conversion, compression and decoding. Capture Lab's upper-left
signature enables automatic scene grouping. Other footage can be unknown. A matching signature
does not authenticate the cartridge. Assess audio and preview from the live report separately.

For paired Capture Lab recordings, the existing offline inspector adds `decoded.captureLab` when it
recognizes a dark-to-light flash in the sync scene. `flashSeconds` and `audioMinusVideoMs` share an
index. A negative offset means the tone started first. A null entry means no matching single-channel
1,024 Hz pulse was found within 150 ms. The median excludes unmatched events and is absent without a match.
The inspector skips scene entry and gaps, checks up to 96 flashes and uses decoded presentation times
for both tracks, including any initial MP4 edit. Allow about one video frame of uncertainty. A track
end offset alone cannot measure sync. These measurements never adjust playback or capture.

### Matched H.264 and HEVC benchmark

Run the generated comparison on a Mac with Xcode and the test dependencies. No device is used.

```sh
node --import ./tests/engine/register.mjs tests/engine/native-capture/benchmark.mjs encoders
```

The 22-second input extends the seven generated scenes below with four seconds each of moving
objects and scrolling high-contrast tiles. These are synthetic workloads. To use actual device
frames, follow the manual replay setup above and replace the final `replay` argument with
`encoders`. The same paired-only duration limit, temporary raw archive and per-action approvals
apply. A single capture supplies all six trials after release. The driver writes `Encoders.json`
to the private comparison directory. Generated runs print JSON to stdout.

Each trial uses Accelerate at 8×, Rec. 709 and a maximum keyframe gap of 60. H.264 and HEVC
each run at 1,482,612 (the ten-minute paired video budget), 3,000,000 and 8,000,000 bits/s.
The whole comparison fails on an unsupported encode, wrong codec, reordered or missing pictures,
unexpected timing, a renderer fallback or mismatched sampled writer pixels. No encoder is installed.

Compare `targetBitrate` with `videoBitrate`, the compressed packet bits divided by the measured
track duration in seconds. `fileBytes` includes the video-only MP4 container. Read size alongside
`decoded.rgbRMSE`, `edgeRMSE`, `worstFrameRMSE`, per-scene errors and seek delays. Lower errors
mean a closer match. `inputSHA256` covers the entire archive and `sampleSHA256` covers rendered
sample frames, including boundary checks in frame order. All six trials share a process, so peak
memory is cumulative. Offline comparisons cannot qualify live cadence, audio or ten-minute endurance.

### Offline encoder trials

On macOS with the test dependencies installed, run one generated profile at a time.

```sh
node --import ./tests/engine/register.mjs tests/engine/native-capture/benchmark.mjs profile 60 8000000 auto
```

Choose a maximum keyframe interval of 30, 60 or 120 frames, a video target of 1,000,000 to
8,000,000 bits per second and `auto` or `hardware`. The latter requires a hardware encoder.
Automatic selection does not identify the encoder used.
Optionally append `high`, `nv12` or `high-nv12` to request H.264 High profile, explicit video-range
4:2:0 conversion or both. Omit the variant for the normal BGRA writer path. The NV12 trial checks
both planes against an independent Rec. 709 calculation. `nv12CheckedFrames` counts successful checks. The digest covers
the scaled RGB stage, so `decodeDelta` includes any subsequent NV12 conversion. Encoding resource
measurements include these checks. Use paced trials for performance conclusions.

The report reads `profileIdc` from the encoded H.264 sequence parameter set. High must be 100.
`maxKeyframeGap` includes the tail through the end of the video. `boundaryDecoded` measures frames
around 60, 180, 300 and subsequent midpoints separately from the rotating sample, using the same
positions for every trial. A short clip may have no boundary samples.
 Only the offline test executable
accepts these settings. The benchmark generates a 14-second loop of seven scenes (840 frames
at 320 × 288, 60 Hz, packed 4:2:2) in an anonymous file and replays it through both renderers.
No device, audio or live preview participates. The private temporary directory is removed on exit.

Compare matching input digests and sample indices. Check actual sync indices as the encoder can
insert extra keyframes. `encodeResources` includes rendering, hashing and writer finalization,
excludes later analysis and reports process lifetime peak memory. `seek` measures opening a fresh
reader on a warm file through the first decoded picture at each of 11 validated movie timestamps.
Repeat trials before interpreting small differences. A lower target does not guarantee a smaller
file. Use the paced benchmark for drops, audio and long recordings.
