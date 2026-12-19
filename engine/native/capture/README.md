# Native Chromatic capture backends

## macOS

Physical capture uses [HermRetro Recorder](https://github.com/HermRetro/hermretro-recorder)
on Apple Silicon with macOS 13 or later. The plugin does not ship a Mac executable. Settings → Chromatic → HermRetro Recorder
manages the companion. An empty `macos/recorder.json` release list disables installation.
For a reviewed release, verify the archive's build attestation against the exact companion
commit and qualify the signed, notarized package before adding its `release.json` entry.
List the preferred pin first and retain only still-supported older pins.

The broker hands the worker a lease on its verified copy and the approved digest.
The worker reads the same pin from its runtime, verifies the binary before each launch
and uses protocol v1 over stdio. Existing workers keep their initial selection until
they exit. An absent or incompatible recorder leaves the emulator available.
A game preview can only share a session already opened through the hardware tool.
The viewer handles permission settings. Connect and start recording go through
Hermes for approval, including when the viewer is open.

## Linux

`linux/arm64/ffmpeg` and `linux/x64/ffmpeg` are minimal static FFmpeg 8.0.3 executables with libvpx 1.15.2. hermretro does not ship them: they are built from a patched FFmpeg source that is not public. Without them, Linux device capture reports that it is unavailable; other features are unaffected. Where they are present, the plugin verifies the selected executable against `linux/manifest.json` before use. Its existing Node runtime owns the V4L2 child, frame pipes, WebM sink and private output files. No separate Node CLI, shell, runtime compilation or network input is used. Linux has no macOS TCC/Enable step; USB audio is explicitly unsupported in this build.

The input must be a matching Chromatic USB instance and V4L2 capture node. The adapter revalidates it before each opening and passes an opened descriptor; it never selects a default webcam. A preview producer must actually close before a recording producer starts. The recording deadline includes that handoff. JPEG/framehash tee outputs authenticate the same encoded preview packets; VP8 packet counts are separate. Source-drop counts are unknown, and timestamps are relative to each input generation.

A small carried patch uses V4L2 node-specific capabilities when the kernel supplies them, so metadata-only siblings cannot be mistaken for video capture nodes. The original FFmpeg archive is unchanged; the patch (`source/ffmpeg-v4l2-device-caps.patch` in ModRetro's source repository) records the delta.

The FFmpeg configuration disables network, GPL and nonfree components. FFmpeg remains LGPL-2.1-or-later; libvpx, musl and zlib carry their own notices in `licenses/native-capture/`. This configuration is not a patent, signing or redistribution clearance claim. ModRetro keeps the original source archives, the two build scripts, image definitions and source checksums in its source repository.

ModRetro's build scripts expect `/build` to contain the source archives, `ffmpeg-v4l2-device-caps.patch` and `SOURCE-SHA256`; run them inside their corresponding Docker image. Build products, package lists and configuration logs remain in that work directory. The recipe is provided for rebuilding; byte-for-byte reproducibility across changed build tools is not claimed. The x64 validation runs through Linux instruction translation on an ARM host, which is not native x64 hardware evidence. Neither architecture's synthetic tests establish a real USB capture result.

## HermRetro Recorder

The [companion repository](https://github.com/HermRetro/hermretro-recorder) owns the development
Mac helper, synthetic streams, Capture Lab, scaler and encoder benchmarks. It exercises the
[protocol](https://github.com/HermRetro/hermretro-recorder/blob/dev/docs/protocol.md) against a
pinned HermRetro client. Update its HERMRETRO_REVISION and rerun the Apple Silicon tests when the
client contract changes.

For the manual commands below set `HERMRETRO_RECORDER_SOURCE` to the absolute path of a trusted
HermRetro Recorder source checkout. The interactive driver loads its build scripts after the
temporary profile check. Ordinary plugin use, setup, tests and CI never need that checkout.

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
The `shipped` comparison uses the original ModRetro helper and its manifest from the
local, Git-ignored `notes/modretro-baseline/` directory in the selected recorder checkout.
The driver pins its original digest. Only comparisons including that baseline need it.
Never include these files in a release or the plugin. The installed engine cannot select this copy.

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
can precede the first frame. Repeat paired and silent runs on Apple Silicon, including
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

For an H.264 and HEVC comparison, replace the final `replay` argument with `encoders`.
This uses the same approvals, temporary archive and 60-second paired limit. The six trials
share the same input after release. See the [measurement guide](https://github.com/HermRetro/hermretro-recorder/blob/dev/docs/testing.md)
for the `Encoders.json` report and hardware-free alternatives.
