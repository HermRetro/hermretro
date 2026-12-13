import AVFoundation

private struct SceneMetrics {
    var frames = 0, bytes = 0, sampled = 0
    var fidelity = PixelFidelity()
    var report: Message {
        var value: Message = ["frames": frames, "videoBytes": bytes, "sampled": sampled]
        if sampled > 0 { value["decoded"] = fidelity.report }
        return value
    }
}

struct Analysis {
    let input: ReplayInput
    let asset: AVAsset

    func read() async throws -> Message {
        guard let track = try await asset.loadTracks(withMediaType: .video).first,
              let format = try await track.load(.formatDescriptions).first,
              format.mediaSubType.rawValue == kCMVideoCodecType_H264,
              format.dimensions.width == 2560, format.dimensions.height == 2304 else { throw Failure.encoding }
        try CaptureColor.verifyOutput(format)
        var scenes = [String: SceneMetrics]()
        let reader = TrackReader(asset: asset)
        let (sizes, keyframes) = try reader.videoPackets(track, expected: input.times.count)
        for (scene, bytes) in zip(input.scenes, sizes) {
            scenes[scene, default: SceneMetrics()].frames += 1
            scenes[scene]?.bytes += bytes
        }
        var total = PixelFidelity(), maxDelta = 0.0, last = -1.0, sampled = 0
        let scale = try await track.load(.naturalTimeScale)
        guard scale > 0 else { throw Failure.encoding }
        let settings = [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA]
        let decoded = try reader.read(track, settings: settings) { sample, i in
            guard i < input.times.count, sample.numSamples == 1 else { throw Failure.encoding }
            let time = sample.presentationTimeStamp.seconds
            let delta = abs(time - (input.times[i] - input.times[0]).seconds)
            guard time > last, delta <= min(0.002, 1 / Double(scale)) + 1e-7,
                  let buffer = sample.imageBuffer else { throw Failure("REPLAY_TIMING", "Frame \(i) is out of sequence.") }
            last = time
            maxDelta = max(maxDelta, delta)
            let scene = input.scenes[i]
            if i % 30 == 0 || i == sizes.count-1 || scenes[scene]?.sampled == 0 {
                let reference = ReferencePixels(input, i)
                var frame = PixelFidelity()
                try frame.measure(buffer, source: reference, index: i)
                total.include(frame)
                scenes[scene]?.fidelity.include(frame)
                scenes[scene]?.sampled += 1
                sampled += 1
            }
        }
        guard decoded == input.times.count else { throw Failure.encoding }
        return ["frameBytes": sizes, "keyframes": keyframes, "videoBytes": sizes.reduce(0,+),
                "maxTimestampErrorMs": maxDelta*1000,
                "sampled": sampled, "decoded": total.report, "scenes": scenes.mapValues { $0.report }]
    }
}
