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

    private func visit(_ track: AVAssetTrack, settings: Message?,
                       _ body: (CMSampleBuffer, Int) throws -> Void) throws {
        let reader = try AVAssetReader(asset: asset)
        let stream = AVAssetReaderTrackOutput(track: track, outputSettings: settings)
        stream.alwaysCopiesSampleData = false
        guard reader.canAdd(stream) else { throw Failure.encoding }
        reader.add(stream)
        guard reader.startReading() else { throw Failure.encoding }
        var index = 0
        while let sample = stream.copyNextSampleBuffer() {
            if sample.numSamples == 0 { continue }
            guard index < input.times.count, sample.numSamples == 1 else { throw Failure.encoding }
            try autoreleasepool { try body(sample, index) }
            index += 1
        }
        guard reader.status == .completed, index == input.times.count else { throw Failure.encoding }
    }

    func read() async throws -> Message {
        guard let track = try await asset.loadTracks(withMediaType: .video).first,
              let format = try await track.load(.formatDescriptions).first,
              format.mediaSubType.rawValue == kCMVideoCodecType_H264,
              format.dimensions.width == 2560, format.dimensions.height == 2304 else { throw Failure.encoding }
        try CaptureColor.verifyOutput(format)
        var scenes = [String: SceneMetrics]()
        var sizes = [Int]()
        try visit(track, settings: nil) { sample, i in
            let bytes = sample.totalSampleSize
            guard bytes > 0 else { throw Failure.encoding }
            sizes.append(bytes)
            let scene = input.scenes[i]
            scenes[scene, default: SceneMetrics()].frames += 1
            scenes[scene]?.bytes += bytes
        }
        var total = PixelFidelity(), maxDelta = 0.0, last = -1.0, sampled = 0
        let scale = try await track.load(.naturalTimeScale)
        guard scale > 0 else { throw Failure.encoding }
        let settings = [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA]
        try visit(track, settings: settings) { sample, i in
            let time = sample.presentationTimeStamp.seconds
            let delta = abs(time - (input.times[i] - input.times[0]).seconds)
            guard time > last, delta <= min(0.002, 1 / Double(scale)) + 1e-7,
                  let buffer = sample.imageBuffer else { throw Failure("REPLAY_TIMING", "Frame \(i) is out of sequence.") }
            last = time
            maxDelta = max(maxDelta, delta)
            let scene = input.scenes[i]
            if i % 30 == 0 || i == sizes.count-1 || scenes[scene]?.sampled == 0 {
                let reference = ReferencePixels(input, i)
                try total.measure(buffer, source: reference, index: i)
                try scenes[scene]?.fidelity.measure(buffer, source: reference, index: i)
                scenes[scene]?.sampled += 1
                sampled += 1
            }
        }
        return ["frameBytes": sizes, "videoBytes": sizes.reduce(0,+), "maxTimestampErrorMs": maxDelta*1000,
                "sampled": sampled, "decoded": total.report, "scenes": scenes.mapValues { $0.report }]
    }
}
