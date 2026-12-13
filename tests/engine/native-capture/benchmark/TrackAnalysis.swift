import AVFoundation

struct TrackAnalysis {
    let asset: AVAsset
    let source: Source
    let seconds: Int

    private func read(_ track: AVAssetTrack, settings: Message?,
                      visit: (CMSampleBuffer, Int) throws -> Void) throws -> Int {
        let reader = try AVAssetReader(asset: asset)
        let output = AVAssetReaderTrackOutput(track: track, outputSettings: settings)
        output.alwaysCopiesSampleData = false
        guard reader.canAdd(output) else { throw Failure.encoding }
        reader.add(output)
        guard reader.startReading() else { throw Failure.encoding }
        var count = 0
        while let packet = output.copyNextSampleBuffer() {
            // AVAssetReader also emits empty timing markers around compressed samples.
            if packet.numSamples == 0 { continue }
            try autoreleasepool { try visit(packet, count) }
            count += packet.numSamples
        }
        guard reader.status == .completed else { throw Failure.encoding }
        return count
    }

    private func packets(_ track: AVAssetTrack) throws -> Message {
        var sizes: [Int] = [], sync: [Int] = []
        let count = try read(track, settings: nil) { packet, index in
            let flags = CMSampleBufferGetSampleAttachmentsArray(packet, createIfNecessary: true) as? [Message]
            guard let flags, flags.count == packet.numSamples else { throw Failure.encoding }
            for (offset, flag) in flags.enumerated() {
                let size = CMSampleBufferGetSampleSize(packet, at: offset)
                guard size > 0 else { throw Failure.encoding }
                sizes.append(size)
                if flag[kCMSampleAttachmentKey_NotSync as String] as? Bool != true { sync.append(index + offset) }
            }
        }
        guard count == seconds * 60, sync.first == 0 else { throw Failure.encoding }
        let bytes = sizes.reduce(0, +)
        return ["videoBytes": bytes, "videoKbps": Double(bytes) * 0.008 / Double(seconds),
                "frameBytes": sizes, "keyframes": sync]
    }

    private func tone(_ track: AVAssetTrack, format: CMFormatDescription) throws -> Message {
        guard let desc = CMAudioFormatDescriptionGetStreamBasicDescription(format),
            desc.pointee.mSampleRate == 48000, desc.pointee.mChannelsPerFrame == 1
        else { throw Failure.encoding }
        var crossings = 0
        var previous: Int16 = 0
        let pcm: Message = [AVFormatIDKey: kAudioFormatLinearPCM, AVLinearPCMBitDepthKey: 16,
                            AVLinearPCMIsFloatKey: false, AVLinearPCMIsBigEndianKey: false]
        let count = try read(track, settings: pcm) { sample, index in
            guard abs(sample.presentationTimeStamp.seconds * 48000 - Double(index)) < 1,
                let block = sample.dataBuffer, sample.numSamples > 0, sample.numSamples <= 65536
            else { throw Failure.encoding }
            var values = [Int16](repeating: 0, count: sample.numSamples)
            guard CMBlockBufferCopyDataBytes(block, atOffset: 0, dataLength: values.count * 2, destination: &values) == noErr
            else { throw Failure.encoding }
            for value in values {
                if previous <= 0 && value > 0 { crossings += 1 }
                previous = value
            }
        }
        let frequency = Double(crossings) * 48000 / Double(count)
        guard abs(count - seconds * 48000) <= 1, abs(frequency - 1000) < 10 else { throw Failure.encoding }
        return ["pcmFrames": count, "toneHz": frequency, "audioEndOffsetMs": Double(count - seconds * 48000) / 48]
    }

    func analyze() async throws -> Message {
        let tracks = try await asset.load(.tracks)
        guard tracks.count == 2, let video = tracks.first(where: { $0.mediaType == .video }),
            let audio = tracks.first(where: { $0.mediaType == .audio }),
            try await video.load(.formatDescriptions).first?.mediaSubType.rawValue == kCMVideoCodecType_H264,
            let format = try await audio.load(.formatDescriptions).first,
            format.mediaSubType.rawValue == kAudioFormatMPEG4AAC
        else { throw Failure.encoding }
        if source.yuv {
            for format in try await video.load(.formatDescriptions) { try CaptureColor.verifyOutput(format) }
        }
        var report = try packets(video)
        var audioBytes = 0
        _ = try read(audio, settings: nil) { sample, _ in audioBytes += sample.totalSampleSize }
        report["audioKbps"] = Double(audioBytes) * 0.008 / Double(seconds)
        report["audio"] = try tone(audio, format: format)
        var fidelity = PixelFidelity()
        let output = [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA]
        let count = try read(video, settings: output) { sample, index in
            guard sample.numSamples == 1, let buffer = sample.imageBuffer,
                abs(sample.presentationTimeStamp.seconds * 60 - Double(index)) < 0.001
            else { throw Failure.encoding }
            try fidelity.measure(buffer, source: source, index: index)
        }
        let range = try await video.load(.timeRange)
        guard count == seconds * 60, range.start == .zero, abs(range.end.seconds - Double(seconds)) < 0.0001
        else { throw Failure.encoding }
        report["decodedFrames"] = count
        report["decoded"] = fidelity.report
        return report
    }
}
